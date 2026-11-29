// 在本地 content/posts/ 和服务器之间同步文章（站长可能在网页后台写过、改过、删过文章）。
//
//   node scripts/pull-posts.mjs            拉取并合并服务器上的文章（发文前、deploy.sh 第一步）
//   node scripts/pull-posts.mjs --record   记录“本地与服务器已一致”的基线（deploy.sh 上传成功后调用）
//
// 判断依据是“上次同步时的版本”（基线，存在 .deploy-state/posts.json，每台电脑各一份），按文件内容比较，不看修改时间：
//   本地没有、服务器有                 → 拉下来
//   只有服务器改过（本地 = 基线）      → 用服务器版本，本地旧版备份到 .deploy-backup/<时间>/
//   只有本地改过（服务器 = 基线）      → 保留本地（部署时上传）
//   两边都改过                         → 冲突：本地不动，服务器版本存到备份目录，退出码 2（deploy.sh 会停下）
//   没有基线（第一次 / 新电脑）        → 以服务器为准，本地版本备份
//   服务器上删了、本地没改过           → 本地也移到备份目录
//   服务器上删了、本地改过             → 保留本地并提醒
//
// 测试用环境变量：POSTS_REMOTE（rsync 源，默认 tencent:~/portfolio/content/posts/）、POSTS_LOCAL
import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REMOTE = process.env.POSTS_REMOTE || "tencent:~/portfolio/content/posts/";
const LOCAL = path.resolve(ROOT, process.env.POSTS_LOCAL || "content/posts");
const STATE_FILE = path.join(ROOT, ".deploy-state", "posts.json");
const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
const BACKUP = path.join(ROOT, ".deploy-backup", `${stamp}-${process.pid}`);

const isPost = (f) => /\.mdx?$/.test(f);
const hash = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const hashDir = (dir) =>
  Object.fromEntries(
    fs.existsSync(dir) ? fs.readdirSync(dir).filter(isPost).map((f) => [f, hash(path.join(dir, f))]) : []
  );
const rel = (p) => path.relative(ROOT, p) || ".";

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, "utf-8")).files ?? {};
  } catch {
    return null;
  }
}
function writeState(files) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), files }, null, 2) + "\n");
}
function backup(file, sub = "") {
  const dest = path.join(BACKUP, sub, path.basename(file));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(file, dest);
  return dest;
}

// ── --record：部署上传成功后，本地 = 服务器，记下基线
if (process.argv.includes("--record")) {
  const files = hashDir(LOCAL);
  writeState(files);
  console.log(`    已记录同步基线（${Object.keys(files).length} 篇）`);
  process.exit(0);
}

// ── 1. 把服务器上的文章完整拉到临时目录（文章很小）
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "posts-remote-"));
try {
  execFileSync("rsync", ["-rlpt", REMOTE.endsWith("/") ? REMOTE : REMOTE + "/", tmp + "/"], { stdio: ["ignore", "ignore", "inherit"] });
} catch {
  console.error("✗ 无法从服务器拉取文章（检查网络和 SSH 别名 tencent）。为避免覆盖服务器上的修改，已停止。");
  process.exit(1);
}

const remote = hashDir(tmp);
const local = hashDir(LOCAL);
const state = readState();
const base = state ?? {};
const report = { added: [], updated: [], kept: [], conflict: [], noBase: [], deleted: [], keptDeleted: [] };

// ── 2. 服务器上有的文件
for (const [f, s] of Object.entries(remote)) {
  const l = local[f];
  const src = path.join(tmp, f);
  const dst = path.join(LOCAL, f);
  if (!l) {
    fs.copyFileSync(src, dst);
    report.added.push(f);
  } else if (l === s) {
    // 一致，什么都不做
  } else if (!state || !base[f]) {
    backup(dst);
    fs.copyFileSync(src, dst);
    report.noBase.push(f);
  } else if (l === base[f]) {
    backup(dst);
    fs.copyFileSync(src, dst);
    report.updated.push(f);
  } else if (s === base[f]) {
    report.kept.push(f);
  } else {
    backup(src, "服务器版本");
    report.conflict.push(f);
  }
}

// ── 3. 服务器上没有、本地有的文件
for (const [f, l] of Object.entries(local)) {
  if (remote[f] || !base[f]) continue; // 不在基线里 = 本地新写的，留着
  const dst = path.join(LOCAL, f);
  if (l === base[f]) {
    backup(dst, "服务器上已删除");
    fs.unlinkSync(dst);
    report.deleted.push(f);
  } else {
    report.keptDeleted.push(f);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });

// ── 4. 更新基线：只记录“现在本地 = 服务器”的文件，其余保留旧基线
const nowLocal = hashDir(LOCAL);
const nextBase = {};
for (const [f, s] of Object.entries(remote)) {
  if (nowLocal[f] === s) nextBase[f] = s;
  else if (base[f]) nextBase[f] = base[f];
}
for (const f of report.keptDeleted) nextBase[f] = base[f];
writeState(nextBase);

// ── 5. 报告
const show = (title, list) => {
  if (!list.length) return;
  console.log(`    ${title}`);
  for (const f of list) console.log(`      ${f}`);
};
const changed = Object.values(report).some((l) => l.length);
if (!changed) console.log("    本地文章与服务器一致");
show("从服务器新增：", report.added);
show("服务器上有更新，已拉取（本地旧版已备份）：", report.updated);
show("本地有修改、服务器没变，保留本地（部署时上传）：", report.kept);
show("⚠ 没有同步记录，以服务器版本为准（本地版本已备份，请确认）：", report.noBase);
show("服务器上已删除，本地也移到了备份：", report.deleted);
show("⚠ 服务器上已删除，但本地改过，保留本地（部署会重新上传，请确认是否要删）：", report.keptDeleted);
show("✗ 冲突：本地和服务器都改过，本地未动，服务器版本存到了备份目录：", report.conflict);
if (fs.existsSync(BACKUP)) console.log(`    备份目录：${rel(BACKUP)}/`);

if (report.conflict.length) {
  console.error("\n✗ 有冲突，已停止。请对比本地文件和备份里的“服务器版本”，手动合并后再部署。");
  process.exit(2);
}
