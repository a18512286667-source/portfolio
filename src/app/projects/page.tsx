import type { Metadata } from "next";
import { PROJECTS } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "项目",
  description: "项目作品集",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16">
      <h1 className="text-3xl font-bold mb-2">项目</h1>
      <p className="text-muted mb-10">做过的、正在做的东西</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <div className="rounded-xl border border-line bg-surface p-7 h-full flex flex-col transition-colors hover:border-primary">
              <h2 className="font-semibold text-xl">{p.name}</h2>
              <p className="text-muted mt-3 leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {(p.github || p.preview) && (
                <div className="flex gap-4 mt-5 text-sm">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                      GitHub
                    </a>
                  )}
                  {p.preview && (
                    <a href={p.preview} className="text-primary hover:underline">
                      在线预览
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
