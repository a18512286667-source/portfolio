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

  const featured = shown[0];
  const rest = shown.slice(1);

  return (
    <div className="mx-auto max-w-[1024px] px-5 pb-[clamp(80px,10vw,120px)]">
      {/* 搜索 + 分类 */}
      <div className="flex flex-col items-center gap-5 pb-12">
        <label className="relative w-full max-w-[560px]">
          <span className="sr-only">搜索文章</span>
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint"
            width="16"
            height="16"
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
            placeholder="搜索标题、标签或摘要"
            className="h-11 w-full rounded-xl bg-tile pl-11 pr-4 text-[17px] text-foreground outline-none transition-shadow placeholder:text-faint focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_35%,transparent)]"
          />
        </label>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="文章分类">
          {[null, ...categories].map((c) => {
            const active = category === c;
            return (
              <button
                key={c ?? "all"}
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={clsx(
                  "h-9 rounded-full px-4 text-[14px] transition-colors",
                  active
                    ? "bg-foreground text-background"
                    : "bg-tile text-foreground/80 hover:text-foreground"
                )}
              >
                {c ?? "全部"}
              </button>
            );
          })}
        </div>
      </div>

      {!featured ? (
        <p className="py-24 text-center text-[17px] text-muted">没有找到相关文章。</p>
      ) : (
        <>
          {/* 头条 */}
          <Link
            href={`/blog/${featured.slug}/`}
            className="group tile tile-hover bg-tile grid items-center md:grid-cols-[1fr_1.15fr]"
          >
            <div className="order-2 p-8 sm:p-11 md:order-1">
              <p className="text-[12px] font-semibold text-[#bf4800] dark:text-[#ff9f0a]">最新 · {featured.category}</p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-.025em]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[17px] leading-[1.55] text-muted">{featured.summary}</p>
              <p className="mt-5 text-[14px] text-faint">
                {formatDate(featured.date)} · {featured.readingMinutes} 分钟阅读
              </p>
              <span className="link-more mt-4 text-[17px]">阅读全文</span>
            </div>
            <div className="relative order-1 aspect-[16/10] h-full overflow-hidden md:order-2 md:aspect-auto md:min-h-[360px]">
              {POST_COVERS[featured.slug] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={POST_COVERS[featured.slug]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <CoverFallback category={featured.category} />
              )}
            </div>
          </Link>

          {/* 其余文章 */}
          {rest.length > 0 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}/`}
                  className="group tile tile-hover bg-tile flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {POST_COVERS[p.slug] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={POST_COVERS[p.slug]}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CoverFallback category={p.category} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[12px] font-semibold text-muted">{p.category}</p>
                    <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.25] tracking-[-.015em]">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-muted line-clamp-2">{p.summary}</p>
                    <p className="mt-auto pt-5 text-[13px] text-faint">
                      {formatDate(p.date)} · {p.readingMinutes} 分钟阅读
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

const CATEGORY_GRADIENT: Record<string, string> = {
  AI: "linear-gradient(135deg, #5e5ce6, #bf5af2)",
  数据库: "linear-gradient(135deg, #0a84ff, #30d158)",
  操作系统: "linear-gradient(135deg, #1d1d1f, #48484a)",
  Web开发: "linear-gradient(135deg, #0071e3, #64d2ff)",
  学习笔记: "linear-gradient(135deg, #ff9f0a, #ff375f)",
  生活: "linear-gradient(135deg, #30d158, #64d2ff)",
};

function CoverFallback({ category }: { category: string }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{ background: CATEGORY_GRADIENT[category] ?? "linear-gradient(135deg, #0071e3, #7d5cf5)" }}
    >
      <span className="text-[32px] font-semibold tracking-[-.02em] text-white/95">{category}</span>
    </div>
  );
}
