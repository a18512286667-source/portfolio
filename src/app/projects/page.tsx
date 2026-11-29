import type { Metadata } from "next";
import { PROJECTS } from "@/lib/site";
import { PROJECT_CATEGORY, PROJECT_COVER } from "@/components/projectMeta";
import { screenshot } from "@/lib/images";

export const metadata: Metadata = {
  title: "项目",
  description: "项目作品集",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[980px] px-5 pb-[clamp(80px,10vw,120px)]">
      <header className="pt-[clamp(56px,9vw,96px)] pb-10">
        <h1 className="text-[clamp(40px,6vw,64px)] font-semibold leading-[1.1] tracking-[-.03em]">项目</h1>
        <p className="mt-4 max-w-[600px] text-[17px] sm:text-[19px] leading-[1.6] text-muted">
          做过的 {PROJECTS.length} 个项目。除了课程项目，其他都部署在自己的服务器上，可以直接打开用。
        </p>
      </header>

      <div className="space-y-5">
        {PROJECTS.map((p) => {
          const cover = PROJECT_COVER[p.name];
          const external = p.preview?.startsWith("http");
          const body = (
            <>
              <div className="flex flex-1 flex-col justify-center p-7 sm:p-10">
                <p className="text-[13px] text-muted">{PROJECT_CATEGORY[p.name] ?? "Web"}</p>
                <h2 className="mt-1 text-[24px] sm:text-[28px] font-semibold leading-[1.2] tracking-[-.02em]">{p.name}</h2>
                <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.6] text-muted">{p.desc}</p>
                <p className="mt-4 text-[13px] text-faint">{p.tech.join(" · ")}</p>
                {p.preview && <span className="link-more mt-4 text-[15px] sm:text-[17px]">打开</span>}
              </div>
              {cover && (
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:w-[46%] md:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    {...screenshot(cover, "(min-width: 768px) 450px, 100vw")}
                    alt={`${p.name} 截图`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </>
          );
          const cls = "group tile bg-tile flex flex-col-reverse md:flex-row";
          return p.preview ? (
            <a
              key={p.name}
              href={p.preview}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className={`${cls} tile-hover`}
            >
              {body}
            </a>
          ) : (
            <div key={p.name} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </div>
  );
}
