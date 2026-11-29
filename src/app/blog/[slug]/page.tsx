import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPost, extractToc } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { SITE, POST_COVERS } from "@/lib/site";
import Twikoo from "@/components/Twikoo";
import PostProgressBar from "@/components/PostProgressBar";
import PostToc from "@/components/PostToc";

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
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      url: `${SITE.url}/blog/${post.slug}/`,
      siteName: "Jing's Lab",
      locale: "zh_CN",
      images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [SITE.ogImage],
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

  const allPosts = getAllPosts();
  const idx = allPosts.findIndex((p) => p.slug === post.slug);
  const prev = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;
  const next = idx > 0 ? allPosts[idx - 1] : null;

  return (
    <>
      <PostProgressBar />

      <div className="mx-auto flex max-w-[1120px] gap-14 px-5 pt-[clamp(40px,7vw,80px)] pb-24">
        <article className="mx-auto min-w-0 max-w-[720px] flex-1">
          {/* 面包屑 */}
          <nav className="mb-8 flex items-center gap-1.5 text-[13px] text-muted" aria-label="面包屑">
            <Link href="/blog/" className="hover:text-foreground hover:underline">博客</Link>
            <span className="text-faint">›</span>
            <span>{post.category}</span>
          </nav>

          {/* 标题区 */}
          <header className="mb-10">
            <p className="text-[14px] font-semibold text-[#bf4800] dark:text-[#ff9f0a]">{post.category}</p>
            <h1 className="mt-2 text-[clamp(34px,5.5vw,52px)] font-semibold leading-[1.1] tracking-[-.03em]">
              {post.title}
            </h1>
            <p className="mt-5 text-[19px] sm:text-[21px] leading-[1.5] text-muted">{post.summary}</p>
            <div className="mt-7 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/avatar.jpg" alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
              <div className="text-[14px] leading-tight">
                <p className="font-semibold">靖淯茗</p>
                <p className="mt-0.5 text-muted">
                  {formatDate(post.date)} · {post.readingMinutes} 分钟阅读
                </p>
              </div>
            </div>
          </header>

          {/* 封面 */}
          {POST_COVERS[post.slug] && (
            <div className="mb-12 aspect-[16/9] overflow-hidden rounded-[20px] bg-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POST_COVERS[post.slug]}
                alt={post.title}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          {/* 正文 */}
          <div className="prose">
            <MDXRemote
              source={post.content}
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
            <div className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-tile px-3.5 py-1.5 text-[13px] text-muted">
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* 作者卡 */}
          <div className="mt-10 flex items-center gap-4 rounded-[20px] bg-tile p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatar.jpg" alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <div>
              <p className="text-[17px] font-semibold">靖淯茗</p>
              <p className="mt-0.5 text-[15px] leading-relaxed text-muted">
                计算机专业在读，在 AI / Web / 数据库之间折腾。Build · Learn · Share。
              </p>
            </div>
          </div>

          {/* 上一篇 / 下一篇 */}
          {(prev || next) && (
            <nav className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="更多文章">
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

          <Twikoo />
        </article>

        {/* 目录 */}
        {toc.length > 1 && (
          <aside className="hidden w-52 shrink-0 lg:block">
            <PostToc items={toc} />
          </aside>
        )}
      </div>
    </>
  );
}
