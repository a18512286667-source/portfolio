"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import clsx from "clsx";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { POST_COVERS } from "@/lib/site";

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
    let list = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : posts;
    if (category) list = list.filter((p) => p.category === category);
    return list;
  }, [category, fuse, posts, query]);

  return (
    <div className="mx-auto max-w-[980px] px-5 pb-[clamp(80px,10vw,120px)]">
      {/* 搜索 + 分类 */}
      <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="文章分类">
          {[null, ...categories].map((c) => {
            const active = category === c;
            return (
              <button
                key={c ?? "all"}
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={clsx(
                  "h-9 rounded-full px-4 text-[14px] transition-colors",
                  active ? "bg-foreground text-background" : "bg-tile text-foreground/80 hover:text-foreground"
                )}
              >
                {c ?? "全部"}
              </button>
            );
          })}
        </div>
        <label className="relative w-full sm:max-w-[280px]">
          <span className="sr-only">搜索文章</span>
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索"
            className="h-9 w-full rounded-full bg-tile pl-10 pr-4 text-[15px] text-foreground outline-none transition-shadow placeholder:text-faint focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_35%,transparent)]"
          />
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="border-t border-line py-20 text-center text-[17px] text-muted">没有找到相关文章。</p>
      ) : (
        <ul className="border-t border-line">
          {shown.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/blog/${p.slug}/`} className="group flex items-center gap-6 py-7">
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] text-muted">
                    {formatDate(p.date)} · {p.category} · {p.readingMinutes} 分钟
                  </p>
                  <h2 className="mt-1 text-[20px] sm:text-[24px] font-semibold leading-[1.3] tracking-[-.015em] group-hover:text-link">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-[15px] sm:text-[17px] leading-[1.55] text-muted line-clamp-2">{p.summary}</p>
                </div>
                {POST_COVERS[p.slug] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={POST_COVERS[p.slug]}
                    alt=""
                    loading="lazy"
                    className="hidden sm:block h-[110px] w-[176px] shrink-0 rounded-[14px] object-cover object-top"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
