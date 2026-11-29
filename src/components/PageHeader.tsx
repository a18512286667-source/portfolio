import Link from "next/link";
import type { ReactNode } from "react";

/** 各页面统一的页头：面包屑（可选）+ 大标题 + 导语，加载时依次浮现 */
export function PageHeader({
  title,
  lead,
  crumbs,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: [string, string | null][];
  children?: ReactNode;
}) {
  return (
    <header className="page-head load-in">
      {crumbs && (
        <nav className="mb-4 flex items-center gap-1.5 text-[13px] text-muted" aria-label="面包屑">
          {crumbs.map(([label, href], i) => (
            <span key={label} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">›</span>}
              {href ? (
                <Link href={href} className="hover:text-foreground hover:underline">
                  {label}
                </Link>
              ) : (
                <span>{label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <h1 className="page-title">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
      {children}
    </header>
  );
}

/** 区块标题：左标题，右侧可选“更多”链接，滚动到时渐入 */
export function SectionHead({ title, more, id }: { title: string; more?: [string, string]; id?: string }) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4 sm:mb-10" data-reveal>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {more && (
        <Link href={more[0]} className="link-more shrink-0 text-[15px] sm:text-[17px]">
          {more[1]}
        </Link>
      )}
    </div>
  );
}
