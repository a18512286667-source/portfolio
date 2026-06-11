import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="block rounded-xl border border-line bg-surface p-6 transition-colors hover:border-primary group"
    >
      <div className="flex items-center gap-3 text-xs text-muted mb-2.5">
        <span className="text-primary">{post.category}</span>
        <span>{post.date}</span>
        <span>{post.readingMinutes} 分钟</span>
      </div>
      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
        {post.title}
      </h3>
      <p className="text-muted text-sm mt-2 leading-relaxed line-clamp-2">
        {post.summary}
      </p>
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
