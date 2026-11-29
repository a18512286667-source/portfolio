// 生成分享卡片图（Open Graph）：public/og-image.png（全站）+ public/og/<slug>.png（每篇文章）
// 用法：node scripts/og-images.mjs
// 注意：依赖系统里的「苹方 PingFang SC」字体，请在 macOS 上运行，生成的 PNG 提交到仓库即可。
//       新文章没生成分享图时，页面会自动回退到全站分享图，不影响构建。
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import sharp from "sharp";

const W = 1200;
const H = 630;
const PAD = 88;

// 站点图标（与 npm run icons 同一来源）
const BRAND = JSON.parse(fs.readFileSync("src/lib/brand.json", "utf-8"));
function logo(x, y, size) {
  const k = size / 512;
  const [tx, ty] = BRAND.offset;
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BRAND.top}"/><stop offset="1" stop-color="${BRAND.bottom}"/></linearGradient></defs>
    <rect width="512" height="512" rx="${BRAND.radius}" fill="url(#lg)"/>
    <path d="${BRAND.glyph}" transform="translate(${tx} ${ty})" fill="none" stroke="#fff" stroke-width="${BRAND.stroke}" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}
const FONT = "PingFang SC, Hiragino Sans GB, sans-serif";

const esc = (s) => String(s).replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** 粗略按字宽折行：中文 1em，ASCII 约 0.56em */
function wrap(text, fontSize, maxWidth, maxLines) {
  const width = (ch) => (/[\u0000-ÿ]/.test(ch) ? 0.56 : 1) * fontSize;
  const lines = [];
  let line = "";
  let w = 0;
  for (const ch of text) {
    const cw = width(ch);
    if (w + cw > maxWidth && line) {
      lines.push(line);
      line = "";
      w = 0;
      if (ch === " ") continue;
    }
    line += ch;
    w += cw;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
  }
  return lines;
}

function card({ eyebrow, title, footer, titleSize = 68 }) {
  const lines = wrap(title, titleSize, W - PAD * 2, 3);
  const lineH = Math.round(titleSize * 1.22);
  const titleTop = 250 - ((lines.length - 1) * lineH) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="#0071e3"/>
  <g font-family="${FONT}">
    ${logo(PAD, PAD - 12, 40)}
    <text x="${PAD + 54}" y="${PAD + 18}" font-size="28" font-weight="600" fill="#1d1d1f">Jing's Lab</text>
    <text x="${PAD}" y="${PAD + 70}" font-size="26" fill="#6e6e73">${esc(eyebrow)}</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="${PAD}" y="${titleTop + i * lineH + titleSize}" font-size="${titleSize}" font-weight="600" fill="#1d1d1f">${esc(l)}</text>`
      )
      .join("\n    ")}
    <text x="${PAD}" y="${H - PAD + 8}" font-size="26" fill="#6e6e73">${esc(footer)}</text>
    <text x="${W - PAD}" y="${H - PAD + 8}" font-size="26" fill="#6e6e73" text-anchor="end">fitpiece.top</text>
  </g>
</svg>`;
}

async function render(svg, out) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(out);
  console.log(`✓ ${out}  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}

// 全站
await render(
  card({
    eyebrow: "靖淯茗的个人网站",
    title: "项目、技术博客和学习笔记",
    footer: "AI · Web 开发 · 数据库",
    titleSize: 76,
  }),
  "public/og-image.png"
);

// 每篇文章
const dir = "content/posts";
for (const f of fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
  const { data } = matter(fs.readFileSync(path.join(dir, f), "utf-8"));
  const slug = f.replace(/\.mdx?$/, "");
  const [y, m, d] = String(data.date).split("-");
  await render(
    card({
      eyebrow: `博客 · ${data.category ?? ""}`,
      title: data.title,
      footer: `靖淯茗 · ${y}年${parseInt(m)}月${parseInt(d)}日`,
    }),
    `public/og/${slug}.png`
  );
}
