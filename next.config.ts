import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // 换页过渡：让路由跳转触发 React <ViewTransition>（见 SiteShell）
  experimental: { viewTransition: true },
};

export default nextConfig;
