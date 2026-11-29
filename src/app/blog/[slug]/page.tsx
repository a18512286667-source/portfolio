import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPost, extractToc, getRelatedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { SITE, POST_COVERS } from "@/lib/site";
import { screenshot, avatar } from "@/lib/images";
import { postOgImage, tagHref, jsonLd } from "@/lib/seo";
import Twikoo from "@/components/Twikoo";
import PostProgressBar from "@/components/PostProgressBar";
import PostToc from "@/components/PostToc";
import CodeBlock from "@/components/CodeBlock";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(decodeURIComponent(slug));
  const url = `/blog/${post.slug}/`;
  const image = postOgImage(post.slug);
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      url,
      siteName: "Jing's Lab",
      locale: "zh_CN",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [image],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(decodeURIComponent(slug));
  const toc = extractToc(post.content);
  const related = getRelatedPosts(post);

  const allPosts = getAllPosts();
  const idx = allPosts.findIndex((p) => p.slug === post.slug);
  const prev = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;
  const next = idx > 0 ? allPosts[idx - 1] : null;

  const structured = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "zh-CN",
    keywords: post.tags.join(", "),
    articleSection: post.category,
    image: `${SITE.url}${postOgImage(post.slug)}`,
    url: `${SITE.url}/blog/${post.slug}/`,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}/`,
    author: { "@type": "Person", name: SITE.author, url: SITE.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <PostProgressBar />

      {/* 与导航同一版心：正文 720px 靠左对齐，宽屏时目录在右侧 */}
      <div className="wrap grid gap-14 pt-[clamp(40px,6vw,72px)] pb-24 lg:grid-cols-[minmax(0,720px)_1fr]">
        <article className="min-w-0 max-w-[720px]">
          {/* 面包屑 */}
          <nav className="mb-8 flex items-center gap-1.5 text-[13px] text-muted" aria-label="面包屑">
            <Link href="/blog/" className="hover:text-foreground hover:underline">博客</Link>
            <span aria-hidden="true">›</span>
            <span>{post.category}</span>
          </nav>

          {/* 标题区 */}
          <header className="load-in mb-10">
            <p className="text-[14px] text-muted">{post.category}</p>
            <h1 className="page-title mt-2 !text-[clamp(32px,4.4vw,48px)]">
              {post.title}
            </h1>
            <p className="mt-5 text-[19px] sm:text-[21px] leading-[1.5] text-muted">{post.summary}</p>
            <div className="mt-7 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...avatar} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
              <div className="text-[14px] leading-tight">
                <p className="font-semibold">{SITE.author}</p>
                <p className="mt-0.5 text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} 分钟阅读
                </p>
              </div>
            </div>
          </header>

          {/* 封面 */}
          {POST_COVERS[post.slug] && (
            <div className="mb-12 aspect-[16/9] overflow-hidden rounded-[20px] bg-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...screenshot(POST_COVERS[post.slug], "(min-width: 760px) 720px, 100vw")}
                alt={post.title}
                // lazy：否则 React 会在首页预取文章页时顺带预加载大图（实测多下 180KB）。
                // 封面在首屏内，lazy 不影响打开文章时的加载。
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          {/* 正文 */}
          <div className="prose">
            <MDXRemote
              source={post.content}
              components={{ pre: CodeBlock }}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    rehypeSlug,
                    [rehypePrettyCode, { theme: "github-dark", keepBackground: true }],
                  ],
                },
              }}
            />
          </div>

          {/* 标签 */}
          {post.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2" aria-label="标签">
              {post.tags.map((t) => (
                <li key={t}>
                  <Link
                    href={tagHref(t)}
                    className="block rounded-full bg-tile px-3.5 py-1.5 text-[13px] text-muted transition-colors hover:text-foreground"
                  >
                    # {t}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* 作者卡 */}
          <div className="mt-10 flex items-center gap-4 rounded-[20px] bg-tile p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...avatar} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <div>
              <p className="text-[17px] font-semibold">{SITE.author}</p>
              <p className="mt-0.5 text-[15px] leading-relaxed text-muted">
                计算机专业在读，正在找实习。这个博客主要记录做项目时遇到的问题。
                <Link href="/resume/" className="link-more ml-1">简历</Link>
              </p>
            </div>
          </div>

          {/* 相关文章 */}
          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-title">
              <h2 id="related-title" className="text-[21px] font-semibold tracking-[-.015em]">相关文章</h2>
              <ul className="mt-3 border-t border-line">
                {related.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <Link href={`/blog/${p.slug}/`} className="group block py-4">
                      <p className="text-[13px] text-muted">
                        {formatDate(p.date)} · {p.category}
                      </p>
                      <p className="mt-0.5 text-[17px] font-semibold leading-snug group-hover:text-link">{p.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 上一篇 / 下一篇 */}
          {(prev || next) && (
            <nav className="mt-8 grid gap-4 sm:grid-cols-2" aria-label="上一篇和下一篇">
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}/`}
                  className="group rounded-[20px] bg-tile p-6 transition-colors hover:bg-[color-mix(in_srgb,var(--tile)_85%,var(--foreground))]"
                >
                  <p className="text-[13px] text-muted">上一篇</p>
                  <p className="mt-1.5 text-[17px] font-semibold leading-snug">{prev.title}</p>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {next && (
                <Link
                  href={`/blog/${next.slug}/`}
                  className="group rounded-[20px] bg-tile p-6 sm:text-right transition-colors hover:bg-[color-mix(in_srgb,var(--tile)_85%,var(--foreground))]"
                >
                  <p className="text-[13px] text-muted">下一篇</p>
                  <p className="mt-1.5 text-[17px] font-semibold leading-snug">{next.title}</p>
                </Link>
              )}
            </nav>
          )}

          <Twikoo key={post.slug} />
        </article>

        {/* 目录 */}
        {toc.length > 1 && (
          <aside className="hidden lg:block lg:pl-4" aria-label="文章目录">
            <PostToc items={toc} />
          </aside>
        )}
      </div>
    </>
  );
}
