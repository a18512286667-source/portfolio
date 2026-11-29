import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// 静态导出（output: export）下必须声明
export const dynamic = "force-static";

/** 添加到安卓主屏幕时用的名称和图标（图标由 npm run icons 生成） */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} · ${SITE.author}`,
    short_name: SITE.name,
    description: "靖淯茗的个人网站：项目、技术博客和学习笔记。",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "zh-CN",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
