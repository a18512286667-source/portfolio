// 从 src/lib/brand.json 生成全部站点图标：npm run icons
//   src/app/icon.svg          浏览器标签（矢量，任意尺寸清晰）
//   src/app/favicon.ico       兼容老浏览器（16/32/48）
//   src/app/apple-icon.png    iPhone 主屏幕（180，满版方块，系统自己加圆角）
//   public/icon-192.png、icon-512.png、icon-maskable-512.png   安卓主屏幕（manifest 引用）
import fs from "fs";
import sharp from "sharp";

const B = JSON.parse(fs.readFileSync("src/lib/brand.json", "utf-8"));

/** rounded：带圆角（浏览器、manifest 普通图标）；false：满版（iOS / maskable 由系统裁切）。scale：字形缩放（maskable 需要留安全区） */
function svg({ rounded = true, scale = 1 } = {}) {
  const r = rounded ? B.radius : 0;
  const [tx, ty] = B.offset;
  const t = `translate(256 256) scale(${scale}) translate(-256 -256) translate(${tx} ${ty})`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.top}"/><stop offset="1" stop-color="${B.bottom}"/></linearGradient>
    <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="512" height="512" rx="${r}" fill="url(#bg)"/>
  <rect width="512" height="512" rx="${r}" fill="url(#hl)"/>
  <path d="${B.glyph}" transform="${t}" fill="none" stroke="#fff" stroke-width="${B.stroke}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
}

const png = (s, size) => sharp(Buffer.from(s), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** 把多张 PNG 打包成 .ico（ICO 允许直接内嵌 PNG，现代浏览器都支持） */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((x) => x.data)]);
}

const out = [];
const write = (file, data) => {
  fs.writeFileSync(file, data);
  out.push(`${file}  ${(fs.statSync(file).size / 1024).toFixed(1)} KB`);
};

const rounded = svg();
const full = svg({ rounded: false });
// maskable：系统可能裁成圆形，字形缩到中间 80% 安全区内
const maskable = svg({ rounded: false, scale: 0.78 });

write("src/app/icon.svg", rounded);
write("src/app/favicon.ico", ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(rounded, size) })))));
write("src/app/apple-icon.png", await png(full, 180));
write("public/icon-192.png", await png(rounded, 192));
write("public/icon-512.png", await png(rounded, 512));
write("public/icon-maskable-512.png", await png(maskable, 512));
console.log(out.map((l) => "✓ " + l).join("\n"));
