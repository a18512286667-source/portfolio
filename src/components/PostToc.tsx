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
    <nav className="sticky top-20 text-[13px]" aria-label="目录">
      <p className="mb-3 text-[12px] font-semibold text-muted">本文目录</p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={[
                  item.level === 3 ? "pl-6" : "pl-3",
                  "block border-l-2 py-1.5 leading-snug transition-colors",
                  active
                    ? "border-primary text-foreground font-medium"
                    : "border-transparent text-muted hover:text-foreground",
                ].join(" ")}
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
