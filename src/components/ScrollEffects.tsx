"use client";

import { useEffect } from "react";

/**
 * 滚动渐入：给进入视口的 [data-reveal] 元素加上 .in（样式见 globals.css）。
 * 用 MutationObserver 监听新加入的元素，所以换页、搜索结果刷新后的内容也会生效。
 * 不支持 IntersectionObserver 的浏览器直接全部显示。
 */
export default function ScrollEffects() {
  useEffect(() => {
    const showAll = () => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
    if (!("IntersectionObserver" in window)) return showAll();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    const observe = (root: ParentNode) => {
      root.querySelectorAll?.("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    };
    observe(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]:not(.in)")) io.observe(n);
          observe(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // 打印前全部显示，避免没滚到的内容在 PDF 里是空白
    window.addEventListener("beforeprint", showAll);
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("beforeprint", showAll);
    };
  }, []);

  return null;
}
