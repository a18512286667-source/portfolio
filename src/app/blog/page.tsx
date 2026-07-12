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
    <>
      <header className="mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] pt-[clamp(110px,15vh,150px)] pb-2">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <p className="font-mono text-[13px] tracking-[.22em] text-accent mb-5">// 博客</p>
            <h1 className="text-[clamp(42px,6.5vw,88px)] font-bold tracking-[-.035em] leading-[.96]">
              记录每一次<br />折腾与思考
            </h1>
            <p className="text-muted text-[17px] mt-6 max-w-[480px] leading-relaxed">
              写下来才算真的懂。记给未来的自己，也分享给同路的你。
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-[11px] text-faint mb-1.5">TOTAL</div>
            <div className="text-[clamp(48px,6vw,80px)] font-bold tracking-[-.04em] leading-none">
              {posts.length}
            </div>
            <div className="font-mono text-[11px] text-faint mt-1">篇文章</div>
          </div>
        </div>
      </header>
      <BlogList posts={posts} />
    </>
  );
}
