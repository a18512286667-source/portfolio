import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE, PROJECTS, SKILLS, TIMELINE, CONTACTS, POST_COVERS } from "@/lib/site";
import { jsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PROJECT_COVER, PROJECT_CATEGORY } from "@/components/projectMeta";
import { screenshot, avatar } from "@/lib/images";
import { SectionHead } from "@/components/PageHeader";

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

const LEVEL_SCORE: Record<string, number> = { 熟练: 3, 掌握: 2, 了解: 1 };

const d = (i: number) => ({ "--d": i }) as React.CSSProperties;

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const featured = PROJECTS.filter((p) => p.featured);
  // 静态导出：按构建时的年份区分“已发生”和“计划中”
  const currentYear = String(new Date().getFullYear());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(STRUCTURED) }} />
      {/* ── 开头 ── */}
      <header className="hero">
        <div className="hero-glow" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="wrap load-in pt-[clamp(72px,12vh,136px)] pb-[clamp(72px,11vh,120px)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...avatar} alt="靖淯茗的头像" width={80} height={80} className="avatar-ring h-20 w-20 rounded-full object-cover" />
          <h1 className="hero-title mt-7">你好，我是靖淯茗</h1>
          <p className="page-lead !mt-5 sm:!text-[22px]">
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
      <section id="about" className="section scroll-mt-12 bg-section">
        <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-start">
          <div>
            <SectionHead title="关于我" />
            <div className="space-y-4 text-[17px] leading-[1.7] text-muted sm:text-[19px]">
              <p data-reveal style={d(1)}>
                2024 年开始读计算机，学过数据库、操作系统和数据结构。数据库课上做过一个学生管理系统，Java 加 MySQL。
              </p>
              <p data-reveal style={d(2)}>
                后来有了自己的云服务器，开始把做的东西放上去：诗云、FitPiece 拼图、图床、评论系统，还有这个博客。从 SSH、Docker 到 HTTPS，过程都记在博客里了。
              </p>
              <p data-reveal style={d(3)}>现在在找实习，方向是 AI、Web 开发和数据库。</p>
            </div>
          </div>

          <dl className="tile tile-shadow bg-tile-alt px-6 py-2 md:mt-[72px]" data-reveal style={d(2)}>
            {PROFILE.map(([k, v], i) => (
              <div
                key={k}
                className={`flex items-center justify-between gap-6 py-3.5 text-[17px] ${i > 0 ? "border-t border-line/70" : ""}`}
              >
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 技能 ── */}
      <section id="skills" className="section scroll-mt-12">
        <div className="wrap">
          <SectionHead title="技能" />
          <ul className="tile bg-tile px-6 py-2 sm:px-8" data-reveal>
            {SKILLS.map((s, i) => {
              const score = LEVEL_SCORE[s.level] ?? 1;
              return (
                <li
                  key={s.name}
                  className={`grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 sm:grid-cols-[150px_1fr_auto] ${i > 0 ? "border-t border-line/70" : ""}`}
                >
                  <span className="text-[17px] font-semibold">{s.name}</span>
                  <span className="order-3 col-span-2 text-[15px] text-muted sm:order-none sm:col-span-1">{s.desc}</span>
                  <span className="flex items-center gap-3">
                    <span className="meter" aria-hidden="true">
                      {[0, 1, 2].map((k) => (
                        <i key={k} className={k < score ? "on" : undefined} style={{ "--d": i, "--m": k } as React.CSSProperties} />
                      ))}
                    </span>
                    <span className="w-8 text-[14px] text-muted">{s.level}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── 项目 ── */}
      <section id="work" className="section bg-section">
        <div className="wrap">
          <SectionHead title="项目" more={["/projects/", "全部项目"]} />
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((p, i) => {
              const external = p.preview?.startsWith("http");
              const cover = PROJECT_COVER[p.name];
              return (
                <a
                  key={p.name}
                  href={p.preview || undefined}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="group tile tile-hover tile-shadow bg-tile-alt flex flex-col"
                  data-reveal
                  style={d(i)}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-tile">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        {...screenshot(cover, "(min-width: 768px) 320px, 100vw")}
                        alt={`${p.name} 截图`}
                        loading="lazy"
                        className="zoom-img h-full w-full object-cover object-top"
                      />
                    ) : (
                      // 还没有截图：显示站点地址
                      <div className="grid h-full place-items-center text-[15px] text-faint">
                        {p.preview?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "暂无截图"}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="meta">{PROJECT_CATEGORY[p.name] ?? "Web"}</p>
                    <h3 className="item-title mt-1">{p.name}</h3>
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
      <section id="blog" className="section">
        <div className="wrap">
          <SectionHead title="最近写的" more={["/blog/", "全部文章"]} />
          <ul className="border-t border-line">
            {posts.map((post, i) => (
              <li key={post.slug} className="border-b border-line" data-reveal style={d(i)}>
                <Link href={`/blog/${post.slug}/`} className="group row-link flex items-center gap-5 py-6">
                  <div className="min-w-0 flex-1">
                    <p className="meta">
                      {formatDate(post.date)} · {post.category}
                    </p>
                    <h3 className="item-title mt-1 transition-colors group-hover:text-link">{post.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-muted line-clamp-2">{post.summary}</p>
                  </div>
                  <div className="hidden h-[88px] w-[140px] shrink-0 overflow-hidden rounded-[12px] bg-tile sm:block">
                    {POST_COVERS[post.slug] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        {...screenshot(POST_COVERS[post.slug], "140px")}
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
        </div>
      </section>

      {/* ── 时间线 ── */}
      <section id="path" className="section bg-section">
        <div className="wrap">
          <SectionHead title="时间线" />
          <ol className="timeline" data-reveal>
            {TIMELINE.map((t, i) => {
              const done = t.year <= currentYear;
              const now = t.year === currentYear;
              const next = TIMELINE[i + 1];
              return (
                <li key={t.year} className={`tl-item${done ? " done" : ""}${now ? " now" : ""}`}>
                  <span className="tl-dot" aria-hidden="true" />
                  {next && (
                    <span
                      className="tl-line"
                      aria-hidden="true"
                      style={{ "--fill": next.year <= currentYear ? 1 : 0, "--d": i } as React.CSSProperties}
                    />
                  )}
                  <p className={`text-[40px] font-semibold leading-none tracking-[-.03em] ${done ? "" : "text-muted"}`}>
                    {t.year}
                  </p>
                  <h3 className={`mt-4 text-[17px] font-semibold ${done ? "" : "text-muted"}`}>
                    {t.title}
                    {now && <span className="ml-2 rounded-full bg-primary px-2 py-0.5 align-[2px] text-[11px] font-semibold text-white">现在</span>}
                    {!done && <span className="ml-1.5 text-[13px] font-normal text-faint">计划</span>}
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
      <section id="contact" className="section scroll-mt-12">
        <div className="wrap">
          <SectionHead title="联系我" />
          <div data-reveal style={d(1)}>
            <p className="max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-[19px]">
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
        </div>
      </section>
    </>
  );
}
