import Link from "next/link";
import Particles from "@/components/Particles";
import Reveal from "@/components/Reveal";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { SKILLS, PROJECTS, TIMELINE, CONTACTS } from "@/lib/site";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const projects = PROJECTS.filter((p) => p.featured);

  return (
    <div>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <Particles />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-5 pt-28 pb-32 text-center">
          <Reveal>
            <p className="text-sm tracking-[0.3em] text-muted uppercase mb-6">
              Computer Science Student
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
              靖淯茗
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-lg text-muted">
              AI Explorer · Developer
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-3 text-muted">
              热爱技术，持续创造，用代码解决现实问题。
            </p>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link
                href="/projects/"
                className="px-6 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                查看项目
              </Link>
              <Link
                href="/blog/"
                className="px-6 py-2.5 rounded-full border border-line text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                阅读博客
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 space-y-28">
        {/* ===== 关于我 ===== */}
        <Reveal>
          <section id="about">
            <h2 className="text-2xl font-bold mb-8">关于我</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              <p className="text-muted leading-loose">
                你好，我是靖淯茗，一名计算机专业学生。喜欢把想法快速做成能用的东西，相信
                <span className="text-foreground"> Build · Learn · Share </span>
                的循环是成长最快的路径。
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-line bg-surface p-4">
                  <p className="text-muted mb-2">主要关注</p>
                  <p className="leading-7">人工智能<br />数据库系统<br />操作系统<br />Web 开发</p>
                </div>
                <div className="rounded-xl border border-line bg-surface p-4">
                  <p className="text-muted mb-2">正在探索</p>
                  <p className="leading-7">AI Agent<br />微信小程序<br />自动化工具</p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ===== 技能 ===== */}
        <section id="skills">
          <Reveal>
            <h2 className="text-2xl font-bold mb-8">技能</h2>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((s, i) => {
              const levelColors: Record<typeof s.level, string> = {
                熟练:
                  "bg-primary/10 text-primary border-primary/30",
                掌握:
                  "bg-accent/10 text-accent border-accent/30",
                了解:
                  "bg-[var(--surface)] text-muted border-line",
              };
              return (
                <Reveal key={s.name} delay={i * 0.05}>
                  <div className="group relative rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-primary cursor-default">
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-sm">
                        {s.name}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border font-medium ${levelColors[s.level]}`}
                      >
                        {s.level}
                      </span>
                    </div>
                    {/* hover 浮出描述 */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                      {s.desc}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ===== 项目 ===== */}
        <section id="projects">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-2xl font-bold">精选项目</h2>
              <Link href="/projects/" className="text-sm text-muted hover:text-primary transition-colors">
                全部项目 →
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <div className="rounded-xl border border-line bg-surface p-6 h-full flex flex-col transition-colors hover:border-primary">
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed flex-1">
                    {p.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== 最新文章 ===== */}
        <section id="blog">
          <Reveal>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-2xl font-bold">最新文章</h2>
              <Link href="/blog/" className="text-sm text-muted hover:text-primary transition-colors">
                全部文章 →
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.07}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== 成长时间线 ===== */}
        <section id="timeline">
          <Reveal>
            <h2 className="text-2xl font-bold mb-10">成长时间线</h2>
          </Reveal>
          <div className="relative border-l border-line ml-3 space-y-12">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className="relative pl-8">
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" />
                  <p className="text-sm text-primary font-mono mb-1">{t.year}</p>
                  <h3 className="font-semibold mb-2">{t.title}</h3>
                  <ul className="text-sm text-muted space-y-1">
                    {t.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== 联系方式 ===== */}
        <section id="contact">
          <Reveal>
            <h2 className="text-2xl font-bold mb-8">联系我</h2>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CONTACTS.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-line bg-surface p-5 transition-colors hover:border-primary"
                  >
                    <p className="font-semibold mb-1">{c.name}</p>
                    <p className="text-xs text-muted break-all">{c.value}</p>
                  </a>
                ) : (
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <p className="font-semibold mb-1">{c.name}</p>
                    <p className="text-xs text-muted">{c.value}</p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
