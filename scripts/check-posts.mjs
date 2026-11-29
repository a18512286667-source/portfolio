// 检查博客文章是否能正常发布。发文前运行：npm run check:posts [文件名…]
// 不带参数检查 content/posts 下所有文章；带参数只检查指定文件（如 content/posts/my-post.mdx）。
// 错误（✗）会让命令失败；提醒（!）不影响发布，但建议看一眼。
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = "content/posts";
// 与 src/lib/posts.ts、admin/server.mjs 里的 CATEGORIES 保持一致
const CATEGORIES = ["AI", "数据库", "操作系统", "Web开发", "学习笔记", "生活"];

// 读起来像 AI 模板的写法（只提醒，不报错）。[正则, 说明, 出现几次才提醒]
// 偶尔用一次是正常表达，堆在一起才像模板，所以前两项设了次数门槛。
const AI_TONE = [
  [/——/g, "破折号“——”", 3],
  [/不是[^。！？\n]{1,20}而是/g, "“不是……而是……”句式", 3],
  [/让我们/g, "“让我们”", 1],
  [/总而言之|综上所述|总的来说/g, "总结式套话", 1],
  [/赋能|抓手|闭环|底层逻辑|颗粒度/g, "互联网黑话", 1],
  [/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "emoji", 1],
];

let compile = null;
let remarkGfm = null;
try {
  ({ compile } = await import("@mdx-js/mdx"));
  remarkGfm = (await import("remark-gfm")).default;
} catch {
  console.log("! 找不到 @mdx-js/mdx，跳过 MDX 语法检查（npm run build 仍会检查）\n");
}

const args = process.argv.slice(2);
const files = args.length
  ? args
  : fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f)).map((f) => path.join(POSTS_DIR, f));

const today = new Date().toISOString().slice(0, 10);
let errorCount = 0;
let warnCount = 0;

for (const file of files) {
  const errors = [];
  const warns = [];
  const slug = path.basename(file).replace(/\.mdx?$/, "");

  if (!fs.existsSync(file)) {
    console.log(`✗ ${file}\n    文件不存在\n`);
    errorCount++;
    continue;
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    errors.push(`文件名“${slug}”不合规：只用小写字母、数字和连字符，如 my-first-post.mdx（文件名就是文章网址）`);
  }

  const raw = fs.readFileSync(file, "utf-8");
  let data;
  let content;
  try {
    ({ data, content } = matter(raw));
  } catch (e) {
    console.log(`✗ ${file}\n    front matter 解析失败：${e.message}\n`);
    errorCount++;
    continue;
  }

  // ── front matter
  if (!data.title || typeof data.title !== "string") errors.push("缺少 title（字符串）");
  if (typeof data.date !== "string") {
    errors.push('date 必须是带引号的字符串，如 date: "2026-12-01"');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || Number.isNaN(Date.parse(data.date))) {
    errors.push(`date “${data.date}” 格式不对，应为 YYYY-MM-DD`);
  } else if (data.date > today) {
    warns.push(`date 是未来日期（${data.date}），在那天之前构建都不会发布`);
  }
  if (data.updated !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.updated))) {
    errors.push(`updated “${data.updated}” 格式不对，应为 YYYY-MM-DD`);
  }
  if (!data.summary) errors.push("缺少 summary（一句话摘要，会显示在列表和分享卡片里）");
  else if (String(data.summary).length > 90) warns.push(`summary 有 ${String(data.summary).length} 字，建议 90 字以内`);
  if (!CATEGORIES.includes(data.category)) {
    errors.push(`category “${data.category ?? ""}” 不在允许的分类里：${CATEGORIES.join(" / ")}`);
  }
  if (!Array.isArray(data.tags) || data.tags.some((t) => typeof t !== "string" || !t.trim())) {
    errors.push('tags 必须是字符串数组，如 tags: ["Docker", "Nginx"]');
  } else if (data.tags.length === 0) {
    warns.push("没有 tags，文章不会出现在任何标签页里");
  } else if (data.tags.length > 5) {
    warns.push(`tags 有 ${data.tags.length} 个，建议 2–5 个`);
  }

  // ── 正文
  const body = content.replace(/^```[\s\S]*?^```/gm, "").replace(/`[^`\n]*`/g, "");
  if (/^#\s/m.test(body)) errors.push("正文里不要用一级标题 #，标题已经由 title 生成；从 ## 开始");
  if (!content.trim()) errors.push("正文是空的");
  const unlabeled = (content.match(/^```[ \t]*\n/gm) || []).length;
  const fences = (content.match(/^```/gm) || []).length;
  if (fences % 2 !== 0) errors.push("``` 代码块没有成对闭合");
  else if (unlabeled > fences / 2) {
    // 闭合的 ``` 也是不带语言的，所以超过一半说明有开头没写语言
    warns.push("有代码块没写语言（如 ```bash），写上才会显示语言名并高亮");
  }

  // 本地图片必须存在
  for (const m of content.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g)) {
    if (!fs.existsSync(path.join("public", decodeURIComponent(m[1])))) errors.push(`图片不存在：public${m[1]}`);
  }

  for (const [re, label, min] of AI_TONE) {
    const n = (body.match(re) || []).length;
    if (n >= min) warns.push(`${label}出现 ${n} 次，读起来像 AI 写的，建议改掉`);
  }

  // ── MDX 语法（真的编译一遍，能抓到 < { 等问题）
  if (compile) {
    try {
      await compile(content, { remarkPlugins: [remarkGfm] });
    } catch (e) {
      const where = e.line ? `第 ${e.line + raw.slice(0, raw.indexOf(content)).split("\n").length - 1} 行` : "";
      errors.push(
        `MDX 语法错误${where ? `（${where}）` : ""}：${e.reason ?? e.message}\n      常见原因：正文里直接写了 < 或 { }，请放进 \`行内代码\` 或代码块，或写成 &lt; / \\{`
      );
    }
  }

  // ── 分享图
  if (!fs.existsSync(path.join("public", "og", `${slug}.png`))) {
    warns.push("还没有分享卡片图，可在 Mac 上运行 node scripts/og-images.mjs 生成（不生成也能发布）");
  }

  if (errors.length || warns.length) {
    console.log(`${errors.length ? "✗" : "!"} ${file}`);
    for (const e of errors) console.log(`    ✗ ${e}`);
    for (const w of warns) console.log(`    ! ${w}`);
    console.log("");
  } else {
    console.log(`✓ ${file}`);
  }
  errorCount += errors.length;
  warnCount += warns.length;
}

console.log(`\n共检查 ${files.length} 篇：${errorCount} 个错误，${warnCount} 个提醒`);
process.exit(errorCount ? 1 : 0);
