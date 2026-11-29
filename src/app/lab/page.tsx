import type { Metadata } from "next";
import ServiceStatus from "@/components/ServiceStatus";
import { SERVERS, LAB_NOW, type LabService } from "@/lib/site";

export const metadata: Metadata = {
  title: "实验室",
  description: "自托管服务与正在折腾的实验",
  alternates: { canonical: "/lab/" },
};

function ServiceRow({ s }: { s: LabService }) {
  return (
    <li className="grid gap-x-8 gap-y-2 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:items-baseline">
      <div>
        <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-.015em]">{s.name}</h3>
        <p className="mt-1.5 text-[15px] sm:text-[17px] leading-[1.55] text-muted">{s.desc}</p>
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
    <div className="mx-auto max-w-[980px] px-5 pb-[clamp(80px,10vw,120px)]">
      <header className="pt-[clamp(56px,9vw,96px)] pb-6">
        <h1 className="text-[clamp(40px,6vw,64px)] font-semibold leading-[1.1] tracking-[-.03em]">实验室</h1>
        <p className="mt-4 max-w-[600px] text-[17px] sm:text-[19px] leading-[1.6] text-muted">
          我自己服务器上跑着的东西。
        </p>
        <p className="mt-3 text-[14px] text-muted">
          每项服务后面的状态，是打开本页时由你的浏览器实际请求一次得到的：“收到响应”只说明服务器有回应，不代表页面一定正常；“无响应”可能是服务挂了，也可能是你当前的网络连不上。
        </p>
      </header>

      {SERVERS.map((server) => (
        <section key={server.id} className="mt-10" aria-labelledby={`server-${server.id}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-4">
            <h2 id={`server-${server.id}`} className="text-[24px] sm:text-[28px] font-semibold tracking-[-.02em]">
              {server.name}
            </h2>
            {server.domain && <p className="text-[15px] text-muted">{server.domain}</p>}
          </div>
          {server.desc && <p className="-mt-2 pb-4 text-[15px] text-muted">{server.desc}</p>}

          {server.services.length > 0 ? (
            <ul className="border-t border-line">
              {server.services.map((s) => (
                <ServiceRow key={s.name} s={s} />
              ))}
            </ul>
          ) : (
            <div className="rounded-[20px] border border-dashed border-line px-6 py-8 text-center">
              <p className="text-[17px] font-semibold">准备中</p>
              <p className="mt-1 text-[15px] text-muted">还在配置，部署好以后会把上面的服务列在这里。</p>
            </div>
          )}
        </section>
      ))}

      <section className="mt-16">
        <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-[-.02em]">最近在做</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.6] marker:text-faint">
          {LAB_NOW.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
