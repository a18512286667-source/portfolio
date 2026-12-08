"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getLatency, probe, setLatency, subscribeLatency } from "@/lib/latency";

export type BoardService = { name: string; label: string; href: string };

const POINTS = 40; // 曲线上最多保留多少个点
const INTERVAL = 5000; // 每 5 秒测一轮
const MAX_ROUNDS = 120; // 一次访问最多测 10 分钟，避免挂着页面一直发请求
const W = 600;
const H = 160;

/** 把折线点转成平滑曲线（Catmull-Rom → 三次贝塞尔） */
function smooth(p: [number, number][]) {
  if (p.length < 2) return "";
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/** 数字变化时从旧值滚到新值 */
function Tween({ value }: { value: number | null }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || value == null) return;
    const start = from.current;
    from.current = value;
    if (start == null || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = String(value);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 700);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = String(Math.round(start + (value - start) * e));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  // 文字只由上面的 effect 写入；React 这边永远是“—”，不会和动画抢着改
  return <span ref={ref}>—</span>;
}

function Spark({ data }: { data: (number | null)[] }) {
  const ok = data.filter((v): v is number => v != null);
  if (ok.length < 2) return <svg className="svc-spark" viewBox="0 0 64 20" aria-hidden="true" />;
  const lo = Math.min(...ok) - 10;
  const hi = Math.max(...ok) + 10;
  const n = 16;
  const pts = data
    .map((v, i) => (v == null ? null : [((i + n - data.length) / (n - 1)) * 64, 18 - ((v - lo) / (hi - lo)) * 16]))
    .filter(Boolean)
    .map((p) => p!.map((x) => x.toFixed(1)).join(","))
    .join(" ");
  return (
    <svg className="svc-spark" viewBox="0 0 64 20" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** 项目卡截图上的小标签：读看板测到的最新响应时间 */
export function LatencyBadge({ href }: { href: string }) {
  const ms = useSyncExternalStore(
    subscribeLatency,
    () => getLatency(href),
    () => undefined
  );
  if (ms === undefined) return null;
  return (
    <span className="lat-text" data-state={ms === null ? "down" : "up"} role="status">
      {ms === null ? "无响应" : `${ms} ms`}
    </span>
  );
}

/**
 * 首页的服务器看板：在访客自己的浏览器里，每 5 秒并行请求一轮各个服务，
 * 记录往返时间，画成曲线。只在看板可见、页面在前台时测；一次访问最多测 10 分钟。
 */
export default function ServerBoard({
  domain,
  host,
  services,
}: {
  domain: string;
  host: string;
  services: BoardService[];
}) {
  const ref = useRef<HTMLElement>(null);
  const [rounds, setRounds] = useState<number[]>([]);
  const [hist, setHist] = useState<Record<string, (number | null)[]>>({});
  const [ago, setAgo] = useState<number | null>(null);
  const updated = useRef(0);

  useEffect(() => {
    let alive = true;
    let visible = false;
    let busy = false;
    let count = 0;
    let warm = false;
    const run = async () => {
      if (!alive || busy || !visible || document.hidden || count >= MAX_ROUNDS) return;
      busy = true;
      count++;
      // 第一次请求要建立 TLS 连接，会慢上好几倍：先静默预热一轮，不计入数据
      if (!warm) {
        await Promise.all(services.map((s) => probe(s.href)));
        warm = true;
      }
      const res = await Promise.all(services.map((s) => probe(s.href)));
      busy = false;
      if (!alive) return;
      res.forEach((ms, i) => setLatency(services[i].href, ms));
      setHist((h) => {
        const next = { ...h };
        services.forEach((s, i) => {
          next[s.href] = [...(next[s.href] ?? []), res[i]].slice(-16);
        });
        return next;
      });
      const ok = res.filter((v): v is number => v != null);
      if (ok.length) setRounds((r) => [...r, Math.round(ok.reduce((a, b) => a + b, 0) / ok.length)].slice(-POINTS));
      updated.current = Date.now();
      setAgo(0);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) run();
    });
    if (ref.current) io.observe(ref.current);
    const timer = window.setInterval(run, INTERVAL);
    const clock = window.setInterval(() => {
      if (updated.current) setAgo(Math.round((Date.now() - updated.current) / 1000));
    }, 1000);
    const onVis = () => {
      if (!document.hidden) run();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      io.disconnect();
      clearInterval(timer);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [services]);

  const last = services.map((s) => hist[s.href]?.at(-1));
  const okCount = last.filter((v) => v != null).length;
  const tested = last.some((v) => v !== undefined);
  const avg = rounds.at(-1) ?? null;

  // 曲线：纵轴按当前窗口里的最低 / 最高值自适应，波动看得清
  const lo = rounds.length ? Math.min(...rounds) : 0;
  const hi = rounds.length ? Math.max(...rounds) : 0;
  const pad = Math.max(12, (hi - lo) * 0.25);
  const y = (v: number) => H - 14 - ((v - (lo - pad)) / (hi - lo + pad * 2 || 1)) * (H - 28);
  // 点还不够 POINTS 个时铺满整个宽度；满了以后新点从右边进来、旧点从左边移出
  const span = Math.max(rounds.length - 1, 1);
  const pts = rounds.map((v, i): [number, number] => [rounds.length === 1 ? W : (i / span) * W, y(v)]);
  const line = smooth(pts);
  const tip = pts.at(-1);

  return (
    <section ref={ref} className="board" aria-label="服务器实时响应">
      <header className="board-head">
        <div>
          <p className="board-domain">{domain}</p>
          <p className="board-host">{host}</p>
        </div>
        <p className="board-live" data-state={!tested ? "wait" : okCount === services.length ? "up" : "warn"}>
          {!tested
            ? "正在测量"
            : `${okCount === services.length ? `${okCount} 个服务都有响应` : `${okCount} / ${services.length} 个服务有响应`}，${ago == null || ago < 2 ? "刚刚" : `${ago} 秒前`}测的`}
        </p>
      </header>

      <div className="board-grid">
        <div className="board-main">
          <p className="board-num">
            <Tween value={avg} />
            <small>ms</small>
          </p>
          <p className="board-cap">你打开这个页面时，到服务器的平均响应时间</p>
          <div className="board-chart">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} className="board-axis" vectorEffect="non-scaling-stroke" />
              {line && <path d={line} className="board-line" vectorEffect="non-scaling-stroke" />}
            </svg>
            {tip && (
              <span className="board-tip" style={{ left: `${(tip[0] / W) * 100}%`, top: `${(tip[1] / H) * 100}%` }} aria-hidden="true" />
            )}
            {rounds.length > 1 && (
              <p className="board-range">
                <span>最高 {hi} ms</span>
                <span>最低 {lo} ms</span>
              </p>
            )}
          </div>
        </div>

        <ul className="board-svcs">
          {services.map((s, i) => {
            const ms = last[i];
            const state = ms === undefined ? "wait" : ms === null ? "down" : "up";
            return (
              <li key={s.href} data-state={state}>
                <i aria-hidden="true" />
                <span className="svc-name">
                  {s.name}
                  <small>{s.label}</small>
                </span>
                <Spark data={hist[s.href] ?? []} />
                <span className="svc-ms">{state === "wait" ? "…" : state === "down" ? "无响应" : `${ms} ms`}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
