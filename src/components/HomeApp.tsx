"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type HomeTab = { id: string; label: string; count?: number; content: React.ReactNode };

/** 地址栏里的 #xxx → 落在哪个栏目（旧链接 /#skills、/#contact 等也能打开对的栏目） */
const ALIAS: Record<string, string> = {
  work: "work",
  projects: "work",
  blog: "blog",
  about: "about",
  skills: "about",
  path: "about",
  contact: "about",
};

/**
 * 首页的“应用式”版式：
 * - 电脑（≥1024px）：左边名片固定不动，右边按栏目切换，不再一页滚到底；数字键 1/2/3 也能切换。
 * - 手机：顶部名片 + 吸顶的分段按钮，内容区可以左右滑动切换栏目。
 * 栏目内容由服务端组件渲染好传进来，这里只负责切换、动效和手势。
 * 没有 JS 时显示第一个栏目，其余栏目的入口仍是普通页面链接（/projects/、/blog/ 等）。
 */
export default function HomeApp({
  side,
  foot,
  legal,
  tabs,
}: {
  side: React.ReactNode;
  foot: React.ReactNode;
  /** 内容区最底部的一行（备案号等），电脑和手机都显示 */
  legal?: React.ReactNode;
  tabs: HomeTab[];
}) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(0); // 1 = 从右边进来，-1 = 从左边进来，0 = 首次加载
  const activeRef = useRef(0);
  const panesRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (i: number, anchor?: string) => {
      if (i < 0 || i >= tabs.length) return;
      const prev = activeRef.current;
      if (i !== prev) {
        activeRef.current = i;
        setDir(i > prev ? 1 : -1);
        setActive(i);
        const url = i === 0 ? location.pathname : `#${tabs[i].id}`;
        history.replaceState(history.state, "", url);
      }
      // 切换后把视线带回栏目开头（手机上分段按钮吸顶，内容从它下面开始）
      requestAnimationFrame(() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const target = anchor ? document.getElementById(anchor) : panesRef.current;
        if (!target) return;
        const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        const top = target.getBoundingClientRect().top;
        if (anchor || top < offset) {
          window.scrollTo({ top: top + window.scrollY - offset, behavior: reduce ? "auto" : "smooth" });
        }
      });
    },
    [tabs]
  );

  // 地址里的 #about 等：首次加载和之后点导航里的“关于”“联系我”都走这里
  useEffect(() => {
    const apply = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      const id = ALIAS[hash];
      if (!id) return;
      const i = tabs.findIndex((t) => t.id === id);
      if (i >= 0) go(i, hash !== id ? hash : undefined);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [go, tabs]);

  // 电脑上按数字键 1/2/3 切换（输入框里、带修饰键时不响应）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable]")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= tabs.length) go(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, tabs.length]);

  // 标签列表的方向键（无障碍：tablist 的标准操作方式）
  const onTabKey = (e: React.KeyboardEvent<HTMLElement>) => {
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    const i = (activeRef.current + next + tabs.length) % tabs.length;
    go(i);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[i]?.focus();
  };

  // 手机：左右滑动切换。滑动过程中内容跟手（带阻尼），松手超过阈值就换栏目
  const touch = useRef<{ x: number; y: number; dx: number; lock?: "x" | "y" } | null>(null);
  const setDrag = (dx: number, animate: boolean) => {
    const el = panesRef.current;
    if (!el) return;
    el.style.transition = animate ? "transform .45s var(--ease-out)" : "none";
    el.style.transform = dx ? `translate3d(${dx}px,0,0)` : "";
  };
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, dx: 0 };
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const s = touch.current;
    if (!s || e.touches.length > 1) return;
    const t = e.touches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (!s.lock && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) s.lock = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
    if (s.lock !== "x") return;
    const edge = (dx > 0 && activeRef.current === 0) || (dx < 0 && activeRef.current === tabs.length - 1);
    s.dx = dx;
    setDrag(dx * (edge ? 0.12 : 0.35), false);
  };
  const onTouchEnd = () => {
    const s = touch.current;
    touch.current = null;
    if (!s || s.lock !== "x") return;
    const target = activeRef.current + (s.dx < -56 ? 1 : s.dx > 56 ? -1 : 0);
    if (target !== activeRef.current && target >= 0 && target < tabs.length) {
      setDrag(0, false); // 新栏目自己会从对应方向滑进来
      go(target);
    } else {
      setDrag(0, true); // 没滑够：弹回原位
    }
  };

  // 深色卡片上的光斑跟着鼠标走（只在有鼠标的设备上，CSS 里控制显示）
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as Element).closest<HTMLElement>(".spot");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const tabButtons = (cls: string) =>
    tabs.map((t, i) => (
      <button
        key={t.id}
        type="button"
        role="tab"
        id={`${cls}-tab-${t.id}`}
        aria-selected={i === active}
        aria-controls={t.id}
        tabIndex={i === active ? 0 : -1}
        className={cls}
        onClick={() => go(i)}
      >
        <span>{t.label}</span>
        {t.count !== undefined && <small className="tab-count">{t.count}</small>}
      </button>
    ));

  return (
    <div className="home" style={{ "--i": active, "--n": tabs.length } as React.CSSProperties}>
      <aside className="home-side">
        <div className="home-side-inner load-in">
          {side}
          <div role="tablist" aria-label="首页栏目" aria-orientation="vertical" className="side-tabs" onKeyDown={onTabKey}>
            <span className="side-tabs-pill" aria-hidden="true" />
            {tabButtons("side-tab")}
          </div>
          <div className="home-side-foot">{foot}</div>
        </div>
      </aside>

      <div className="home-main" onPointerMove={onPointerMove}>
        <div className="seg-bar">
          <div role="tablist" aria-label="首页栏目" className="seg" onKeyDown={onTabKey}>
            <span className="seg-knob" aria-hidden="true" />
            {tabButtons("seg-tab")}
          </div>
        </div>

        <div
          ref={panesRef}
          className="home-panes"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          {tabs.map((t, i) => (
            <section
              key={t.id}
              id={t.id}
              role="tabpanel"
              aria-label={t.label}
              hidden={i !== active}
              className="home-pane"
              data-dir={i === active ? dir : undefined}
            >
              {t.content}
            </section>
          ))}
        </div>
        {legal && <footer className="home-legal">{legal}</footer>}
      </div>
    </div>
  );
}
