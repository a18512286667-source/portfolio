// 把 public/ 下的大图转成多尺寸 WebP（一次性/新增图片时手动运行：node scripts/optimize-images.mjs）
import sharp from "sharp";
import fs from "fs";
import path from "path";

const jobs = [
  // [源文件, 输出前缀, 宽度列表]
  ...fs
    .readdirSync("public/projects")
    .filter((f) => /\.(png|jpe?g)$/i.test(f))
    .map((f) => [`public/projects/${f}`, `public/projects/${f.replace(/\.\w+$/, "")}`, [480, 1200]]),
  ["public/avatar.jpg", "public/avatar", [160, 320]],
];

for (const [src, prefix, widths] of jobs) {
  for (const w of widths) {
    const out = `${prefix}-${w}.webp`;
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(out);
    const kb = (fs.statSync(out).size / 1024).toFixed(0);
    console.log(`${path.basename(src)} → ${path.basename(out)}  ${kb} KB`);
  }
}
