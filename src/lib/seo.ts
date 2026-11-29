import fs from "fs";
import path from "path";
import { SITE } from "@/lib/site";

/** 文章分享图：有 public/og/<slug>.png 就用它，否则回退全站分享图（由 scripts/og-images.mjs 生成） */
export function postOgImage(slug: string): string {
  const file = path.join(process.cwd(), "public", "og", `${slug}.png`);
  return fs.existsSync(file) ? `/og/${slug}.png` : SITE.ogImage;
}

export function tagHref(tag: string): string {
  return `/blog/tags/${encodeURIComponent(tag)}/`;
}

/** 序列化 JSON-LD，转义 < 防止注入 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
