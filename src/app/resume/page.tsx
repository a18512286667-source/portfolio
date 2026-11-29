import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SKILLS, PROJECTS, CONTACTS, RESUME, SERVERS, type SkillLevel } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "简历",
  description: `${SITE.author}的简历：${RESUME.objective}`,
  alternates: { canonical: "/resume/" },
};

const EMAIL = CONTACTS.find((c) => c.name === "Email");
const LEVELS: SkillLevel[] = ["熟练", "掌握", "了解"];
const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-line py-8 sm:grid-cols-[120px_1fr] print:grid-cols-[96px_1fr] print:py-3">
      <h2 className="text-[17px] font-semibold print:text-[12pt]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const { education: edu } = RESUME;
  const posts = getAllPosts().slice(0, 3);
  const projects = PROJECTS.filter((p) => p.name !== "本站 Jing's Lab");
  const site = PROJECTS.find((p) => p.name === "本站 Jing's Lab");
  // 只统计已经部署了服务的服务器（预留位不算）
  const liveServers = SERVERS.filter((s) => s.services.length > 0);
  const serviceNames = ["个人网站", ...liveServers.flatMap((s) => s.services.map((x) => x.name.split(" · ")[0]))];
  const serverCount = ["", "一", "两", "三", "四", "五"][liveServers.length] ?? String(liveServers.length);

  return (
    <div className="mx-auto max-w-[860px] px-5 pt-[clamp(48px,8vw,88px)] pb-[clamp(72px,10vw,112px)] print:max-w-none print:p-0">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[16px] bg-tile px-5 py-4 text-[15px] text-muted">
        <span>这是网页版简历，可以直接打印，或在打印窗口里选择“存储为 PDF”。</span>
        <PrintButton className="btn-primary !min-h-[38px] !px-4 !text-[15px]">打印 / 存为 PDF</PrintButton>
      </div>

      <header className="pb-8 print:pb-4">
        <h1 className="text-[clamp(36px,5vw,48px)] font-semibold tracking-[-.03em] print:text-[24pt]">{SITE.author}</h1>
        <p className="mt-2 text-[19px] text-muted print:text-[12pt]">求职意向：{RESUME.objective}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] print:text-[10pt]">
          {EMAIL && (
            <li>
              <a href={EMAIL.href} className="text-link hover:underline">{EMAIL.value}</a>
            </li>
          )}
          <li>
            <a href={RESUME.github} className="text-link hover:underline">{host(RESUME.github)}</a>
          </li>
          <li>
            <a href={SITE.url} className="text-link hover:underline">{host(SITE.url)}</a>
          </li>
        </ul>
      </header>

      <Section title="教育">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <p className="text-[17px] font-semibold">
            {[edu.school, edu.major, edu.degree].filter(Boolean).join(" · ")}
          </p>
          <p className="text-[15px] text-muted">{edu.period}</p>
        </div>
        {edu.courses.length > 0 && (
          <p className="mt-1.5 text-[15px] text-muted">相关课程：{edu.courses.join("、")}</p>
        )}
      </Section>

      <Section title="技能">
        <dl className="space-y-2.5 text-[15px]">
          {LEVELS.map((level) => {
            const items = SKILLS.filter((s) => s.level === level);
            if (!items.length) return null;
            return (
              <div key={level} className="grid grid-cols-[44px_1fr] gap-x-3">
                <dt className="text-muted">{level}</dt>
                <dd>
                  {items.map((s, i) => (
                    <span key={s.name}>
                      <span className="font-semibold">{s.name}</span>
                      <span className="text-muted">（{s.desc}）</span>
                      {i < items.length - 1 && "；"}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
      </Section>

      <Section title="项目">
        <ul className="space-y-6 print:space-y-2.5">
          {projects.map((p) => (
            <li key={p.name} className="print-break-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-[17px] font-semibold">{p.name}</h3>
                {p.preview && (
                  <a href={p.preview} className="text-[14px] text-link hover:underline">{host(p.preview)}</a>
                )}
              </div>
              <p className="mt-1 text-[15px] leading-[1.6]">{p.desc}</p>
              <p className="mt-1 text-[14px] text-muted">技术：{p.tech.join("、")}</p>
            </li>
          ))}
        </ul>
      </Section>

      {site && (
        <Section title="自托管">
          <p className="text-[15px] leading-[1.6]">
            独立维护{serverCount}台云服务器（Docker + Nginx + HTTPS），上面运行{serviceNames.join("、")}。
          </p>
          <p className="mt-1 text-[14px] text-muted">本站技术：{site.tech.join("、")}</p>
        </Section>
      )}

      <Section title="技术写作">
        <ul className="space-y-1.5 text-[15px]">
          {posts.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <Link href={`/blog/${p.slug}/`} className="hover:text-link hover:underline">{p.title}</Link>
              <span className="text-[14px] text-muted">{formatDate(p.date)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[14px] text-muted">更多文章见 {host(SITE.url)}/blog</p>
      </Section>
    </div>
  );
}
