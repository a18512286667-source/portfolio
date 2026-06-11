"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import clsx from "clsx";
import PostCard from "@/components/PostCard";
import type { PostMeta } from "@/lib/posts";

export default function BlogList({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))),
    [posts]
  );

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ["title", "summary", "tags", "category"],
        threshold: 0.35,
      }),
    [posts]
  );

  const shown = useMemo(() => {
    let list = query ? fuse.search(query).map((r) => r.item) : posts;
    if (category) list = list.filter((p) => p.category === category);
    return list;
  }, [query, category, posts, fuse]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索文章…"
          className="flex-1 rounded-full border border-line bg-surface px-5 py-2.5 text-sm outline-none focus:border-primary transition-colors"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory(null)}
            className={clsx(
              "px-4 py-1.5 rounded-full text-sm border transition-colors",
              category === null
                ? "border-primary text-primary"
                : "border-line text-muted hover:text-foreground"
            )}
          >
            全部
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(category === c ? null : c)}
              className={clsx(
                "px-4 py-1.5 rounded-full text-sm border transition-colors",
                category === c
                  ? "border-primary text-primary"
                  : "border-line text-muted hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="text-muted py-20 text-center">没有找到相关文章</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {shown.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
