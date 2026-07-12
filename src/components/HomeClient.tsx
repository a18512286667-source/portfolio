"use client";

import { useEffect, useState, Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROJECTS, TIMELINE } from "@/lib/site";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

const ACCENT = "#38e8b0";

const SKILL_GROUPS = [
  {
    id: "01",
    icon: "AI",
    title: "机器学习 / AI",
    desc: "从模型训练到把 LLM 接进真实应用。",
    tags: ["Python", "DeepSeek API", "Prompt工程", "RAG"],
  },
  {
    id: "02",
    icon: "</>",
    title: "Web 开发",
    desc: "前后端通吃，把想法做成能用的产品。",
    tags: ["JavaScript", "React", "Node.js", "微信小程序"],
  },
  {
    id: "03",
    icon: "DB",
    title: "数据库 / 系统",
    desc: "关心数据怎么存、怎么查、怎么不丢。",
    tags: ["MySQL", "Linux", "Docker", "系统设计"],
  },
];

const PROJECT_CATEGORY: Record<string, string> = {
  "AI 聊天回忆馆": "AI",
  "FitPiece 拼图游戏": "WEB",
  "诗云 · 中华诗词星图": "VIZ",
};

const PROJECT_COVER: Record<string, string> = {
  "诗云 · 中华诗词星图": "/projects/shiyun.png",
  "FitPiece 拼图游戏": "/projects/fitpiece.png",
  "本站 Jing's Lab": "/projects/jingslab.png",
};

const SKILL_BARS: [string, number][] = [
  ["AI", 85],
  ["Web", 92],
  ["DB", 72],
];

interface Props {
  posts: PostMeta[];
}

export default function HomeClient({ posts }: Props) {
  const [barsVisible, setBarsVisible] = useState(false);

  // Skill bars animate on load
  useEffect(() => {
    const t = setTimeout(() => setBarsVisible(true), 700);
    return () => clearTimeout(t);
  }, []);

  function onMagnetic(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
  }
  function offMagnetic(e: React.MouseEvent<HTMLElement>) {
    e.currentTarget.style.transform = "translate(0,0)";
  }

  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* ── HERO ── */}
        <header id="top" style={{ position: "relative", zIndex: 2, minHeight: "100vh", display: "flex", alignItems: "center", padding: "128px clamp(20px,5vw,52px) 80px" }}>
          <div className="jl-hero-grid" style={{ width: "100%", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: "clamp(32px,5vw,72px)", alignItems: "center" }}>

            {/* Left */}
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "'JetBrains Mono',monospace", fontSize: 12, letterSpacing: ".14em", color: ACCENT, marginBottom: 30, padding: "7px 13px", border: `1px solid color-mix(in srgb, ${ACCENT} 30%, transparent)`, borderRadius: 100, background: `color-mix(in srgb, ${ACCENT} 7%, transparent)` }}
              >
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: ACCENT, animation: "jl-pulse 1.8s infinite" }} />
                PERSONAL LAB · No.001 · 在线
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.06 }}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: "#6b7280", letterSpacing: ".32em", marginBottom: 14 }}
              >
                靖淯茗 / JÌNG YÙ MÍNG
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
                style={{ margin: "0 0 8px", fontWeight: 700, lineHeight: .96, letterSpacing: "-.03em", fontSize: "clamp(52px,8vw,108px)" }}
              >
                <span style={{ display: "block" }}>Build<span style={{ color: ACCENT }}>.</span></span>
                <span style={{ display: "block" }}>Learn<span style={{ color: ACCENT }}>.</span></span>
                <span style={{ display: "block" }}>
                  Share
                  <span style={{ display: "inline-block", width: ".5ch", height: ".82em", verticalAlign: "-.06em", marginLeft: ".12em", background: ACCENT, animation: "jl-blink 1.05s step-end infinite" }} />
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                style={{ maxWidth: 430, margin: "26px 0 0", color: "#9aa0ac", fontSize: 17, lineHeight: 1.7 }}
              >
                计算机专业在读 · 在 <span style={{ color: "#e8e9ec" }}>AI</span> / <span style={{ color: "#e8e9ec" }}>Web 开发</span> / <span style={{ color: "#e8e9ec" }}>数据库</span> 之间折腾。这里是我构建、记录、分享的地方。
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }}
                style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 38 }}
              >
                <Link href="/projects/" onMouseMove={onMagnetic} onMouseLeave={offMagnetic}
                  style={{ display: "inline-flex", alignItems: "center", gap: 10, background: ACCENT, color: "#06120d", fontWeight: 700, fontSize: 15, padding: "15px 26px", borderRadius: 11, textDecoration: "none", transition: "box-shadow .3s, transform .15s", boxShadow: `0 10px 34px color-mix(in srgb, ${ACCENT} 26%, transparent)` }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 14px 44px color-mix(in srgb, ${ACCENT} 44%, transparent)`)}
                >
                  查看项目 <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>→</span>
                </Link>
                <Link href="/blog/" onMouseMove={onMagnetic}
                  style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.03)", color: "#e8e9ec", fontWeight: 500, fontSize: 15, padding: "15px 24px", borderRadius: 11, textDecoration: "none", border: "1px solid rgba(255,255,255,.14)", transition: "border-color .25s, background .25s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `color-mix(in srgb, ${ACCENT} 50%, transparent)`; e.currentTarget.style.background = "rgba(255,255,255,.05)"; }}
                  onMouseLeave={e => { offMagnetic(e); e.currentTarget.style.borderColor = "rgba(255,255,255,.14)"; e.currentTarget.style.background = "rgba(255,255,255,.03)"; }}
                >
                  读读博客
                </Link>
              </motion.div>
            </div>

            {/* Right: Terminal card */}
            <motion.div className="jl-terminal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}
              style={{ position: "relative" }}
            >
              <div style={{ position: "absolute", inset: -1, borderRadius: 16, background: `linear-gradient(140deg, color-mix(in srgb, ${ACCENT} 38%, transparent), transparent 50%)`, opacity: .6 }} />
              <div style={{ position: "relative", background: "#0d0f14", border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, padding: 18, boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, paddingBottom: 14, marginBottom: 16, borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
                  <span style={{ marginLeft: "auto", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#5b616d" }}>~ /jing/lab — zsh</span>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: 2, color: "#c7ccd6" }}>
                  <div><span style={{ color: ACCENT }}>$</span> whoami</div>
                  <div style={{ color: "#8a90a0", marginBottom: 6 }}>&gt; 靖淯茗 · CS undergrad · builder</div>
                  <div><span style={{ color: ACCENT }}>$</span> stack --list</div>
                  <div style={{ display: "grid", gridTemplateColumns: "46px 1fr", gap: "4px 10px", alignItems: "center", margin: "4px 0 8px", color: "#8a90a0" }}>
                    {SKILL_BARS.map(([label, pct]) => (
                      <Fragment key={label}>
                        <span>{label}</span>
                        <span style={{ height: 7, background: "rgba(255,255,255,.06)", borderRadius: 4, overflow: "hidden" }}>
                          <span style={{ display: "block", width: barsVisible ? `${pct}%` : "0%", height: "100%", background: ACCENT, borderRadius: 4, transition: "width 1.1s cubic-bezier(.16,1,.3,1)" }} />
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  <div><span style={{ color: ACCENT }}>$</span> status</div>
                  <div style={{ color: "#8a90a0" }}>
                    &gt; ● Building <span style={{ color: "#e8e9ec" }}>Jing&apos;s Lab</span>
                    <span style={{ display: "inline-block", width: 8, height: 15, verticalAlign: -2, marginLeft: 3, background: ACCENT, animation: "jl-blink 1.05s step-end infinite" }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: ".3em", color: "#5b616d" }}>SCROLL</span>
            <span style={{ width: 20, height: 32, border: "1px solid rgba(255,255,255,.16)", borderRadius: 12, display: "flex", justifyContent: "center", paddingTop: 7 }}>
              <span style={{ width: 3, height: 7, borderRadius: 2, background: ACCENT, animation: "jl-scrolldot 1.8s infinite" }} />
            </span>
          </div>
        </header>

        {/* ── ABOUT ── */}
        <section id="about" style={{ position: "relative", zIndex: 2, padding: "clamp(80px,12vh,130px) clamp(20px,5vw,52px)", borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT, marginBottom: 36 }}
            >01 / 关于</motion.div>
            <div className="jl-about-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "clamp(36px,6vw,90px)", alignItems: "start" }}>
              <div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
                  style={{ margin: "0 0 26px", fontWeight: 600, fontSize: "clamp(30px,4.2vw,52px)", lineHeight: 1.12, letterSpacing: "-.02em" }}
                >
                  在代码与好奇心<br />之间反复横跳。
                </motion.h2>
                <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.08 }}
                  style={{ margin: "0 0 18px", color: "#9aa0ac", fontSize: 17, lineHeight: 1.8, maxWidth: 560 }}
                >
                  我是靖淯茗，一名计算机专业的学生。喜欢把抽象的想法拆成可以运行的东西——训练一个模型、搭一个小工具、或是从零实现一个功能完整的应用。
                </motion.p>
                <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.14 }}
                  style={{ margin: 0, color: "#9aa0ac", fontSize: 17, lineHeight: 1.8, maxWidth: 560 }}
                >
                  <span style={{ color: "#e8e9ec" }}>Build · Learn · Share</span> 不是口号，而是循环：做一个东西、搞懂它为什么这样、再把过程写下来分享出去。Jing&apos;s Lab 就是这个循环的存档。
                </motion.p>
              </div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.12 }}
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 18px", fontFamily: "'JetBrains Mono',monospace", fontSize: 13.5, padding: 22, border: "1px solid rgba(255,255,255,.08)", borderRadius: 14, background: "rgba(255,255,255,.015)" }}>
                  <span style={{ color: "#5b616d", gridColumn: "1/-1", marginBottom: 4, fontSize: 12, letterSpacing: ".18em" }}>PROFILE</span>
                  {([
                    ["专业", "计算机科学"],
                    ["方向", "AI · Web · 数据库"],
                    ["在做", "Jing's Lab"],
                    ["坐标", "China"],
                    ["状态", "开放合作 / 找实习"],
                  ] as [string, string][]).map(([k, v]) => (
                    <Fragment key={k}>
                      <span style={{ color: "#6b7280" }}>{k}</span>
                      <span style={{ color: k === "在做" ? ACCENT : "#cdd2dc" }}>{v}</span>
                    </Fragment>
                  ))}
                </div>
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,.08)", aspectRatio: "1" }}>
                  <Image src="/avatar.jpg" alt="靖淯茗" fill style={{ objectFit: "cover" }} unoptimized />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" style={{ position: "relative", zIndex: 2, padding: "clamp(80px,12vh,130px) clamp(20px,5vw,52px)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 46 }}
            >
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT }}>02 / 技能</span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#5b616d" }}>// instruments</span>
            </motion.div>
            <div className="jl-skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
              {SKILL_GROUPS.map((sg, i) => (
                <motion.div key={sg.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: i * 0.08 }}
                  style={{ padding: 26, border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, background: "linear-gradient(180deg, rgba(255,255,255,.02), transparent)", transition: "border-color .3s, transform .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `color-mix(in srgb, ${ACCENT} 45%, transparent)`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.08)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#5b616d" }}>[{sg.id}]</span>
                    <span style={{ width: 28, height: 28, border: `1px solid color-mix(in srgb, ${ACCENT} 40%, transparent)`, borderRadius: 8, display: "grid", placeItems: "center", color: ACCENT, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>{sg.icon}</span>
                  </div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 21, fontWeight: 600 }}>{sg.title}</h3>
                  <p style={{ margin: "0 0 18px", color: "#8a90a0", fontSize: 14, lineHeight: 1.6 }}>{sg.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                    {sg.tags.map(t => (
                      <span key={t} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: "#9aa0ac", padding: "5px 10px", border: "1px solid rgba(255,255,255,.08)", borderRadius: 6 }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" style={{ position: "relative", zIndex: 2, padding: "clamp(80px,12vh,130px) clamp(20px,5vw,52px)", borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 46 }}
            >
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT }}>03 / 精选项目</span>
              <Link href="/projects/" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#9aa0ac", textDecoration: "none", transition: "color .2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
                onMouseLeave={e => (e.currentTarget.style.color = "#9aa0ac")}
              >全部项目 →</Link>
            </motion.div>
            <div className="jl-work-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
              {featured.map((p, i) => (
                <motion.a key={p.name}
                  href={p.preview || undefined}
                  target={p.preview?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: i * 0.08 }}
                  style={{ textDecoration: "none", color: "inherit", border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, overflow: "hidden", background: "#0d0f14", transition: "border-color .3s, transform .3s", display: "block" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `color-mix(in srgb, ${ACCENT} 50%, transparent)`; e.currentTarget.style.transform = "translateY(-6px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.08)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden", backgroundImage: PROJECT_COVER[p.name] ? undefined : `repeating-linear-gradient(135deg, color-mix(in srgb, ${ACCENT} 7%, transparent) 0 11px, transparent 11px 22px)`, display: "grid", placeItems: "center", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    {PROJECT_COVER[p.name] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={PROJECT_COVER[p.name]} alt={p.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                    ) : (
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#5b616d" }}>[ 项目截图 ]</span>
                    )}
                    <span style={{ position: "absolute", top: 12, left: 12, zIndex: 1, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: ACCENT, padding: "3px 8px", border: `1px solid color-mix(in srgb, ${ACCENT} 35%, transparent)`, borderRadius: 5, background: "rgba(13,15,20,.7)" }}>
                      {PROJECT_CATEGORY[p.name] ?? "WEB"}
                    </span>
                  </div>
                  <div style={{ padding: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.3 }}>{p.name}</h3>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#5b616d", flexShrink: 0 }}>&apos;26</span>
                    </div>
                    <p style={{ margin: "0 0 16px", color: "#8a90a0", fontSize: 14, lineHeight: 1.6 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                      {p.tech.slice(0, 3).map(t => (
                        <span key={t} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#9aa0ac", padding: "3px 8px", border: "1px solid rgba(255,255,255,.08)", borderRadius: 5 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* ── BLOG ── */}
        <section id="blog" style={{ position: "relative", zIndex: 2, padding: "clamp(80px,12vh,130px) clamp(20px,5vw,52px)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 38 }}
            >
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT }}>04 / 最新博客</span>
              <Link href="/blog/" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#9aa0ac", textDecoration: "none", transition: "color .2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
                onMouseLeave={e => (e.currentTarget.style.color = "#9aa0ac")}
              >全部文章 →</Link>
            </motion.div>
            <div className="jl-blog-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
              {posts.map((post, i) => (
                <motion.div key={post.slug}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: i * 0.08 }}
                >
                  <Link href={`/blog/${post.slug}/`} className="jl-blog-item"
                    style={{
                      textDecoration: "none", color: "inherit",
                      padding: "26px 22px",
                      borderBottom: "1px solid rgba(255,255,255,.08)",
                      borderRight: i < posts.length - 1 ? "1px solid rgba(255,255,255,.08)" : undefined,
                      transition: "background .25s",
                      display: "flex", flexDirection: "column", minHeight: 230,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,.025)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: ACCENT, letterSpacing: ".1em", marginBottom: "auto" }}>{post.category}</span>
                    <h3 style={{ margin: "18px 0 10px", fontSize: 19, fontWeight: 600, lineHeight: 1.3, letterSpacing: "-.01em" }}>{post.title}</h3>
                    <p style={{ margin: "0 0 16px", color: "#8a90a0", fontSize: 14, lineHeight: 1.6 }}>{post.summary}</p>
                    <div style={{ display: "flex", gap: 14, fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: "#5b616d" }}>
                      <span>{formatDate(post.date)}</span>
                      <span>· {post.readingMinutes} 分钟阅读</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PATH ── */}
        <section id="path" style={{ position: "relative", zIndex: 2, padding: "clamp(80px,12vh,130px) clamp(20px,5vw,52px)", borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <div style={{ maxWidth: 920, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT, marginBottom: 46 }}
            >05 / 历程</motion.div>
            <div style={{ position: "relative", paddingLeft: 30 }}>
              <div style={{ position: "absolute", left: 5, top: 6, bottom: 6, width: 1, background: `linear-gradient(180deg, ${ACCENT}, color-mix(in srgb, ${ACCENT} 10%, transparent))` }} />
              {TIMELINE.map((t, i) => (
                <motion.div key={t.year}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: i * 0.08 }}
                  style={{ position: "relative", paddingBottom: i < TIMELINE.length - 1 ? 38 : 0 }}
                >
                  <span style={{
                    position: "absolute", left: -30, top: 5, width: 11, height: 11, borderRadius: "50%",
                    background: ACCENT,
                    boxShadow: i === TIMELINE.length - 1 ? `0 0 0 4px color-mix(in srgb, ${ACCENT} 18%, transparent), 0 0 14px ${ACCENT}` : `0 0 14px ${ACCENT}`,
                    animation: i === TIMELINE.length - 1 ? "jl-pulse 2s infinite" : undefined,
                  }} />
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: ACCENT, marginBottom: 7 }}>
                    {t.year}{i === TIMELINE.length - 1 ? " · NOW" : ""}
                  </div>
                  <h3 style={{ margin: "0 0 5px", fontSize: 19, fontWeight: 600 }}>{t.title}</h3>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {t.items.map(item => (
                      <li key={item} style={{ margin: "2px 0", color: "#8a90a0", fontSize: 14.5, lineHeight: 1.6 }}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" style={{ position: "relative", zIndex: 2, padding: "clamp(90px,14vh,150px) clamp(20px,5vw,52px)", borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}
              style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: ".22em", color: ACCENT, marginBottom: 28 }}
            >06 / 联系</motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.06 }}
              style={{ margin: "0 0 22px", fontWeight: 700, fontSize: "clamp(38px,6vw,82px)", lineHeight: 1.02, letterSpacing: "-.03em" }}
            >
              一起做点<br />有意思的东西?
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.12 }}
              style={{ margin: "0 auto 40px", color: "#9aa0ac", fontSize: 17, lineHeight: 1.7, maxWidth: 480 }}
            >
              无论是合作项目、聊聊技术，还是实习机会——欢迎随时找我。
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.18 }}
              style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", marginBottom: 40 }}
            >
              <a href="mailto:18512286667@163.com" onMouseMove={onMagnetic} onMouseLeave={offMagnetic}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, background: ACCENT, color: "#06120d", fontWeight: 700, fontSize: 15, padding: "16px 30px", borderRadius: 12, textDecoration: "none", boxShadow: `0 12px 40px color-mix(in srgb, ${ACCENT} 30%, transparent)`, transition: "box-shadow .3s, transform .15s" }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 16px 50px color-mix(in srgb, ${ACCENT} 48%, transparent)`)}
              >
                <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>✦</span> 发邮件给我
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.24 }}
              style={{ display: "flex", flexWrap: "wrap", gap: 26, justifyContent: "center", fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}
            >
              {([
                ["https://github.com/a18512286667-source", "GitHub ↗", true],
                ["/wechat-qr.jpg", "微信 ↗", true],
                ["mailto:18512286667@163.com", "18512286667@163.com", false],
              ] as [string, string, boolean][]).map(([href, label, external]) => (
                <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}
                  style={{ color: "#9aa0ac", textDecoration: "none", transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
                  onMouseLeave={e => (e.currentTarget.style.color = "#9aa0ac")}
                >{label}</a>
              ))}
            </motion.div>
          </div>
        </section>
    </>
  );
}
