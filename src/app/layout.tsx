import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { SITE } from "@/lib/site";

const titleDefault = "靖淯茗 | Jing's Lab";
const description =
  "靖淯茗的个人网站：技术博客、项目作品集与成长记录。关注 AI、数据库、操作系统与 Web 开发。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: titleDefault,
    template: "%s | Jing's Lab",
  },
  description,
  keywords: ["靖淯茗", "博客", "作品集", "AI", "Web开发", "微信小程序"],
  icons: { icon: "/avatar.svg" },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "Jing's Lab",
    title: titleDefault,
    description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description,
    images: [SITE.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
