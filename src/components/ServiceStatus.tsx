"use client";

import { useEffect, useState } from "react";

type Status = { state: "checking" } | { state: "up"; ms: number } | { state: "down" };

/**
 * 在访客浏览器里实际请求一次服务地址，显示“收到响应 / 无响应”。
 * 跨域请求用的是 no-cors，只能知道服务器有没有回话，拿不到 HTTP 状态码，
 * 所以服务返回 404、500 也会显示“收到响应”——文案刻意不说“正常”或“可以访问”。
 * 要判断服务是否真的正常，需要服务端提供允许跨域、能读到状态码的健康检查接口。
 * 8 秒内没回应算“无响应”。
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
    status.state === "up" ? `收到响应 · ${status.ms}ms` : status.state === "down" ? "无响应" : "检测中…";

  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-muted" role="status">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
      {text}
    </span>
  );
}
