"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import clsx from "clsx";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { POST_COVERS } from "@/lib/site";

const HATCH =
  "repeating-linear-gradient(135deg, rgba(56,232,176,.07) 0 12px, transparent 12px 24px)";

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

  const featured = shown[0];
  const rest = shown.slice(1);

  return (
    <div className="relative z-[2] mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] pb-20">
      {/* Search + filter tabs */}
      <div className="flex flex-col gap-4 pt-8 pb-9 border-b border-line">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索标题、标签或内容摘要..."
          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-faint focus:border-accent"
        />
        <div className="flex flex-wrap gap-2">
          {[null, ...categories].map((c) => {
            const active = category === c;
            return (
              <button
                key={c ?? "all"}
                onClick={() => setCategory(c)}
                className={clsx(
                  "font-mono text-xs px-[18px] py-2 rounded-lg border transition-all duration-200",
                  active
                    ? "border-accent bg-accent text-[#06120d] font-bold"
                    : "border-line bg-transparent text-muted hover:text-foreground hover:border-white/20"
                )}
              >
                {c ?? "全部"}
              </button>
            );
          })}
        </div>
      </div>

      {!featured ? (
        <p className="font-mono text-sm text-muted py-24 text-center">// 没有找到相关文章</p>
      ) : (
        <>
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}/`}
            className="group grid md:grid-cols-[1fr_1.1fr] gap-[clamp(24px,4vw,56px)] items-center border-b border-line py-12 transition-colors hover:bg-white/[.012]"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-[18px]">
                <span className="font-mono text-[10px] text-accent px-2.5 py-1 rounded-md border border-accent/35 tracking-[.1em]">
                  {featured.category}
                </span>
                <span className="font-mono text-[10px] text-faint tracking-[.08em]">FEATURED</span>
              </div>
              <h2 className="text-[clamp(24px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-.02em] mb-3.5 group-hover:text-accent transition-colors">
                {featured.title}
              </h2>
              <p className="text-muted text-base leading-[1.7] max-w-[420px] mb-[22px]">
                {featured.summary}
              </p>
              <div className="flex items-center gap-4 font-mono text-xs text-faint">
                <span>{formatDate(featured.date)}</span>
                <span className="text-line">·</span>
                <span>{featured.readingMinutes} 分钟阅读</span>
                <span className="ml-2 text-accent">阅读全文 →</span>
              </div>
            </div>
            <div
              className="aspect-[4/3] rounded-[14px] overflow-hidden border border-line grid place-items-center relative"
              style={POST_COVERS[featured.slug] ? undefined : { backgroundImage: HATCH }}
            >
              {POST_COVERS[featured.slug] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={POST_COVERS[featured.slug]}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              ) : (
                <span className="font-mono text-[11px] text-faint">[ 封面图 ]</span>
              )}
            </div>
          </Link>

          {/* Numbered list */}
          <div>
            {rest.map((p, i) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}/`}
                className="group grid grid-cols-[40px_1fr_auto] sm:grid-cols-[52px_1fr_auto] items-start gap-x-[22px] py-7 border-b border-line transition-colors hover:bg-white/[.012]"
              >
                <span className="font-mono text-[13px] text-faint pt-[3px]">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-mono text-[10px] text-accent px-2 py-[3px] rounded-[5px] border border-accent/30">
                      {p.category}
                    </span>
                    <span className="font-mono text-[11px] text-faint">
                      {formatDate(p.date)} · {p.readingMinutes} 分钟阅读
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-.01em] leading-snug mb-[7px] group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed line-clamp-2">{p.summary}</p>
                </div>
                <span className="font-mono text-base text-faint pt-[3px] group-hover:text-accent transition-colors">
                  →
                </span>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
