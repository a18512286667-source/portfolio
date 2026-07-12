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

      <div className="mx-auto max-w-6xl px-5 pt-16 pb-24 flex gap-14">
        {/* Article */}
        <article className="min-w-0 flex-1 max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-faint mb-8">
            <span className="text-faint">~/jing/lab</span>
            <span>/</span>
            <Link href="/blog/" className="hover:text-accent transition-colors">
              blog
            </Link>
            <span>/</span>
            <span className="text-accent">{post.category}</span>
          </div>

          {/* Header */}
          <header className="mb-12">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent px-2.5 py-1 rounded-full border border-accent/30 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent [animation:jl-pulse_2s_infinite]" />
              {post.category}
            </span>
            <h1 className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.08] tracking-[-.025em] mb-6">
              {post.title}
            </h1>
            <p className="text-muted text-lg leading-[1.7] mb-7">{post.summary}</p>
            <div className="flex items-center gap-3 py-[18px] border-y border-line">
              <span className="grid place-items-center w-[30px] h-[30px] rounded-full border border-accent/40 text-accent text-sm font-semibold shrink-0">
                靖
              </span>
              <span className="text-sm text-foreground">靖淯茗</span>
              <span className="text-line">·</span>
              <span className="text-sm text-faint font-mono">{formatDate(post.date)}</span>
              <span className="text-line">·</span>
              <span className="text-sm text-faint font-mono">{post.readingMinutes} 分钟阅读</span>
            </div>
          </header>

          {/* Cover */}
          {POST_COVERS[post.slug] && (
            <div className="aspect-[16/8] rounded-[14px] overflow-hidden border border-line mb-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POST_COVERS[post.slug]}
                alt={post.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Content */}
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

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-12">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1 rounded-full border border-line text-muted"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

          {/* Author card */}
          <div className="mt-10 flex items-center gap-4 rounded-[14px] border border-line bg-surface p-[22px]">
            <span className="grid place-items-center w-12 h-12 rounded-full border border-accent/40 text-accent text-lg font-semibold shrink-0">
              靖
            </span>
            <div>
              <p className="font-semibold">靖淯茗</p>
              <p className="text-muted text-sm leading-relaxed mt-0.5">
                计算机专业在读，在 AI / Web / 数据库之间折腾。Build · Learn · Share。
              </p>
            </div>
          </div>

          {/* Prev / Next */}
          {(prev || next) && (
            <nav className="mt-10 pt-8 border-t border-line grid grid-cols-2 gap-4">
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}/`}
                  className="group rounded-xl border border-line bg-surface p-5 transition-all hover:border-accent/40"
                >
                  <p className="text-xs text-faint font-mono mb-2">← 上一篇</p>
                  <p className="text-sm font-medium group-hover:text-accent transition-colors leading-snug">
                    {prev.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/blog/${next.slug}/`}
                  className="group rounded-xl border border-line bg-surface p-5 text-right transition-all hover:border-accent/40"
                >
                  <p className="text-xs text-faint font-mono mb-2">下一篇 →</p>
                  <p className="text-sm font-medium group-hover:text-accent transition-colors leading-snug">
                    {next.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}

          <Twikoo />
        </article>

        {/* TOC sidebar */}
        {toc.length > 1 && (
          <aside className="hidden lg:block w-52 shrink-0">
            <PostToc items={toc} />
          </aside>
        )}
      </div>
    </>
  );
}
