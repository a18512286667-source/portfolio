import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPost, extractToc } from "@/lib/posts";
import { SITE } from "@/lib/site";
import Twikoo from "@/components/Twikoo";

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

  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 flex gap-12">
      <article className="min-w-0 flex-1 max-w-3xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-3 text-sm text-muted mb-4">
            <Link href="/blog/" className="hover:text-primary transition-colors">
              博客
            </Link>
            <span>/</span>
            <span className="text-primary">{post.category}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-snug">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted mt-4">
            <span>{post.date}</span>
            <span>{post.readingMinutes} 分钟阅读</span>
          </div>
        </header>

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

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-12">
            {post.tags.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full border border-line text-muted"
              >
                # {t}
              </span>
            ))}
          </div>
        )}

        <Twikoo />
      </article>

      {toc.length > 1 && (
        <aside className="hidden lg:block w-56 shrink-0">
          <nav className="sticky top-24 text-sm">
            <p className="font-semibold mb-3 text-muted">目录</p>
            <ul className="space-y-2 border-l border-line">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={
                      (item.level === 3 ? "pl-7 " : "pl-4 ") +
                      "block text-muted hover:text-primary transition-colors leading-snug"
                    }
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  );
}
