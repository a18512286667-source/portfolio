"use client";

import { useEffect, useState } from "react";

type Status = { state: "checking" } | { state: "up"; ms: number } | { state: "down" };

/**
 * 在访客浏览器里实际请求一次服务地址：能连上就算“可以访问”。
 * 用 no-cors 只判断网络是否可达，拿不到 HTTP 状态码；8 秒超时算无法访问。
 */
export default function ServiceStatus({ href }: { href: string }) {
  const [status, setStatus] = useState<Status>({ state: "checking" });

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const t0 = performance.now();
    fetch(href, { mode: "no-cors", cache: "no-store", signal: ctrl.signal })
      .then(() => setStatus({ state: "up", ms: Math.round(performance.now() - t0) }))
      .catch(() => {
        if (!ctrl.signal.aborted || performance.now() - t0 >= 7900) setStatus({ state: "down" });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [href]);

  const dot =
    status.state === "up" ? "bg-ok" : status.state === "down" ? "bg-bad" : "bg-faint animate-pulse";
  const text =
    status.state === "up" ? `可以访问 · ${status.ms}ms` : status.state === "down" ? "无法访问" : "检测中…";

  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-muted" role="status">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
      {text}
    </span>
  );
}
