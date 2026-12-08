/**
 * 访客浏览器里实测的服务响应时间（首页服务器看板写入，项目卡读取）。
 *
 * 跨域请求用 no-cors，只能知道“服务器回话了没有、花了多久”，拿不到 HTTP 状态码，
 * 所以这里记录的是往返时间，不代表服务“正常”。超时（默认 8 秒）或网络错误记为 null。
 */

type Listener = () => void;

const latest = new Map<string, number | null>();
const listeners = new Set<Listener>();

export function setLatency(href: string, ms: number | null) {
  latest.set(href, ms);
  listeners.forEach((l) => l());
}

export function subscribeLatency(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** undefined = 还没测过；null = 无响应 */
export function getLatency(href: string): number | null | undefined {
  return latest.get(href);
}

export async function probe(href: string, timeout = 8000): Promise<number | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  const t0 = performance.now();
  try {
    const sep = href.includes("?") ? "&" : "?";
    await fetch(`${href}${sep}_t=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
    return Math.round(performance.now() - t0);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
