import type { Metadata } from "next";
import ServiceStatus from "@/components/ServiceStatus";
import { SERVERS, LAB_NOW, type LabService } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
  alternates: { canonical: "/lab/" },
};

function ServiceRow({ s, i }: { s: LabService; i: number }) {
  return (
    <li
      className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:items-baseline"
      data-reveal
      style={{ "--d": i } as React.CSSProperties}
    >
      <div>
        <h3 className="item-title">{s.name}</h3>
        <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{s.desc}</p>
        <p className="mt-2 text-[13px] text-faint">{s.tech.join(" · ")}</p>
      </div>
      {s.href ? (
        <div className="flex flex-col gap-1 sm:items-end">
          <a href={s.href} target="_blank" rel="noreferrer" className="link-more text-[15px] sm:text-[17px]">
            {s.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </a>
          <ServiceStatus href={s.href} />
        </div>
      ) : (
        <span className="text-[15px] text-muted">仅内部使用</span>
      )}
    </li>
  );
}

export default function LabPage() {
  return (
    <div className="wrap pb-[clamp(80px,10vw,120px)]">
      <PageHeader title="实验室" lead="我自己服务器上跑着的东西。">
        <p className="mt-3 max-w-[640px] text-[14px] leading-[1.6] text-muted">
          每项服务后面的状态，是打开本页时由你的浏览器实际请求一次得到的：“收到响应”只说明服务器有回应，不代表页面一定正常；“无响应”可能是服务挂了，也可能是你当前的网络连不上。
        </p>
      </PageHeader>

      {SERVERS.map((server) => (
        <section key={server.id} className="mt-14 first-of-type:mt-6" aria-labelledby={`server-${server.id}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1" data-reveal>
            <h2 id={`server-${server.id}`} className="section-title">
              {server.name}
            </h2>
            {server.domain && <p className="text-[15px] text-muted">{server.domain}</p>}
          </div>
          <p className="mt-2 mb-5 text-[15px] text-muted" data-reveal>
            {server.desc || "\u00a0"}
          </p>

          {server.services.length > 0 ? (
            <ul className="border-t border-line">
              {server.services.map((s, i) => (
                <ServiceRow key={s.name} s={s} i={i} />
              ))}
            </ul>
          ) : (
            <div className="rounded-[20px] border border-dashed border-line px-6 py-8 text-center" data-reveal>
              <p className="text-[17px] font-semibold">准备中</p>
              <p className="mt-1 text-[15px] text-muted">还在配置，部署好以后会把上面的服务列在这里。</p>
            </div>
          )}
        </section>
      ))}

      <section className="mt-16">
        <h2 className="section-title" data-reveal>最近在做</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.6] marker:text-faint" data-reveal>
          {LAB_NOW.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
