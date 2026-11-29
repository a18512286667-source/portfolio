import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import BlogList from "./BlogList";

export const metadata: Metadata = {
  title: "博客",
  description: "技术博客：AI、数据库、操作系统、Web 开发与学习笔记",
};

export default function BlogPage() {
  const posts = getAllPosts().map(({ content, ...meta }) => {
    void content; // 列表页不需要正文
    return meta;
  });
  return (
    <>
      <header className="px-5 pt-[clamp(64px,10vw,112px)] pb-10 text-center">
        <p className="text-[19px] sm:text-[21px] font-semibold text-muted">博客 · {posts.length} 篇文章</p>
        <h1 className="mx-auto mt-2 max-w-[820px] text-[clamp(40px,7vw,80px)] font-semibold leading-[1.05] tracking-[-.035em]">
          记录每一次
          <br />
          折腾与思考。
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[19px] sm:text-[21px] leading-[1.45] text-muted">
          写下来才算真的懂。记给未来的自己，也分享给同路的你。
        </p>
      </header>
      <BlogList posts={posts} />
    </>
  );
}
