"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";

export default function PostToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav className="sticky top-24 text-sm">
      <p className="font-mono text-xs text-muted mb-4 uppercase tracking-wider">目录</p>
      <ul className="space-y-1 border-l border-line">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={[
                  item.level === 3 ? "pl-7" : "pl-4",
                  "block py-1 text-xs leading-snug transition-all duration-200",
                  active
                    ? "text-primary border-l-2 border-primary -ml-px pl-[calc(theme(spacing.4)-1px)]"
                    : "text-muted hover:text-foreground",
                  item.level === 3 && active ? "pl-[calc(theme(spacing.7)-1px)]" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
