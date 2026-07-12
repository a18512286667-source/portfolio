import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// 静态导出（output: export）下必须声明，否则构建报错
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/twikoo/"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
