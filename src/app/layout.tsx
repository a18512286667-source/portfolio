import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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

const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.remove("dark")}else{document.documentElement.classList.add("dark")}}catch(e){document.documentElement.classList.add("dark")}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
