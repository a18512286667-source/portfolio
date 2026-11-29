import { getAllPosts } from "@/lib/posts";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const posts = getAllPosts()
    .slice(0, 3)
    .map(({ content, ...meta }) => {
      void content; // 列表页不需要正文
      return meta;
    });
  // 静态导出：构建时的年份，用于时间线高亮“现在”
  const currentYear = String(new Date().getFullYear());
  return <HomeClient posts={posts} currentYear={currentYear} />;
}
