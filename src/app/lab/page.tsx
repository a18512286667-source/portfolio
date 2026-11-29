import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
};

const SERVICES = [
  {
    name: "诗云 · 中华诗词星图",
    desc: "34 万首古诗做成 3D 星云，每个粒子是一首诗，按朝代/作者/主题聚类，深空与宣纸双主题。",
    href: "https://shiyun.fitpiece.top/",
    tech: ["Three.js", "Vite", "WebGL"],
  },
  {
    name: "FitPiece 拼图",
    desc: "上传任意图片生成拼图关卡的 Web 小游戏，自带账号系统与公共图库。",
    href: "https://game.fitpiece.top/",
    tech: ["Node.js", "Canvas"],
  },
  {
    name: "图床",
    desc: "EasyImage 自托管图床，博客配图都从这里来。",
    href: "https://img.fitpiece.top/",
    tech: ["Docker", "Nginx"],
  },
  {
    name: "Twikoo 评论",
    desc: "本站博客的评论后端，数据全在自己服务器上。",
    href: "",
    tech: ["Docker", "自托管"],
  },
  {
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

const STATS: [string, string][] = [
  [String(SERVICES.length), "项自托管服务"],
  ["1", "台云服务器"],
  [String(NOW.length), "件事正在折腾"],
];

export default function LabPage() {
  return (
    <>
      <header className="px-5 pt-[clamp(64px,10vw,112px)] pb-14 text-center">
        <p className="text-[19px] sm:text-[21px] font-semibold text-muted">实验室</p>
        <h1 className="mx-auto mt-2 max-w-[820px] text-[clamp(40px,7vw,80px)] font-semibold leading-[1.05] tracking-[-.035em]">
          跑在我服务器上
          <br />
          的东西。
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[19px] sm:text-[21px] leading-[1.45] text-muted">
          fitpiece.top · Ubuntu 22.04 · Docker
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-tile px-4 py-2 text-[14px] text-muted">
          <span className="h-2 w-2 rounded-full bg-[#30d158]" aria-hidden="true" />
          全部服务运行中
        </p>
      </header>

      {/* 数字 */}
      <section className="bg-section px-5 py-16">
        <dl className="mx-auto grid max-w-[880px] gap-10 text-center sm:grid-cols-3">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block text-[64px] font-semibold leading-none tracking-[-.04em] text-gradient">{value}</span>
                <span className="mt-2 block text-[17px] text-muted">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto max-w-[1024px] px-5 py-[clamp(64px,9vw,112px)]">
        <h2 className="mb-10 text-center text-[32px] sm:text-[40px] font-semibold tracking-[-.025em]">服务</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const body = (
              <>
                <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1a9e4b] dark:text-[#30d158]">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  运行中
                </p>
                <h3 className="mt-3 text-[21px] font-semibold leading-[1.25] tracking-[-.015em]">{s.name}</h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-muted">{s.desc}</p>
                <p className="mt-auto pt-5 text-[13px] text-faint">{s.tech.join(" · ")}</p>
                {s.href && <span className="link-more mt-3 text-[15px]">访问</span>}
              </>
            );
            return s.href ? (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group tile tile-hover bg-tile flex flex-col p-7"
              >
                {body}
              </a>
            ) : (
              <div key={s.name} className="tile bg-tile flex flex-col p-7">
                {body}
              </div>
            );
          })}
        </div>

        {/* 最近在折腾 */}
        <div className="mt-16">
          <h2 className="mb-6 text-center text-[32px] sm:text-[40px] font-semibold tracking-[-.025em]">最近在折腾</h2>
          <ul className="tile bg-tile mx-auto max-w-[680px] px-6 py-2">
            {NOW.map((item, i) => (
              <li
                key={item}
                className={`flex items-center gap-4 py-4 text-[17px] ${i > 0 ? "border-t border-line/70" : ""}`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
