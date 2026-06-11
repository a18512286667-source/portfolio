import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import BlogList from "./BlogList";

export const metadata: Metadata = {
  title: "博客",
  description: "技术博客：AI、数据库、操作系统、Web 开发与学习笔记",
};

export default function BlogPage() {
  const posts = getAllPosts().map(({ content: _, ...meta }) => meta);
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16">
      <h1 className="text-3xl font-bold mb-2">博客</h1>
      <p className="text-muted mb-10">记录学习与思考</p>
      <BlogList posts={posts} />
    </div>
  );
}
