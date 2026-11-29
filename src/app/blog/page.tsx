import type { Metadata } from "next";
import { getAllPosts, toPlainText } from "@/lib/posts";
import BlogList from "./BlogList";

export const metadata: Metadata = {
  title: "博客",
  description: "技术博客：AI、数据库、操作系统、Web 开发与学习笔记",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  // 正文转成纯文本一起下发，用于全文搜索（6 篇约几十 KB）
  const posts = getAllPosts().map(({ content, ...meta }) => ({ ...meta, text: toPlainText(content) }));
  return (
    <>
      <header className="mx-auto max-w-[980px] px-5 pt-[clamp(56px,9vw,96px)] pb-10">
        <h1 className="text-[clamp(40px,6vw,64px)] font-semibold leading-[1.1] tracking-[-.03em]">博客</h1>
        <p className="mt-4 max-w-[600px] text-[17px] sm:text-[19px] leading-[1.6] text-muted">
          {posts.length} 篇。主要是做项目时踩的坑和课上的笔记，偶尔写点别的。
        </p>
      </header>
      <BlogList posts={posts} />
    </>
  );
}
