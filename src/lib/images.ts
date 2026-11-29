/**
 * 截图与头像的响应式图片属性。
 * WebP 由 `node scripts/optimize-images.mjs` 从原图生成（480w / 1200w）。
 * 新增截图后跑一次脚本，并在 OPTIMIZED 里登记即可。
 */

const OPTIMIZED: Record<string, { width: number; height: number }> = {
  "/projects/shiyun.png": { width: 1600, height: 1000 },
  "/projects/fitpiece.png": { width: 1600, height: 1000 },
  "/projects/jingslab.png": { width: 1600, height: 1000 },
  "/projects/lab.png": { width: 1600, height: 1000 },
};

/** 返回可直接展开到 <img> 上的属性；未登记的图片原样返回 */
export function screenshot(src: string, sizes: string) {
  const meta = OPTIMIZED[src];
  if (!meta) return { src };
  const base = src.replace(/\.\w+$/, "");
  return {
    src: `${base}-1200.webp`,
    srcSet: `${base}-480.webp 480w, ${base}-1200.webp 1200w`,
    sizes,
    width: meta.width,
    height: meta.height,
  };
}

/** 头像：显示尺寸很小，用 160/320 两档 */
export const avatar = {
  src: "/avatar-320.webp",
  srcSet: "/avatar-160.webp 1x, /avatar-320.webp 2x",
};
