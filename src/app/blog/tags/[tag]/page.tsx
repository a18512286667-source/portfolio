import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { tagHref } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag);
  return {
    title: `标签：${tag}`,
    description: `Jing's Lab 博客里标记为「${tag}」的文章`,
    alternates: { canonical: tagHref(tag) },
  };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const tag = decodeURIComponent((await params).tag);
  const posts = getPostsByTag(tag);
  const others = getAllTags().filter((t) => t.tag !== tag);

  return (
    <div className="wrap pb-[clamp(80px,10vw,120px)]">
      <PageHeader
        title={`# ${tag}`}
        lead={`${posts.length} 篇文章`}
        crumbs={[
          ["博客", "/blog/"],
          ["标签", null],
        ]}
      />

      <ul className="border-t border-line">
        {posts.map((p, i) => (
          <li key={p.slug} className="border-b border-line" data-reveal style={{ "--d": i } as React.CSSProperties}>
            <Link href={`/blog/${p.slug}/`} className="group row-link block py-7">
              <p className="meta">
                {formatDate(p.date)} · {p.category} · {p.readingMinutes} 分钟
              </p>
              <h2 className="item-title mt-1 transition-colors group-hover:text-link">{p.title}</h2>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <section className="mt-14" aria-labelledby="other-tags" data-reveal>
          <h2 id="other-tags" className="item-title">其他标签</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((t) => (
              <li key={t.tag}>
                <Link
                  href={tagHref(t.tag)}
                  className="block rounded-full bg-tile px-3.5 py-1.5 text-[14px] text-muted transition-colors hover:text-foreground"
                >
                  {t.tag} <span className="text-faint">{t.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
