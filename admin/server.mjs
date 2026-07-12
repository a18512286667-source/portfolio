import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import crypto from "crypto";

const __dir = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dir, "..");
const POSTS_DIR = path.join(ROOT, "content/posts");

const PORT = Number(process.env.ADMIN_PORT) || 3001;
const BIND = process.env.ADMIN_BIND || "127.0.0.1";
// 服务器上设 DEPLOY_CMD="bash admin/deploy-server.sh"
const DEPLOY_CMD = process.env.DEPLOY_CMD || "bash deploy.sh";

const PW_FILE = path.join(__dir, ".password");
const PASSWORD = fs.existsSync(PW_FILE)
  ? fs.readFileSync(PW_FILE, "utf-8").trim()
  : "jing2026";

const SESSION = crypto.randomBytes(16).toString("hex");

const CATEGORIES = ["AI", "数据库", "操作系统", "Web开发", "学习笔记", "生活"];

// 登录限速：每 IP 10 分钟内最多 10 次失败
const loginFail = new Map();
function checkRate(ip) {
  const now = Date.now();
  const entry = loginFail.get(ip) || { count: 0, reset: now + 10 * 60 * 1000 };
  if (now > entry.reset) { entry.count = 0; entry.reset = now + 10 * 60 * 1000; }
  return entry;
}
function recordFail(ip) {
  const e = checkRate(ip);
  e.count++;
  loginFail.set(ip, e);
}

function getCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "").split(";").map((c) => {
      const [k, ...v] = c.trim().split("=");
      return [k, v.join("=")];
    }).filter(([k]) => k)
  );
}

function authed(req) {
  return getCookies(req)["adm"] === SESSION;
}

async function readBody(req) {
  return new Promise((resolve) => {
    let s = "";
    req.on("data", (c) => (s += c));
    req.on("end", () => {
      try { resolve(JSON.parse(s)); } catch { resolve({}); }
    });
  });
}

function json(res, data, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function buildMdx({ title, date, summary, category, tags, content }) {
  const tagsArr = (tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const tagsStr = tagsArr.map((t) => `"${t}"`).join(", ");
  return `---
title: "${title.replace(/"/g, '\\"')}"
date: "${date}"
summary: "${(summary || "").replace(/"/g, '\\"')}"
category: "${category}"
tags: [${tagsStr}]
---

${content.trim()}
`;
}

const HTML = fs.readFileSync(path.join(__dir, "index.html"), "utf-8");

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const p = url.pathname;
  const m = req.method;
  const ip = req.headers["x-real-ip"] || req.socket.remoteAddress || "";

  if (m === "GET" && p === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(HTML);
  }

  // ── 登录 ─────────────────────────────────────────
  if (m === "POST" && p === "/api/login") {
    const entry = checkRate(ip);
    if (entry.count >= 10) {
      return json(res, { error: "尝试次数过多，请 10 分钟后再试" }, 429);
    }
    const b = await readBody(req);
    if (b.password === PASSWORD) {
      res.writeHead(200, {
        "Set-Cookie": `adm=${SESSION}; Path=/; HttpOnly; SameSite=Strict`,
        "Content-Type": "application/json",
      });
      return res.end(JSON.stringify({ ok: true }));
    }
    recordFail(ip);
    return json(res, { error: "密码错误" }, 401);
  }

  if (!authed(req)) return json(res, { error: "未登录" }, 401);

  // ── 配置 ─────────────────────────────────────────
  if (m === "GET" && p === "/api/config") {
    return json(res, { categories: CATEGORIES, today: today() });
  }

  // ── 文章列表 ─────────────────────────────────────
  if (m === "GET" && p === "/api/posts") {
    const files = fs
      .readdirSync(POSTS_DIR)
      .filter((f) => /\.mdx?$/.test(f))
      .map((f) => {
        const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf-8");
        const title = (raw.match(/^title:\s*"(.+)"/m) || [])[1] || f;
        const date = (raw.match(/^date:\s*"(.+)"/m) || [])[1] || "";
        return { slug: f.replace(/\.mdx?$/, ""), title, date };
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    return json(res, files);
  }

  // ── 读取文章 ─────────────────────────────────────
  if (m === "GET" && p === "/api/post") {
    const slug = url.searchParams.get("slug");
    const file = path.join(POSTS_DIR, `${slug}.mdx`);
    if (!fs.existsSync(file)) return json(res, { error: "文件不存在" }, 404);
    return json(res, { content: fs.readFileSync(file, "utf-8") });
  }

  // ── 保存文章 ─────────────────────────────────────
  if (m === "POST" && p === "/api/save") {
    const b = await readBody(req);
    const { slug, title, date, summary, category, tags, content } = b;
    if (!slug || !title || !content)
      return json(res, { error: "缺少必填字段" }, 400);
    if (!/^[\w-]+$/.test(slug))
      return json(res, { error: "文件名只能含字母、数字、连字符、下划线" }, 400);
    const mdx = buildMdx({ title, date, summary, category, tags, content });
    fs.writeFileSync(path.join(POSTS_DIR, `${slug}.mdx`), mdx, "utf-8");
    return json(res, { ok: true });
  }

  // ── 删除文章 ─────────────────────────────────────
  if (m === "DELETE" && p === "/api/post") {
    const slug = url.searchParams.get("slug");
    const file = path.join(POSTS_DIR, `${slug}.mdx`);
    if (!fs.existsSync(file)) return json(res, { error: "文件不存在" }, 404);
    fs.unlinkSync(file);
    return json(res, { ok: true });
  }

  // ── 发布（SSE 实时日志） ──────────────────────────
  if (m === "GET" && p === "/api/deploy") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    const send = (d) => res.write(`data: ${JSON.stringify(d)}\n\n`);
    send({ type: "log", text: `==> 执行: ${DEPLOY_CMD}\n` });
    const [cmd, ...args] = DEPLOY_CMD.split(" ");
    const child = spawn(cmd, args, { cwd: ROOT, shell: false });
    child.stdout.on("data", (d) => send({ type: "log", text: d.toString() }));
    child.stderr.on("data", (d) => send({ type: "log", text: d.toString() }));
    child.on("close", (code) => { send({ type: "done", code }); res.end(); });
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, BIND, () => {
  console.log(`\n✓ 管理后台: http://${BIND === "0.0.0.0" ? "localhost" : BIND}:${PORT}`);
  console.log(`  密码: ${fs.existsSync(PW_FILE) ? "(来自 admin/.password)" : "jing2026（建议修改）"}`);
  console.log("  Ctrl+C 退出\n");
});
