"use client";
/// <reference types="react/canary" />

import { useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { CONTACTS } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollEffects from "@/components/ScrollEffects";
import brand from "@/lib/brand.json";

// [href, label, isPageRoute]。/#xxx 是首页里的栏目（见 HomeApp）
const NAV_LINKS: [string, string, boolean][] = [
  ["/#about", "关于", false],
  ["/projects/", "项目", true],
  ["/blog/", "博客", true],
  ["/lab/", "实验室", true],
  ["/resume/", "简历", true],
];

const EMAIL = CONTACTS.find((c) => c.name === "Email")?.href ?? "mailto:";

const FOOTER_COLUMNS: { title: string; links: [string, string, boolean?][] }[] = [
  {
    title: "浏览",
    links: [
      ["/projects/", "项目"],
      ["/blog/", "博客"],
      ["/lab/", "实验室"],
      ["/resume/", "简历"],
    ],
  },
  {
    title: "联系",
    links: [
      [EMAIL, "发邮件"],
      ["/wechat-qr.jpg", "微信", true],
      ["https://github.com/a18512286667-source", "GitHub", true],
    ],
  },
  {
    title: "订阅",
    links: [
      ["/rss.xml", "RSS", true],
      ["/sitemap.xml", "站点地图", true],
    ],
  },
];

/** 站点标志：和浏览器图标同一条“响应曲线”（形状与颜色来自 src/lib/brand.json） */
function Logo({ size = 22 }: { size?: number }) {
  const [cx, cy, cr] = brand.dot;
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" className="shrink-0">
      <rect width="512" height="512" rx={brand.radius} fill={brand.bg} />
      {/* 深色导航上黑色方块会和背景融在一起：加一圈很淡的白边 */}
      <rect x="6" y="6" width="500" height="500" rx={brand.radius - 6} fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="12" />
      {/* 导航里只有 20px：线条加粗一点才清楚 */}
      <path d={brand.wave} fill="none" stroke={brand.line} strokeWidth={brand.stroke + 8} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={cr + 4} fill={brand.accent} />
    </svg>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // 记录菜单是在哪个路由打开的：路由一变化，菜单自然收起
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const closeMenu = () => setMenuPath(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // 滚动状态：离开顶部 → 导航出现分隔线；滚过一屏 → 显示回到顶部按钮
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 8);
        setShowTop(window.scrollY > window.innerHeight * 0.9);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  // 菜单打开时：锁定滚动；Esc 关闭并把焦点还给菜单按钮；窗口变宽到桌面布局时自动关闭
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuPath(null);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onWide = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""));

  const isHome = pathname === "/";

  const navItem = ([href, label, isRoute]: [string, string, boolean], className: string, i = 0) => {
    const active = isRoute && isActive(href);
    const cls = clsx(className, active ? "text-foreground" : "text-foreground/70 hover:text-foreground");
    // 已经在首页时，/#about 这类链接用原生 <a href="#about">：浏览器会触发 hashchange，首页据此切换栏目
    if (isHome && href.startsWith("/#")) {
      return (
        <a key={href} href={href.slice(1)} className={cls} onClick={closeMenu} style={{ "--d": i } as React.CSSProperties}>
          {label}
        </a>
      );
    }
    return (
      <Link
        key={href}
        href={href}
        className={cls}
        aria-current={active ? "page" : undefined}
        onClick={closeMenu}
        style={{ "--d": i } as React.CSSProperties}
      >
        {label}
      </Link>
    );
  };

  return (
    <>
      {/* 「回到顶部」的锚点：放在普通文档流里，导航是吸顶的不能当锚点 */}
      <div id="top" aria-hidden="true" />
      <a href="#main" className="skip-link">跳到正文</a>

      {/* ── NAV ── */}
      <nav
        aria-label="主导航"
        data-scrolled={scrolled || menuOpen ? "" : undefined}
        className={clsx("sticky top-0 z-50 glass-nav", menuOpen && "!bg-background")}
        style={{ viewTransitionName: "site-nav" }}
      >
        <div className={clsx(isHome ? "nav-home" : "wrap", "flex h-12 items-center justify-between")}>
          <Link href="/" className="flex items-center gap-2 text-foreground/90 hover:text-foreground" aria-label="Jing's Lab 首页">
            <Logo size={20} />
            <span className="text-[15px] font-semibold tracking-[-.01em]">Jing&apos;s Lab</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[13px]">
            {NAV_LINKS.map((l) => navItem(l, "nav-link"))}
            {/* 首页上用原生锚点，触发 hashchange 让首页切到“关于”栏目并滚到联系卡片 */}
            <a href={isHome ? "#contact" : "/#contact"} className="rounded-full bg-primary px-3 py-1 text-[12px] text-white transition-[opacity,transform] hover:opacity-90 active:scale-95">
              联系我
            </a>
            <ThemeToggle className="-mx-1 grid h-8 w-8 place-items-center rounded-full text-foreground/70 hover:text-foreground" />
          </div>

          <div className="md:hidden -mr-2 flex items-center">
            <ThemeToggle className="grid h-11 w-11 place-items-center text-foreground/70" />
            <button
              ref={menuButtonRef}
              className="grid h-11 w-11 place-items-center text-foreground/80"
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuPath(menuOpen ? null : pathname)}
            >
              <span className="burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* 移动端全屏菜单 */}
      {menuOpen && (
        <div id="mobile-menu" className="menu-panel md:hidden fixed inset-x-0 top-12 bottom-0 z-40 overflow-y-auto bg-background">
          <div className="wrap flex flex-col pt-6">
            {NAV_LINKS.map((l, i) => navItem(l, "py-2.5 text-[28px] font-semibold tracking-[-.02em]", i))}
            <a
              href={isHome ? "#contact" : "/#contact"}
              onClick={closeMenu}
              className="py-2.5 text-[28px] font-semibold tracking-[-.02em] text-link"
              style={{ "--d": NAV_LINKS.length } as React.CSSProperties}
            >
              联系我
            </a>
          </div>
        </div>
      )}

      {/* 页面内容 */}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* 换页过渡：路径一变，旧内容淡出、新内容上浮淡入（样式见 globals.css 的 .page-enter / .page-exit）。
            首次加载不播放（default="none"）。浏览器不支持时直接切换。 */}
        <ViewTransition key={pathname} enter="page-enter" exit="page-exit" default="none">
          <div>{children}</div>
        </ViewTransition>
      </main>

      {/* ── FOOTER ── */}
      <ScrollEffects />
      <button
        type="button"
        className="to-top glass-nav no-print"
        data-show={showTop && !menuOpen ? "" : undefined}
        onClick={scrollTop}
        aria-label="回到顶部"
        tabIndex={showTop ? 0 : -1}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
        </svg>
      </button>

      {/* 首页是“应用式”版式，左侧名片里已有这些入口，不再放页脚 */}
      <footer className={clsx("bg-section text-[12px] text-muted", isHome && "hidden")}>
        <div className="wrap pt-10 pb-8">
          <p className="pb-6 border-b border-line leading-relaxed">
            Jing&apos;s Lab，靖淯茗的个人网站。站点和其他服务都跑在 fitpiece.top 这台服务器上。
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-8 py-6 border-b border-line">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="font-semibold text-foreground/90 mb-2.5">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map(([href, label, external]) => (
                    <li key={label}>
                      {href.startsWith("/") && !external ? (
                        <Link href={href} className="hover:text-foreground hover:underline">
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer" : undefined}
                          className="hover:text-foreground hover:underline"
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
            <span>© 2026 靖淯茗</span>
            <a href="https://beian.miit.gov.cn/" className="hover:text-foreground hover:underline">
              津ICP备2026005852号-2
            </a>
            <a href="#top" className="hover:text-foreground hover:underline">回到顶部</a>
          </div>
        </div>
      </footer>
    </>
  );
}
