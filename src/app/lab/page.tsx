import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
};

const SERVICES = [
  {
    name: "图床",
    desc: "EasyImage 自托管图床，博客配图都从这里来。",
    status: "运行中",
    href: "http://192.144.167.228:8080/",
    tech: ["Docker", "Nginx"],
  },
  {
    name: "FitPiece 拼图",
    desc: "上传任意图片生成拼图关卡的 Web 小游戏，自带账号系统与公共图库。",
    status: "运行中",
    href: "http://192.144.167.228/fitpiece/",
    tech: ["Node.js", "Canvas"],
  },
  {
    name: "Twikoo 评论",
    desc: "本站博客的评论后端，数据全在自己服务器上。",
    status: "运行中",
    href: "",
    tech: ["Docker", "自托管"],
  },
  {
    name: "下一个实验",
    desc: "也许是一个 AI Agent，也许是一个自动化脚本。",
    status: "构思中",
    href: "",
    tech: ["?"],
  },
];

const NOW = [
  "给这台 2核2G 的服务器塞进更多服务",
  "等 fitpiece.top 备案通过，全站切 HTTPS",
  "研究 AI Agent 工作流",
  "保持每周一篇博客",
];

const statusColor: Record<string, string> = {
  运行中: "text-accent border-accent/40",
  即将部署: "text-primary border-primary/40",
  构思中: "text-muted border-line",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16">
      <h1 className="text-3xl font-bold mb-2">实验室</h1>
      <p className="text-muted mb-10">
        跑在我那台云服务器上的东西，以及正在折腾的实验
      </p>

      <div className="grid sm:grid-cols-2 gap-5 mb-16">
        {SERVICES.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.06}>
            <div className="rounded-xl border border-line bg-surface p-6 h-full flex flex-col transition-colors hover:border-primary">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-lg">{s.name}</h2>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full border ${statusColor[s.status]}`}
                >
                  {s.status}
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed flex-1">{s.desc}</p>
              <div className="flex items-center justify-between mt-4">
                <div className="flex flex-wrap gap-2">
                  {s.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted"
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
                    className="text-sm text-primary hover:underline shrink-0"
                  >
                    访问 →
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <section className="rounded-xl border border-line bg-surface p-7">
          <h2 className="text-xl font-bold mb-5">最近在做</h2>
          <ul className="space-y-3 text-muted">
            {NOW.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-primary">→</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
