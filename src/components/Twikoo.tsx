"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    twikoo?: { init: (opts: Record<string, unknown>) => void };
  }
}

const SCRIPT_SRC = "https://registry.npmmirror.com/twikoo/1.7.11/files/dist/twikoo.min.js";

/**
 * Twikoo 评论：滚动到评论区附近才下载脚本（不拖慢首屏）。
 * 文章页用 key={slug} 渲染，切换文章时会重新初始化。
 */
export default function Twikoo() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"waiting" | "loading" | "ready" | "error">("waiting");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const init = () => {
      window.twikoo?.init({
        envId: window.location.origin + "/twikoo/",
        el: "#tcomment",
        lang: "zh-CN",
      });
      setState("ready");
    };

    const load = () => {
      setState("loading");
      if (window.twikoo) return init();
      let s = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
      if (!s) {
        s = document.createElement("script");
        s.src = SCRIPT_SRC;
        s.async = true;
        document.body.appendChild(s);
      }
      s.addEventListener("load", init, { once: true });
      s.addEventListener("error", () => setState("error"), { once: true });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="mt-16 pt-10 border-t border-line" aria-labelledby="comments-title">
      <h2 id="comments-title" className="text-[24px] font-semibold tracking-[-.02em] mb-6">评论</h2>
      {state === "loading" && <p className="text-[15px] text-muted">评论加载中…</p>}
      {state === "error" && <p className="text-[15px] text-muted">评论加载失败，可以刷新页面重试。</p>}
      <div id="tcomment" />
    </section>
  );
}
