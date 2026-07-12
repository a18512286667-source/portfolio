import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
};

const SERVICES = [
  {
    id: "SRV-001",
    name: "诗云 · 中华诗词星图",
    desc: "34 万首古诗做成 3D 星云，每个粒子是一首诗，按朝代/作者/主题聚类，深空与宣纸双主题。",
    href: "https://shiyun.fitpiece.top/",
    tech: ["Three.js", "Vite", "WebGL"],
  },
  {
    id: "SRV-002",
    name: "FitPiece 拼图",
    desc: "上传任意图片生成拼图关卡的 Web 小游戏，自带账号系统与公共图库。",
    href: "https://game.fitpiece.top/",
    tech: ["Node.js", "Canvas"],
  },
  {
    id: "SRV-003",
    name: "图床",
    desc: "EasyImage 自托管图床，博客配图都从这里来。",
    href: "https://img.fitpiece.top/",
    tech: ["Docker", "Nginx"],
  },
  {
    id: "SRV-004",
    name: "Twikoo 评论",
    desc: "本站博客的评论后端，数据全在自己服务器上。",
    href: "",
    tech: ["Docker", "自托管"],
  },
  {
    id: "SRV-005",
    name: "博客管理后台",
    desc: "自建轻量后台，浏览器里写 Markdown 一键发布，手机也能用。",
    href: "https://fitpiece.top/admin/",
    tech: ["Node.js", "Docker"],
  },
];

const NOW = [
  "维护 fitpiece.top 的 HTTPS、子域名和自托管服务",
  "给诗云加更多名篇注释和赏析",
  "研究 AI Agent 工作流",
  "保持每周一篇博客",
];

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex-1 min-w-[120px] py-[22px] px-0 sm:px-8 first:pl-0 border-r border-line last:border-r-0 flex flex-col gap-1">
      <div className="font-mono text-[10px] tracking-[.14em]" style={{ color: color ?? "var(--faint)" }}>
        {label}
      </div>
      <div className="text-[32px] font-bold tracking-[-.03em]" style={color ? { color } : undefined}>
        {value}
      </div>
    </div>
  );
}

export default function LabPage() {
  return (
    <>
      {/* Terminal header */}
      <header className="mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] pt-[clamp(110px,15vh,150px)] pb-10">
        <div className="inline-block rounded-[14px] border border-line bg-surface overflow-hidden mb-9 max-w-full">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="font-mono text-[11px] text-faint ml-2">~ /jing/lab — zsh</span>
          </div>
          <div className="px-4 py-3.5 font-mono text-[13px] leading-[1.9] whitespace-nowrap overflow-x-auto">
            <div className="text-faint">$ ls ~/lab --status</div>
            <div>
              <span className="text-accent">{SERVICES.length} services</span>
              <span className="text-muted"> · all </span>
              <span className="text-[#28c840]">● running</span>
            </div>
          </div>
        </div>
        <h1 className="text-[clamp(42px,6.5vw,88px)] font-bold tracking-[-.035em] leading-[.96]">
          跑在我服务器<br />上的东西
        </h1>
        <p className="text-muted text-[17px] mt-6 max-w-[520px] leading-relaxed font-mono">
          fitpiece.top · Ubuntu 22.04 · Docker
        </p>
      </header>

      {/* Stats bar */}
      <div className="relative z-[2] border-y border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] flex flex-wrap">
          <Stat label="SERVICES" value={String(SERVICES.length)} />
          <Stat label="● LIVE" value={String(SERVICES.length)} color="#28c840" />
          <Stat label="◐ 在做" value={String(NOW.length)} color="#febc2e" />
        </div>
      </div>

      <div className="relative z-[2] mx-auto max-w-[1200px] px-5 sm:px-[clamp(20px,5vw,52px)] py-14">
        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[18px] mb-16">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="group rounded-[14px] border bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: "rgba(40,200,64,.25)" }}
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-line">
                <span className="font-mono text-[10px] tracking-[.14em] text-[#28c840] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] [animation:jl-pulse_2s_infinite]" />
                  LIVE
                </span>
                <span className="font-mono text-[11px] text-faint">{s.id}</span>
              </div>
              <div className="px-5 py-[22px]">
                <h3 className="text-[19px] font-semibold mb-2.5 leading-snug">{s.name}</h3>
                <p className="text-muted text-sm leading-relaxed mb-[18px]">{s.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {s.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-muted px-2 py-[3px] border border-line rounded-[5px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {s.href && (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] text-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2"
                    >
                      访问 ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Currently working on */}
        <div className="rounded-[14px] border border-line bg-surface p-7">
          <p className="font-mono text-xs text-faint mb-1">$ cat TODO.md</p>
          <h2 className="text-xl font-bold mb-6">最近在折腾</h2>
          <ul className="space-y-3">
            {NOW.map((item, i) => (
              <li key={item} className="flex gap-4 text-muted">
                <span className="font-mono text-xs text-accent/60 mt-0.5 shrink-0 w-5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
