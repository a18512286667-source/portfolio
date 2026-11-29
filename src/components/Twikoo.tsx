"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    twikoo?: { init: (opts: Record<string, unknown>) => void };
  }
}

export default function Twikoo() {
  const inited = useRef(false);

  useEffect(() => {
    if (inited.current) return;
    inited.current = true;

    const init = () =>
      window.twikoo?.init({
        envId: window.location.origin + "/twikoo/",
        el: "#tcomment",
        lang: "zh-CN",
      });

    if (window.twikoo) {
      init();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://registry.npmmirror.com/twikoo/1.7.11/files/dist/twikoo.min.js";
    s.onload = init;
    document.body.appendChild(s);
  }, []);

  return (
    <section className="mt-16 pt-10 border-t border-line">
      <h2 className="text-[24px] font-semibold tracking-[-.02em] mb-6">评论</h2>
      <div id="tcomment" />
    </section>
  );
}
