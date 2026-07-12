import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "项目",
  description: "项目作品集",
};

const HATCH =
  "repeating-linear-gradient(135deg, rgba(56,232,176,.07) 0 11px, transparent 11px 22px)";

const CATEGORY: Record<string, string> = {
  "AI 聊天回忆馆": "AI",
  "FitPiece 拼图游戏": "WEB",
  "诗云 · 中华诗词星图": "VIZ",
  "本站 Jing's Lab": "WEB",
  "学生管理系统": "DB",
};

const COVER: Record<string, string> = {
  "诗云 · 中华诗词星图": "/projects/shiyun.png",
  "本站 Jing's Lab": "/projects/jingslab.png",
  "FitPiece 拼图游戏": "/projects/fitpiece.png",
};

function ProjectCardShell({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) {
    return <div className={className}>{children}</div>;
  }

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

export default function ProjectsPage() {
  const featured = PROJECTS[0];
  const rest = PROJECTS.slice(1);

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] pt-[clamp(110px,15vh,150px)] pb-2">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <p className="font-mono text-[13px] tracking-[.22em] text-accent mb-5">// 项目</p>
            <h1 className="text-[clamp(42px,6.5vw,88px)] font-bold tracking-[-.035em] leading-[.96]">
              把想法<br />做成东西
            </h1>
            <p className="text-muted text-[17px] mt-6 max-w-[480px] leading-relaxed">
              从一个念头到能跑起来的产品。每个项目都是一次从 0 到 1 的完整折腾。
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-[11px] text-faint mb-1.5">TOTAL</div>
            <div className="text-[clamp(48px,6vw,80px)] font-bold tracking-[-.04em] leading-none">
              {PROJECTS.length}
            </div>
            <div className="font-mono text-[11px] text-faint mt-1">个项目</div>
          </div>
        </div>
      </header>

      <div className="relative z-[2] mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] pb-20">
        {/* Featured */}
        <ProjectCardShell
          href={featured.preview}
          className="group grid md:grid-cols-2 gap-[clamp(24px,4vw,52px)] items-center border-b border-line py-12"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-[18px]">
              <span className="font-mono text-[10px] text-accent px-2.5 py-1 rounded-md border border-accent/35 tracking-[.1em]">
                {CATEGORY[featured.name] ?? "WEB"}
              </span>
              <span className="font-mono text-[10px] text-faint tracking-[.08em]">FEATURED</span>
              <span className="font-mono text-[10px] text-faint">&apos;26</span>
            </div>
            <h2 className="text-[clamp(28px,3.8vw,50px)] font-bold tracking-[-.025em] leading-[1.06] mb-3.5 group-hover:text-accent transition-colors">
              {featured.name}
            </h2>
            <p className="text-muted text-base leading-[1.7] max-w-[420px] mb-5">{featured.desc}</p>
            <div className="flex flex-wrap gap-2 mb-[22px]">
              {featured.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11.5px] text-muted px-2.5 py-[5px] border border-line rounded-md"
                >
                  {t}
                </span>
              ))}
            </div>
            {featured.preview && (
              <span className="font-mono text-xs text-accent">查看项目 →</span>
            )}
          </div>
          <div
            className="aspect-[4/3] rounded-[14px] overflow-hidden border border-line grid place-items-center relative"
            style={COVER[featured.name] ? undefined : { backgroundImage: HATCH }}
          >
            {COVER[featured.name] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={COVER[featured.name]}
                alt={featured.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in srgb, #38e8b0 18%, transparent), transparent 55%)",
                  }}
                />
                <span className="font-mono text-[11px] text-faint relative">[ 项目截图 ]</span>
              </>
            )}
          </div>
        </ProjectCardShell>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[18px] pt-12">
          {rest.map((p) => (
            <ProjectCardShell
              key={p.name}
              href={p.preview}
              className="group rounded-[14px] border border-line bg-surface overflow-hidden block transition-all duration-300 hover:border-accent/50 hover:-translate-y-[5px]"
            >
              <div
                className="relative aspect-[16/9] grid place-items-center border-b border-line overflow-hidden"
                style={COVER[p.name] ? undefined : { backgroundImage: HATCH }}
              >
                {COVER[p.name] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={COVER[p.name]}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                )}
                <span className="absolute top-3 left-3 z-[1] font-mono text-[10px] text-accent px-2 py-[3px] border border-accent/35 rounded-[5px] bg-surface/70">
                  {CATEGORY[p.name] ?? "WEB"}
                </span>
                {!COVER[p.name] && (
                  <span className="font-mono text-[11px] text-faint">[ 项目截图 ]</span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-[19px] leading-snug">{p.name}</h3>
                  <span className="font-mono text-xs text-faint shrink-0">&apos;26</span>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-muted px-2 py-[3px] border border-line rounded-[5px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </ProjectCardShell>
          ))}

          {/* Open slot */}
          <div className="rounded-[14px] border border-dashed border-white/10 grid place-items-center min-h-[240px] transition-colors hover:border-accent/40">
            <div className="text-center">
              <div className="font-mono text-2xl text-white/10 mb-2.5">+</div>
              <div className="font-mono text-[11px] text-faint tracking-[.12em] leading-relaxed">
                NEXT PROJECT
                <br />
                IN THE LAB
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
