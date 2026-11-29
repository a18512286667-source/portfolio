import type { Metadata } from "next";
import { getAllPosts, toPlainText } from "@/lib/posts";
import BlogList from "./BlogList";
import { PageHeader } from "@/components/PageHeader";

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
      <div className="wrap">
        <PageHeader title="博客" lead={`${posts.length} 篇。主要是做项目时踩的坑和课上的笔记，偶尔写点别的。`} />
      </div>
      <BlogList posts={posts} />
    </>
  );
}
