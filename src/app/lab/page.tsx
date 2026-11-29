import type { Metadata } from "next";
import ServiceStatus from "@/components/ServiceStatus";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
  alternates: { canonical: "/lab/" },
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

export default function LabPage() {
  return (
    <div className="mx-auto max-w-[980px] px-5 pb-[clamp(80px,10vw,120px)]">
      <header className="pt-[clamp(56px,9vw,96px)] pb-10">
        <h1 className="text-[clamp(40px,6vw,64px)] font-semibold leading-[1.1] tracking-[-.03em]">实验室</h1>
        <p className="mt-4 max-w-[600px] text-[17px] sm:text-[19px] leading-[1.6] text-muted">
          我那台云服务器上跑着的东西。系统是 Ubuntu 22.04，服务都用 Docker 部署，域名是 fitpiece.top。
        </p>
        <p className="mt-3 text-[14px] text-muted">
          状态是打开本页时由你的浏览器实际访问一次得到的，只代表你当前的网络能不能打开。
        </p>
      </header>

      <ul className="border-t border-line">
        {SERVICES.map((s) => (
          <li key={s.name} className="grid gap-x-8 gap-y-2 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <div>
              <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-.015em]">{s.name}</h2>
              <p className="mt-1.5 text-[15px] sm:text-[17px] leading-[1.55] text-muted">{s.desc}</p>
              <p className="mt-2 text-[13px] text-faint">{s.tech.join(" · ")}</p>
            </div>
            {s.href ? (
              <div className="flex flex-col gap-1 sm:items-end">
                <a href={s.href} target="_blank" rel="noreferrer" className="link-more text-[15px] sm:text-[17px]">
                  {s.href.replace(/^https:\/\//, "").replace(/\/$/, "")}
                </a>
                <ServiceStatus href={s.href} />
              </div>
            ) : (
              <span className="text-[15px] text-muted">仅内部使用</span>
            )}
          </li>
        ))}
      </ul>

      <section className="mt-16">
        <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-[-.02em]">最近在做</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.6] marker:text-faint">
          {NOW.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
