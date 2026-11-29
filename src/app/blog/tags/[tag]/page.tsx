import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { tagHref } from "@/lib/seo";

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
    <div className="mx-auto max-w-[980px] px-5 pb-[clamp(80px,10vw,120px)]">
      <header className="pt-[clamp(56px,9vw,96px)] pb-10">
        <nav className="mb-4 flex items-center gap-1.5 text-[13px] text-muted" aria-label="面包屑">
          <Link href="/blog/" className="hover:text-foreground hover:underline">博客</Link>
          <span aria-hidden="true">›</span>
          <span>标签</span>
        </nav>
        <h1 className="text-[clamp(36px,5.5vw,56px)] font-semibold leading-[1.1] tracking-[-.03em]"># {tag}</h1>
        <p className="mt-3 text-[17px] text-muted">{posts.length} 篇文章</p>
      </header>

      <ul className="border-t border-line">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/blog/${p.slug}/`} className="group block py-7">
              <p className="text-[13px] text-muted">
                {formatDate(p.date)} · {p.category} · {p.readingMinutes} 分钟
              </p>
              <h2 className="mt-1 text-[20px] sm:text-[24px] font-semibold leading-[1.3] tracking-[-.015em] group-hover:text-link">
                {p.title}
              </h2>
              <p className="mt-2 text-[15px] sm:text-[17px] leading-[1.55] text-muted">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <section className="mt-14" aria-labelledby="other-tags">
          <h2 id="other-tags" className="text-[21px] font-semibold">其他标签</h2>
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
