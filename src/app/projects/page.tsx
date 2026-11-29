import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PROJECTS } from "@/lib/site";
import { PROJECT_CATEGORY, PROJECT_COVER, ProjectPlaceholder } from "@/components/projectMeta";

export const metadata: Metadata = {
  title: "项目",
  description: "项目作品集",
};

function CardShell({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

function Cover({ name, className }: { name: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      {PROJECT_COVER[name] ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={PROJECT_COVER[name]}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <ProjectPlaceholder name={name} />
      )}
    </div>
  );
}

export default function ProjectsPage() {
  const featured = PROJECTS[0];
  const rest = PROJECTS.slice(1);

  return (
    <>
      <header className="px-5 pt-[clamp(64px,10vw,112px)] pb-12 text-center">
        <p className="text-[19px] sm:text-[21px] font-semibold text-muted">项目 · {PROJECTS.length} 个作品</p>
        <h1 className="mx-auto mt-2 max-w-[820px] text-[clamp(40px,7vw,80px)] font-semibold leading-[1.05] tracking-[-.035em]">
          把想法做成东西。
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[19px] sm:text-[21px] leading-[1.45] text-muted">
          从一个念头到能跑起来的产品。每个项目都是一次从 0 到 1 的完整折腾。
        </p>
      </header>

      <div className="mx-auto max-w-[1024px] px-5 pb-[clamp(80px,10vw,120px)]">
        {/* 头条项目 */}
        <CardShell
          href={featured.preview}
          className="group tile tile-hover bg-tile grid items-stretch md:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-8 sm:p-11">
            <p className="text-[12px] font-semibold text-[#bf4800] dark:text-[#ff9f0a]">
              精选 · {PROJECT_CATEGORY[featured.name] ?? "Web"}
            </p>
            <h2 className="mt-2 text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[-.03em]">
              {featured.name}
            </h2>
            <p className="mt-3 text-[17px] leading-[1.55] text-muted">{featured.desc}</p>
            <p className="mt-5 text-[14px] text-faint">{featured.tech.join(" · ")}</p>
            {featured.preview && <span className="link-more mt-4 text-[17px]">访问项目</span>}
          </div>
          <Cover name={featured.name} className="aspect-[16/10] md:aspect-auto md:min-h-[380px]" />
        </CardShell>

        {/* 其余项目 */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <CardShell
              key={p.name}
              href={p.preview}
              className={`group tile bg-tile flex flex-col ${p.preview ? "tile-hover" : ""}`}
            >
              <Cover name={p.name} className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[12px] font-semibold text-muted">{PROJECT_CATEGORY[p.name] ?? "Web"}</p>
                <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.25] tracking-[-.015em]">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-muted line-clamp-3">{p.desc}</p>
                <p className="mt-auto pt-5 text-[13px] text-faint">{p.tech.slice(0, 3).join(" · ")}</p>
                {p.preview && <span className="link-more mt-3 text-[15px]">访问</span>}
              </div>
            </CardShell>
          ))}

          {/* 下一个项目 */}
          <div className="tile grid min-h-[280px] place-items-center border border-dashed border-line p-8 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-tile text-[24px] text-muted">+</div>
              <p className="mt-4 text-[17px] font-semibold">下一个项目</p>
              <p className="mt-1 text-[15px] text-muted">正在实验室里酝酿。</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
