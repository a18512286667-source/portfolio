import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE, PROJECTS, SKILLS, TIMELINE, CONTACTS, POST_COVERS } from "@/lib/site";
import { jsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PROJECT_COVER, PROJECT_CATEGORY } from "@/components/projectMeta";
import { screenshot, avatar } from "@/lib/images";

const PROFILE: [string, string][] = [
  ["专业", "计算机科学"],
  ["方向", "AI · Web · 数据库"],
  ["在做", "Jing's Lab"],
  ["坐标", "中国"],
  ["状态", "开放合作 / 找实习"],
];

const EMAIL = CONTACTS.find((c) => c.name === "Email");

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const GITHUB = "https://github.com/a18512286667-source";

const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "zh-CN" },
    {
      "@type": "Person",
      name: SITE.author,
      url: SITE.url,
      image: `${SITE.url}/avatar-320.webp`,
      jobTitle: "计算机专业学生",
      knowsAbout: ["AI 应用开发", "Web 开发", "数据库"],
      sameAs: [GITHUB],
    },
  ],
};

function SectionHead({ title, more }: { title: string; more?: [string, string] }) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4">
      <h2 className="text-[28px] sm:text-[40px] font-semibold tracking-[-.025em] leading-[1.15]">{title}</h2>
      {more && (
        <Link href={more[0]} className="link-more shrink-0 text-[15px] sm:text-[17px]">
          {more[1]}
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const featured = PROJECTS.filter((p) => p.featured);
  // 静态导出：按构建时的年份区分“已发生”和“计划中”
  const currentYear = String(new Date().getFullYear());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(STRUCTURED) }} />
      {/* ── 开头 ── */}
      <header className="px-5 pt-[clamp(64px,11vh,120px)] pb-[clamp(64px,10vh,104px)]">
        <div className="mx-auto max-w-[980px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...avatar} alt="靖淯茗的头像" width={80} height={80} className="h-20 w-20 rounded-full object-cover" />
          <h1 className="mt-6 text-[clamp(44px,7vw,80px)] font-semibold leading-[1.05] tracking-[-.035em]">
            你好，我是靖淯茗
          </h1>
          <p className="mt-5 max-w-[640px] text-[19px] sm:text-[22px] leading-[1.5] text-muted">
            计算机专业在读。做过一个古诗词 3D 星图、一个拼图游戏和一个接了 DeepSeek
            的微信小程序，都部署在自己的服务器上。这里放项目和学习笔记。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/projects/" className="btn-primary">看看项目</Link>
            <Link href="/blog/" className="link-more text-[17px]">读博客</Link>
            <Link href="/resume/" className="link-more text-[17px]">简历</Link>
          </div>
        </div>
      </header>

      {/* ── 关于 ── */}
      <section id="about" className="scroll-mt-12 bg-section px-5 py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto grid max-w-[980px] gap-10 md:grid-cols-[1.3fr_1fr] md:items-start">
          <div>
            <h2 className="text-[28px] sm:text-[40px] font-semibold tracking-[-.025em] leading-[1.15]">关于我</h2>
            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.7] text-muted">
              2024 年开始读计算机，学过数据库、操作系统和数据结构。数据库课上做过一个学生管理系统，Java 加 MySQL。
            </p>
            <p className="mt-4 text-[17px] sm:text-[19px] leading-[1.7] text-muted">
              后来有了自己的云服务器，开始把做的东西放上去：诗云、FitPiece 拼图、图床、评论系统，还有这个博客。从 SSH、Docker 到 HTTPS，过程都记在博客里了。
            </p>
            <p className="mt-4 text-[17px] sm:text-[19px] leading-[1.7] text-muted">
              现在在找实习，方向是 AI、Web 开发和数据库。
            </p>
          </div>

          <dl className="tile tile-shadow bg-tile-alt px-6 py-2">
            {PROFILE.map(([k, v], i) => (
              <div
                key={k}
                className={`flex items-center justify-between gap-6 py-3.5 text-[17px] ${i > 0 ? "border-t border-line/70" : ""}`}
              >
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 技能 ── */}
      <section id="skills" className="scroll-mt-12 px-5 py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[980px]">
          <SectionHead title="技能" />
          <ul className="tile bg-tile px-6 sm:px-8 py-2">
            {SKILLS.map((s, i) => (
              <li
                key={s.name}
                className={`grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 py-4 sm:grid-cols-[160px_1fr_auto] ${i > 0 ? "border-t border-line/70" : ""}`}
              >
                <span className="text-[17px] font-semibold">{s.name}</span>
                <span className="order-3 col-span-2 text-[15px] text-muted sm:order-none sm:col-span-1">{s.desc}</span>
                <span className="text-[14px] text-muted">{s.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 项目 ── */}
      <section id="work" className="bg-section px-5 py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[980px]">
          <SectionHead title="项目" more={["/projects/", "全部项目"]} />
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((p) => {
              const external = p.preview?.startsWith("http");
              const cover = PROJECT_COVER[p.name];
              return (
                <a
                  key={p.name}
                  href={p.preview || undefined}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="group tile tile-hover tile-shadow bg-tile-alt flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-tile">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        {...screenshot(cover, "(min-width: 768px) 320px, 100vw")}
                        alt={`${p.name} 截图`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      // 还没有截图：显示站点地址
                      <div className="grid h-full place-items-center text-[15px] text-faint">
                        {p.preview?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "暂无截图"}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[13px] text-muted">{PROJECT_CATEGORY[p.name] ?? "Web"}</p>
                    <h3 className="mt-1 text-[21px] font-semibold leading-[1.25] tracking-[-.015em]">{p.name}</h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-muted">{p.desc}</p>
                    <p className="mt-auto pt-5 text-[13px] text-faint">{p.tech.join(" · ")}</p>
                    {p.preview && <span className="link-more mt-3 text-[15px]">打开</span>}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 文章 ── */}
      <section id="blog" className="px-5 py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[980px]">
          <SectionHead title="最近写的" more={["/blog/", "全部文章"]} />
          <ul className="border-t border-line">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link href={`/blog/${post.slug}/`} className="group flex items-center gap-5 py-6">
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-muted">
                      {formatDate(post.date)} · {post.category}
                    </p>
                    <h3 className="mt-1 text-[19px] sm:text-[21px] font-semibold leading-[1.3] tracking-[-.015em] group-hover:text-link">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-muted line-clamp-2">{post.summary}</p>
                  </div>
                  {POST_COVERS[post.slug] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      {...screenshot(POST_COVERS[post.slug], "140px")}
                      alt=""
                      loading="lazy"
                      className="hidden sm:block h-[88px] w-[140px] shrink-0 rounded-[12px] object-cover object-top"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 时间线 ── */}
      <section id="path" className="bg-section px-5 py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[980px]">
          <SectionHead title="时间线" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t) => {
              const planned = t.year > currentYear;
              return (
                <li key={t.year} className={planned ? "text-muted" : undefined}>
                  <p className="text-[40px] font-semibold leading-none tracking-[-.03em]">{t.year}</p>
                  <h3 className="mt-4 border-t border-line pt-4 text-[17px] font-semibold">
                    {t.title}
                    {planned && <span className="ml-1.5 text-[13px] font-normal text-faint">计划</span>}
                  </h3>
                  <ul className="mt-1.5 space-y-1">
                    {t.items.map((item) => (
                      <li key={item} className="text-[15px] leading-[1.5] text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── 联系 ── */}
      <section id="contact" className="scroll-mt-12 px-5 py-[clamp(72px,10vw,128px)]">
        <div className="mx-auto max-w-[980px]">
          <h2 className="text-[28px] sm:text-[40px] font-semibold tracking-[-.025em] leading-[1.15]">联系我</h2>
          <p className="mt-4 max-w-[560px] text-[17px] sm:text-[19px] leading-[1.6] text-muted">
            实习机会、项目合作，或者看了哪篇文章想聊聊，都可以发邮件或加微信。
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={EMAIL?.href} className="btn-primary">发邮件</a>
            <Link href="/resume/" className="link-more text-[17px]">看简历</Link>
            <a href="/wechat-qr.jpg" target="_blank" rel="noreferrer" className="link-more text-[17px]">微信二维码</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="link-more text-[17px]">GitHub</a>
          </div>
          {EMAIL && <p className="mt-5 text-[15px] text-muted">{EMAIL.value}</p>}
        </div>
      </section>
    </>
  );
}
