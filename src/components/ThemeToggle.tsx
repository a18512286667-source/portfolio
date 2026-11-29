"use client";

import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";
export const THEME_KEY = "jl-theme";
const EVENT = "jl-theme-change";
const NEXT: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };
const LABEL: Record<Theme, string> = { system: "跟随系统", light: "浅色", dark: "深色" };

function read(): Theme {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function apply(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* 无痕模式等情况下存不了，本次访问仍然生效 */
  }
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(EVENT));
}

/** 三态切换：跟随系统 → 浅色 → 深色 */
export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);
  const next = NEXT[theme];

  return (
    <button
      type="button"
      onClick={() => {
        // 支持 View Transitions 的浏览器整页淡入淡出；不支持或开启“减少动态效果”时直接切换。
        // 下一个主题在真正切换时再读取：过渡回调晚一帧执行，连点时才能依次切换，而不是重复同一步。
        const step = () => apply(NEXT[read()]);
        const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (doc.startViewTransition && !reduce) doc.startViewTransition(step);
        else step();
      }}
      className={className}
      aria-label={`外观：${LABEL[theme]}。点击切换为${LABEL[next]}`}
      title={`外观：${LABEL[theme]}`}
    >
      <svg className="transition-transform duration-500 ease-out hover:rotate-45" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        {theme === "light" && (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
          </>
        )}
        {theme === "dark" && <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z" />}
        {theme === "system" && (
          <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  );
}
