"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ACCENT = "#38e8b0";
const ACCENT_RGB = "56,232,176";

// [href, label, isPageRoute]
const NAV_LINKS: [string, string, boolean][] = [
  ["/#about", "关于", false],
  ["/#skills", "技能", false],
  ["/projects/", "项目", true],
  ["/blog/", "博客", true],
  ["/lab/", "实验室", true],
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const coordsRafRef = useRef<number>(0);
  const [scrolled, setScrolled] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  // Particle canvas
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.style.width = w + "px";
      c.style.height = h + "px";
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = w < 640;
      const minCount = mobile ? 14 : 28;
      const maxCount = mobile ? 32 : 80;
      const density = mobile ? 26000 : 17000;
      const count = Math.max(minCount, Math.min(maxCount, Math.floor((w * h) / density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      const mx = mouseRef.current.x, my = mouseRef.current.y;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 132) {
            ctx.strokeStyle = `rgba(${ACCENT_RGB},${(1 - dist / 132) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mx, a.y - my);
        if (md < 175) {
          ctx.strokeStyle = `rgba(${ACCENT_RGB},${(1 - md / 175) * 0.45})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${ACCENT_RGB},0.55)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.3, 0, Math.PI * 2); ctx.fill();
      }
      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Nav scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mouse tracking → cursor glow + footer coords
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const next = { x: e.clientX, y: e.clientY };
      mouseRef.current = next;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${next.x}px,${next.y}px,0)`;
      }
      if (!coordsRafRef.current) {
        coordsRafRef.current = requestAnimationFrame(() => {
          coordsRafRef.current = 0;
          setCoords(mouseRef.current);
        });
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (coordsRafRef.current) cancelAnimationFrame(coordsRafRef.current);
    };
  }, []);

  const isActive = (href: string) =>
    href !== "/" && pathname.startsWith(href.replace(/\/$/, ""));

  const logoMark = (size: number) => (
    <span style={{ position: "relative", width: size, height: size, display: "grid", placeItems: "center" }}>
      <span style={{ position: "absolute", inset: 0, border: `1px solid ${ACCENT}`, borderRadius: size > 22 ? 6 : 5, transform: "rotate(45deg)" }} />
      <span style={{ width: size > 22 ? 7 : 6, height: size > 22 ? 7 : 6, background: ACCENT, borderRadius: 2, boxShadow: size > 22 ? `0 0 12px ${ACCENT}` : undefined }} />
    </span>
  );

  return (
    <>
      <style>{`
        .jl-hamburger { display: none; }
        @media (max-width: 900px) {
          .jl-nav-links { display: none !important; }
          .jl-hamburger { display: inline-flex !important; }
          .jl-hero-grid { grid-template-columns: 1fr !important; }
          .jl-terminal { display: none !important; }
          .jl-about-grid { grid-template-columns: 1fr !important; }
          .jl-skills-grid { grid-template-columns: 1fr !important; }
          .jl-work-grid { grid-template-columns: 1fr !important; }
          .jl-blog-grid { grid-template-columns: 1fr !important; }
          .jl-blog-item { border-right: none !important; }
        }
        @media (min-width: 901px) {
          .jl-mobile-menu { display: none !important; }
        }
      `}</style>

      {/* Canvas */}
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />

      {/* Cursor glow */}
      <div
        ref={glowRef}
        style={{
          position: "fixed", top: 0, left: 0, width: 520, height: 520,
          margin: "-260px 0 0 -260px", borderRadius: "50%",
          background: `radial-gradient(circle, color-mix(in srgb, ${ACCENT} 22%, transparent), transparent 62%)`,
          pointerEvents: "none", zIndex: 1, mixBlendMode: "screen",
          transform: "translate3d(-9999px,-9999px,0)",
          willChange: "transform",
        }}
      />

      {/* Ambient glows */}
      <div style={{ position: "fixed", top: -180, right: -120, width: 540, height: 540, borderRadius: "50%", background: `radial-gradient(circle, color-mix(in srgb, ${ACCENT} 14%, transparent), transparent 65%)`, filter: "blur(20px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: -220, left: -140, width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,123,255,.12), transparent 65%)", filter: "blur(20px)", pointerEvents: "none", zIndex: 0 }} />

      {/* Corner frame */}
      <div style={{ position: "fixed", inset: 18, pointerEvents: "none", zIndex: 6 }}>
        {(["tl", "tr", "bl", "br"] as const).map((pos) => (
          <div key={pos} style={{
            position: "absolute", width: 18, height: 18,
            top: pos.startsWith("t") ? 0 : "auto",
            bottom: pos.startsWith("b") ? 0 : "auto",
            left: pos.endsWith("l") ? 0 : "auto",
            right: pos.endsWith("r") ? 0 : "auto",
            borderTop: pos.startsWith("t") ? `1px solid color-mix(in srgb, ${ACCENT} 55%, transparent)` : undefined,
            borderBottom: pos.startsWith("b") ? `1px solid color-mix(in srgb, ${ACCENT} 55%, transparent)` : undefined,
            borderLeft: pos.endsWith("l") ? `1px solid color-mix(in srgb, ${ACCENT} 55%, transparent)` : undefined,
            borderRight: pos.endsWith("r") ? `1px solid color-mix(in srgb, ${ACCENT} 55%, transparent)` : undefined,
          }} />
        ))}
      </div>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 20,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px clamp(20px,5vw,52px)", backdropFilter: "blur(14px)",
        background: scrolled ? "rgba(10,11,14,.92)" : "linear-gradient(180deg, rgba(10,11,14,.82), rgba(10,11,14,.42))",
        borderBottom: "1px solid rgba(255,255,255,.06)", transition: "background .3s",
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", color: "inherit" }}>
          {logoMark(24)}
          <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-.01em" }}>Jing&apos;s Lab</span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#5b616d", letterSpacing: 2, padding: "2px 6px", border: "1px solid rgba(255,255,255,.08)", borderRadius: 4 }}>实验室</span>
        </Link>
        <div className="jl-nav-links" style={{ display: "flex", alignItems: "center", gap: "clamp(14px,2.5vw,28px)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, letterSpacing: ".04em" }}>
          {NAV_LINKS.map(([href, label, isRoute]) => {
            const active = isRoute && isActive(href);
            const base: React.CSSProperties = {
              color: active ? ACCENT : "#9aa0ac",
              fontWeight: active ? 600 : 400,
              textDecoration: "none", transition: "color .2s",
            };
            return isRoute ? (
              <Link key={href} href={href} style={base}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#e8e9ec"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#9aa0ac"; }}
              >{label}</Link>
            ) : (
              <a key={href} href={href} style={base}
                onMouseEnter={e => (e.currentTarget.style.color = "#e8e9ec")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9aa0ac")}
              >{label}</a>
            );
          })}
          <a href="/#contact"
            style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "#06120d", background: ACCENT, padding: "8px 15px", borderRadius: 8, textDecoration: "none", fontWeight: 700, transition: "box-shadow .25s, transform .25s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 26px color-mix(in srgb, ${ACCENT} 38%, transparent)`; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
          >联系我</a>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="jl-hamburger"
          aria-label="菜单"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            alignItems: "center", justifyContent: "center",
            width: 38, height: 38, borderRadius: 8,
            border: "1px solid rgba(255,255,255,.12)", background: "rgba(255,255,255,.03)",
            color: "#e8e9ec", cursor: "pointer",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div
          className="jl-mobile-menu"
          style={{
            position: "fixed", top: 58, left: 0, right: 0, zIndex: 19,
            background: "rgba(10,11,14,.97)", backdropFilter: "blur(14px)",
            borderBottom: "1px solid rgba(255,255,255,.08)",
            padding: "10px clamp(20px,5vw,52px) 18px",
            display: "flex", flexDirection: "column", gap: 2,
            fontFamily: "'JetBrains Mono',monospace", fontSize: 15,
          }}
        >
          {NAV_LINKS.map(([href, label, isRoute]) => {
            const active = isRoute && isActive(href);
            const st: React.CSSProperties = {
              color: active ? ACCENT : "#cfd3da", textDecoration: "none",
              padding: "12px 4px", borderBottom: "1px solid rgba(255,255,255,.05)",
              fontWeight: active ? 600 : 400,
            };
            return isRoute ? (
              <Link key={href} href={href} style={st} onClick={() => setMenuOpen(false)}>{label}</Link>
            ) : (
              <a key={href} href={href} style={st} onClick={() => setMenuOpen(false)}>{label}</a>
            );
          })}
          <a
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: 12, textAlign: "center", color: "#06120d", background: ACCENT,
              padding: "12px", borderRadius: 8, textDecoration: "none", fontWeight: 700,
            }}
          >联系我</a>
        </div>
      )}

      {/* Page content */}
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>

      {/* ── FOOTER ── */}
      <footer style={{ position: "relative", zIndex: 2, padding: "34px clamp(20px,5vw,52px)", borderTop: "1px solid rgba(255,255,255,.06)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          {logoMark(20)}
          <span style={{ fontWeight: 600, fontSize: 14 }}>Jing&apos;s Lab</span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#5b616d" }}>© 2026 靖淯茗</span>
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#5b616d", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#7b8290" }}>{String(coords.x).padStart(4, "0")}</span>
          <span>·</span>
          <span style={{ color: "#7b8290" }}>{String(coords.y).padStart(4, "0")}</span>
          <span style={{ marginLeft: 10 }}>Built with curiosity</span>
        </div>
        <a href="#top" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#9aa0ac", textDecoration: "none", transition: "color .2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
          onMouseLeave={e => (e.currentTarget.style.color = "#9aa0ac")}
        >↑ 回到顶部</a>
      </footer>
    </>
  );
}
