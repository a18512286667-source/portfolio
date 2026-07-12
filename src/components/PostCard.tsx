import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group block rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_24px_rgba(56,232,176,0.07)]"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium tracking-wider uppercase text-primary">
          {post.category}
        </span>
        <span className="text-xs text-muted font-mono">
          {formatDate(post.date)}
        </span>
      </div>
      <h3 className="font-semibold text-lg leading-snug group-hover:text-primary transition-colors duration-200">
        {post.title}
      </h3>
      <p className="text-muted text-sm mt-2 leading-relaxed line-clamp-2">
        {post.summary}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs text-muted font-mono">{post.readingMinutes} 分钟阅读</span>
        <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          阅读全文 →
        </span>
      </div>
    </Link>
  );
}
