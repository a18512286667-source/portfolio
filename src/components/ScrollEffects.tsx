"use client";

import { useEffect } from "react";

/**
 * 滚动渐入：给进入视口的 [data-reveal] 元素加上 .in（样式见 globals.css）。
 *
 * 内容默认可见，渐入是“锦上添花”：只有这个组件真正运行起来，才给 <html> 加 data-reveal-ready，
 * CSS 才会把视口外的元素先隐藏。JS 没加载、加载失败或出错时，页面内容始终可见。
 * 启用前先把已经在视口里的元素标记为 .in，避免它们先显示、又消失、再渐入的闪烁。
 *
 * 用 MutationObserver 监听新加入的元素，所以换页、搜索结果刷新后的内容也会生效。
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) return; // 不启用：内容保持可见

    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    const showAll = () => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));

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

    const track = (el: Element) => {
      if (el.classList.contains("in")) return;
      // 启用之后才出现的元素（换页、搜索结果）：已在视口内的直接显示，其余等滚动
      if (inView(el)) el.classList.add("in");
      else io.observe(el);
    };
    const scan = (node: ParentNode) => node.querySelectorAll?.("[data-reveal]").forEach(track);

    scan(document); // 先处理现有元素：视口内的立即 .in
    root.dataset.revealReady = ""; // 再启用隐藏/渐入样式（这一帧无过渡，视口外元素直接隐藏）
    void root.offsetHeight; // 强制样式生效
    const raf = requestAnimationFrame(() => {
      root.dataset.revealArmed = ""; // 下一帧起才有渐入过渡
    });

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]")) track(n);
          scan(n);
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
      cancelAnimationFrame(raf);
      delete root.dataset.revealReady;
      delete root.dataset.revealArmed;
    };
  }, []);

  return null;
}
