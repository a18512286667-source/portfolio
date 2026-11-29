"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import clsx from "clsx";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { POST_COVERS } from "@/lib/site";
import { screenshot } from "@/lib/images";

export type SearchablePost = PostMeta & { text: string };

interface Hit {
  post: SearchablePost;
  score: number;
  /** 正文命中时的上下文片段 [前, 命中词, 后] */
  snippet?: [string, string, string];
}

/** 精确匹配：每个词都要出现在标题/标签/摘要/分类/正文之一 */
function exactSearch(posts: SearchablePost[], terms: string[]): Hit[] {
  const hits: Hit[] = [];
  for (const post of posts) {
    const fields = {
      title: post.title.toLowerCase(),
      tags: post.tags.join(" ").toLowerCase(),
      summary: `${post.summary} ${post.category}`.toLowerCase(),
      text: post.text.toLowerCase(),
    };
    let score = 0;
    let snippet: Hit["snippet"];
    let ok = true;
    for (const t of terms) {
      const inTitle = fields.title.includes(t);
      const inTags = fields.tags.includes(t);
      const inSummary = fields.summary.includes(t);
      const at = fields.text.indexOf(t);
      if (!inTitle && !inTags && !inSummary && at < 0) {
        ok = false;
        break;
      }
      score += (inTitle ? 6 : 0) + (inTags ? 4 : 0) + (inSummary ? 2 : 0) + (at >= 0 ? 1 : 0);
      if (!snippet && at >= 0 && !inTitle && !inSummary) {
        const start = Math.max(0, at - 28);
        const end = Math.min(post.text.length, at + t.length + 40);
        snippet = [
          (start > 0 ? "…" : "") + post.text.slice(start, at),
          post.text.slice(at, at + t.length),
          post.text.slice(at + t.length, end) + (end < post.text.length ? "…" : ""),
        ];
      }
    }
    if (ok) hits.push({ post, score, snippet });
  }
  return hits.sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1));
}

export default function BlogList({ posts }: { posts: SearchablePost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))),
    [posts]
  );

  // 没有精确结果时，用模糊匹配兜底（容错错别字），只看标题/摘要/标签
  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: [
          { name: "title", weight: 3 },
          { name: "tags", weight: 2 },
          { name: "summary", weight: 1 },
        ],
        threshold: 0.35,
        ignoreLocation: true, // 中文标题里关键词常在中间，不按位置扣分
      }),
    [posts]
  );

  const { hits, fuzzy } = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list: Hit[];
    let fuzzy = false;
    if (!q) {
      list = posts.map((post) => ({ post, score: 0 }));
    } else {
      list = exactSearch(posts, q.split(/\s+/));
      if (list.length === 0) {
        fuzzy = true;
        list = fuse.search(q).map((r) => ({ post: r.item, score: 0 }));
      }
    }
    if (category) list = list.filter((h) => h.post.category === category);
    return { hits: list, fuzzy };
  }, [category, fuse, posts, query]);

  return (
    <div className="wrap pb-[clamp(80px,10vw,120px)]">
      {/* 搜索 + 分类 */}
      <div className="load-in flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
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
            placeholder="搜索标题、标签或正文"
            className="h-9 w-full rounded-full bg-tile pl-10 pr-4 text-[15px] text-foreground outline-none transition-shadow placeholder:text-faint focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_35%,transparent)]"
          />
        </label>
      </div>

      {query.trim() && hits.length > 0 && (
        <p className="pb-4 text-[14px] text-muted" aria-live="polite">
          {fuzzy
              ? `没有完全匹配的结果，下面是 ${hits.length} 篇相近的文章`
              : `找到 ${hits.length} 篇文章（含正文匹配）`}
        </p>
      )}
      {hits.length === 0 ? (
        <p className="border-t border-line py-20 text-center text-[17px] text-muted" aria-live="polite">
          没有找到相关文章，换个关键词或分类试试。
        </p>
      ) : (
        <ul className="border-t border-line">
          {hits.map(({ post: p, snippet }, i) => (
            <li key={p.slug} className="border-b border-line" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <Link href={`/blog/${p.slug}/`} className="group row-link flex items-center gap-6 py-7">
                <div className="min-w-0 flex-1">
                  <p className="meta">
                    {formatDate(p.date)} · {p.category} · {p.readingMinutes} 分钟
                  </p>
                  <h2 className="item-title mt-1 transition-colors group-hover:text-link">
                    {p.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-muted line-clamp-2">{p.summary}</p>
                  {snippet && (
                    <p className="mt-2 rounded-[10px] bg-tile px-3 py-2 text-[14px] leading-[1.6] text-muted">
                      {snippet[0]}
                      <mark className="rounded-[3px] bg-[color-mix(in_srgb,var(--primary)_22%,transparent)] px-0.5 text-foreground">
                        {snippet[1]}
                      </mark>
                      {snippet[2]}
                    </p>
                  )}
                </div>
                {/* 缩略图位置固定（没有封面也占位），各行标题宽度一致 */}
                <div className="hidden h-[100px] w-[160px] shrink-0 overflow-hidden rounded-[14px] bg-tile sm:block">
                  {POST_COVERS[p.slug] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      {...screenshot(POST_COVERS[p.slug], "160px")}
                      alt=""
                      loading="lazy"
                      className="zoom-img h-full w-full object-cover object-top"
                    />
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
