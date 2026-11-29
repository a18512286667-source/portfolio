"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS, TIMELINE, CONTACTS, POST_COVERS } from "@/lib/site";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import { PROJECT_COVER, PROJECT_CATEGORY, ProjectPlaceholder } from "@/components/projectMeta";

const SKILL_GROUPS = [
  {
    icon: (
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15z" />
    ),
    color: "#bf5af2",
    title: "机器学习 / AI",
    desc: "从模型训练到把 LLM 接进真实应用。",
    tags: ["Python", "DeepSeek API", "Prompt 工程", "RAG"],
  },
  {
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />,
    color: "#0a84ff",
    title: "Web 开发",
    desc: "前后端通吃，把想法做成能用的产品。",
    tags: ["JavaScript", "React", "Node.js", "微信小程序"],
  },
  {
    icon: (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12" />
      </>
    ),
    color: "#30d158",
    title: "数据库 / 系统",
    desc: "关心数据怎么存、怎么查、怎么不丢。",
    tags: ["MySQL", "Linux", "Docker", "系统设计"],
  },
];

const PROFILE: [string, string][] = [
  ["专业", "计算机科学"],
  ["方向", "AI · Web · 数据库"],
  ["在做", "Jing's Lab"],
  ["坐标", "中国"],
  ["状态", "开放合作 / 找实习"],
];

const EMAIL = CONTACTS.find((c) => c.name === "Email");

const ease = [0.25, 0.1, 0.25, 1] as const;

function SectionHead({ title, sub, more }: { title: string; sub?: string; more?: [string, string] }) {
  return (
    <Reveal className="mb-10 sm:mb-14 text-center">
      <h2 className="text-[32px] sm:text-[48px] font-semibold tracking-[-.025em] leading-[1.1]">{title}</h2>
      {sub && <p className="mt-3 text-[19px] sm:text-[21px] text-muted leading-snug">{sub}</p>}
      {more && (
        <Link href={more[0]} className="link-more mt-4 text-[17px]">
          {more[1]}
        </Link>
      )}
    </Reveal>
  );
}

interface Props {
  posts: PostMeta[];
  currentYear: string;
}

export default function HomeClient({ posts, currentYear }: Props) {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* ── HERO ── */}
      <header className="relative overflow-hidden px-5 pt-[clamp(72px,14vh,140px)] pb-[clamp(72px,12vh,120px)] text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto mb-7 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full shadow-[0_8px_30px_rgba(0,0,0,.12)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.jpg" alt="靖淯茗" className="h-full w-full object-cover" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="text-[19px] sm:text-[21px] font-semibold text-muted"
        >
          靖淯茗 · 计算机专业在读
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease }}
          className="mx-auto mt-3 max-w-[900px] text-[clamp(48px,9vw,104px)] font-semibold leading-[1.02] tracking-[-.03em] [word-spacing:.08em]"
        >
          Build. Learn. <span className="text-gradient">Share.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease }}
          className="mx-auto mt-6 max-w-[620px] text-[19px] sm:text-[24px] leading-[1.4] text-muted tracking-[-.01em]"
        >
          在 AI、Web 开发与数据库之间折腾。
          <br className="hidden sm:block" />
          这里是我构建、记录、分享的地方。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease }}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
        >
          <Link href="/projects/" className="btn-primary">查看项目</Link>
          <Link href="/blog/" className="link-more text-[17px]">读读博客</Link>
        </motion.div>
      </header>

      {/* ── ABOUT ── */}
      <section id="about" className="scroll-mt-12 bg-section px-5 py-[clamp(80px,12vw,140px)]">
        <div className="mx-auto grid max-w-[980px] gap-12 md:grid-cols-[1.25fr_1fr] md:items-center">
          <Reveal>
            <p className="text-[17px] font-semibold text-muted mb-3">关于我</p>
            <h2 className="text-[34px] sm:text-[48px] font-semibold leading-[1.1] tracking-[-.025em]">
              在代码与好奇心之间
              <br />
              反复横跳。
            </h2>
            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-muted">
              我是靖淯茗，一名计算机专业的学生。喜欢把抽象的想法拆成可以运行的东西——训练一个模型、搭一个小工具、或是从零实现一个功能完整的应用。
            </p>
            <p className="mt-4 text-[17px] sm:text-[19px] leading-[1.6] text-muted">
              <span className="text-foreground font-medium">Build · Learn · Share</span>{" "}
              不是口号，而是循环：做一个东西、搞懂它为什么这样、再把过程写下来分享出去。Jing&apos;s Lab 就是这个循环的存档。
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="tile tile-shadow bg-tile-alt px-6 py-2">
              {PROFILE.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex items-center justify-between gap-6 py-4 text-[17px] ${i > 0 ? "border-t border-line/70" : ""}`}
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className={k === "状态" ? "text-[#1a9e4b] dark:text-[#30d158]" : "text-foreground"}>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="scroll-mt-12 px-5 py-[clamp(80px,12vw,140px)]">
        <div className="mx-auto max-w-[1024px]">
          <SectionHead title="我会的东西。" sub="三个方向，一条主线：把想法变成产品。" />
          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((sg, i) => (
              <Reveal key={sg.title} delay={i * 0.08}>
                <div className="tile bg-tile h-full p-8 sm:p-9">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={sg.color}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {sg.icon}
                  </svg>
                  <h3 className="mt-6 text-[24px] font-semibold tracking-[-.02em]">{sg.title}</h3>
                  <p className="mt-2 text-[17px] leading-[1.5] text-muted">{sg.desc}</p>
                  <p className="mt-6 text-[14px] leading-[1.6] text-faint">{sg.tags.join(" · ")}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="bg-section px-5 py-[clamp(80px,12vw,140px)]">
        <div className="mx-auto max-w-[1024px]">
          <SectionHead title="精选项目。" sub="每一个都从零开始，部署在自己的服务器上。" more={["/projects/", "全部项目"]} />
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((p, i) => {
              const external = p.preview?.startsWith("http");
              return (
                <Reveal key={p.name} delay={i * 0.08} className="h-full">
                  <a
                    href={p.preview || undefined}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group tile tile-hover tile-shadow bg-tile-alt flex h-full flex-col"
                  >
                    <div className="px-7 pt-8 pb-7 text-center">
                      <p className="text-[12px] font-semibold tracking-[.02em] text-[#bf4800] dark:text-[#ff9f0a]">
                        {PROJECT_CATEGORY[p.name] ?? "Web"}
                      </p>
                      <h3 className="mt-1.5 text-[24px] font-semibold leading-[1.2] tracking-[-.02em]">{p.name}</h3>
                      <p className="mt-2.5 text-[15px] leading-[1.5] text-muted line-clamp-3">{p.desc}</p>
                      {p.preview && <span className="link-more mt-4 text-[15px]">访问</span>}
                    </div>
                    <div className="relative mx-6 mt-auto h-[200px] shrink-0 overflow-hidden rounded-t-[16px]">
                      {PROJECT_COVER[p.name] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={PROJECT_COVER[p.name]}
                          alt={p.name}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProjectPlaceholder name={p.name} />
                      )}
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog" className="px-5 py-[clamp(80px,12vw,140px)]">
        <div className="mx-auto max-w-[1024px]">
          <SectionHead title="最新文章。" sub="写下来，才算真的懂。" more={["/blog/", "全部文章"]} />
          <div className="grid gap-5 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08} className="h-full">
                <Link href={`/blog/${post.slug}/`} className="group tile tile-hover bg-tile flex h-full flex-col">
                  {POST_COVERS[post.slug] && (
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={POST_COVERS[post.slug]}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[12px] font-semibold text-muted">{post.category}</p>
                    <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.25] tracking-[-.015em]">{post.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-muted line-clamp-2">{post.summary}</p>
                    <p className="mt-auto pt-5 text-[13px] text-faint">
                      {formatDate(post.date)} · {post.readingMinutes} 分钟阅读
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PATH ── */}
      <section id="path" className="bg-section px-5 py-[clamp(80px,12vw,140px)]">
        <div className="mx-auto max-w-[1024px]">
          <SectionHead title="一路走来。" />
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => {
              const now = t.year === currentYear;
              const future = t.year > currentYear;
              return (
                <Reveal key={t.year} delay={i * 0.08}>
                  <div className={future ? "opacity-60" : undefined}>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-[48px] sm:text-[56px] font-semibold leading-none tracking-[-.04em] ${now ? "text-gradient" : ""}`}
                      >
                        {t.year}
                      </span>
                      {now && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-white">现在</span>}
                    </div>
                    <div className="mt-4 h-px bg-line" />
                    <h3 className="mt-4 text-[19px] font-semibold tracking-[-.01em]">{t.title}</h3>
                    <ul className="mt-2 space-y-1">
                      {t.items.map((item) => (
                        <li key={item} className="text-[15px] leading-[1.5] text-muted">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="scroll-mt-12 px-5 py-[clamp(96px,14vw,160px)] text-center">
        <Reveal className="mx-auto max-w-[760px]">
          <h2 className="text-[40px] sm:text-[64px] font-semibold leading-[1.05] tracking-[-.035em]">
            一起做点
            <br />
            有意思的东西？
          </h2>
          <p className="mx-auto mt-5 max-w-[480px] text-[19px] sm:text-[21px] leading-[1.45] text-muted">
            无论是合作项目、聊聊技术，还是实习机会，欢迎随时找我。
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <a href={EMAIL?.href} className="btn-primary">发邮件给我</a>
            <a href="/wechat-qr.jpg" target="_blank" rel="noreferrer" className="link-more text-[17px]">微信</a>
            <a href="https://github.com/a18512286667-source" target="_blank" rel="noreferrer" className="link-more text-[17px]">GitHub</a>
          </div>
          {EMAIL && <p className="mt-6 text-[14px] text-faint">{EMAIL.value}</p>}
        </Reveal>
      </section>
    </>
  );
}
