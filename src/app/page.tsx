import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE, PROJECTS, SKILLS, TIMELINE, CONTACTS, POST_COVERS, SERVERS } from "@/lib/site";
import { jsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PROJECT_COVER, PROJECT_CATEGORY } from "@/components/projectMeta";
import { screenshot } from "@/lib/images";
import HomeApp from "@/components/HomeApp";
import ServerBoard, { LatencyBadge, type BoardService } from "@/components/ServerBoard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const GITHUB = "https://github.com/a18512286667-source";
const EMAIL = CONTACTS.find((c) => c.name === "Email");

const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "zh-CN" },
    {
      "@type": "Person",
      name: SITE.author,
      url: SITE.url,
      image: `${SITE.url}/avatar-320.webp`,
      jobTitle: "计算机专业学生",
      knowsAbout: ["AI 应用开发", "Web 开发", "数据库"],
      sameAs: [GITHUB],
    },
  ],
};

const PROFILE: [string, string][] = [
  ["专业", "计算机科学"],
  ["方向", "AI · Web · 数据库"],
  ["在做", "Jing's Lab"],
  ["坐标", "中国"],
  ["状态", "开放合作 / 找实习"],
];

const LEVEL_SCORE: Record<string, number> = { 熟练: 3, 掌握: 2, 了解: 1 };

/** 看板上的服务：名字和一句短说明（地址来自 SERVERS，没有公开地址的不测） */
const BOARD_LABEL: Record<string, [string, string]> = {
  "诗云 · 中华诗词星图": ["诗云", "诗词星图"],
  "FitPiece 拼图": ["FitPiece", "拼图游戏"],
  "图床": ["图床", "EasyImage"],
  "博客管理后台": ["写作后台", "浏览器里写博客"],
};
const MAIN = SERVERS[0];
const BOARD: BoardService[] = [
  ...MAIN.services
    .filter((s) => s.href)
    .map((s) => ({ name: BOARD_LABEL[s.name]?.[0] ?? s.name, label: BOARD_LABEL[s.name]?.[1] ?? s.tech.join(" / "), href: s.href })),
  { name: "本站", label: "Jing's Lab", href: `${SITE.url}/` },
];

/** 项目栏目里的三张卡 */
const WORK = [
  {
    project: "诗云 · 中华诗词星图",
    name: "诗云",
    tag: "34 万首古诗，一片可以漫游的星空。",
    post: "/blog/shiyun-poetry-cloud/",
    open: "去看星空",
  },
  {
    project: "FitPiece 拼图游戏",
    name: "FitPiece",
    tag: "上传一张图，就能玩的拼图。",
    post: "/blog/building-fitpiece/",
    open: "开始拼图",
  },
  {
    project: "本站 Jing's Lab",
    name: "Jing's Lab",
    tag: "就是这个网站，从服务器到评论都自己搭。",
    post: "/blog/build-my-own-server/",
    open: "",
    status: `${SITE.url}/`,
  },
];

const isExternal = (href?: string) => !!href && href.startsWith("http");
const k = (i: number) => ({ "--k": i }) as React.CSSProperties;

function PaneHead({ title, lead, more }: { title: string; lead: string; more?: [string, string] }) {
  return (
    <header className="pane-head">
      <div>
        <h2 className="pane-title">{title}</h2>
        <p className="pane-lead">{lead}</p>
      </div>
      {more && (
        <Link href={more[0]} className="link-more">
          {more[1]}
        </Link>
      )}
    </header>
  );
}

export default function Home() {
  const posts = getAllPosts();
  const currentYear = String(new Date().getFullYear()); // 静态导出：按构建时的年份区分“已发生”和“计划中”
  const others = PROJECTS.filter((p) => !WORK.some((w) => w.project === p.name));

  /* ── 左侧名片（手机上是页面顶部） ── */
  const side = (
    <>
      <div className="side-id">
        <div className="side-avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar-320.webp" alt="靖淯茗的头像" width={84} height={84} />
        </div>
        <div>
          <h1 className="side-name">靖淯茗</h1>
          <p className="side-sub">计算机专业在读，在找 AI、Web 或数据库方向的实习。</p>
        </div>
      </div>
    </>
  );

  const foot = (
    <>
      <a href={EMAIL?.href} className="btn-primary side-cta">
        发邮件
      </a>
      <div className="side-links">
        <Link href="/resume/" className="link-more">简历</Link>
        <a href="/wechat-qr.jpg" target="_blank" rel="noreferrer" className="link-more">微信</a>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="link-more">GitHub</a>
      </div>
    </>
  );

  /* ── 栏目一：项目 ── */
  const work = (
    <>
      <PaneHead title="项目" lead="这些项目都部署在我自己的服务器上。" more={["/projects/", "全部项目"]} />
      <ServerBoard domain={MAIN.domain} host={MAIN.desc} services={BOARD} />
      <div className="pcards stagger">
        {WORK.map((w, i) => {
          const p = PROJECTS.find((x) => x.name === w.project);
          const cover = PROJECT_COVER[w.project];
          const external = isExternal(p?.preview);
          const status = external ? p!.preview : w.status;
          return (
            <article key={w.name} className="pcard" style={k(i)}>
              <div className="pcard-shot">
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    {...screenshot(cover, "(min-width: 1280px) 340px, (min-width: 768px) 30vw, 92vw")}
                    alt={`${w.name} 截图`}
                    loading="lazy"
                  />
                )}
              </div>
              <p className="pcard-cat">
                {PROJECT_CATEGORY[w.project]}
                {status && <LatencyBadge href={status} />}
              </p>
              <h3 className="pcard-name">{w.name}</h3>
              <p className="pcard-tag">{w.tag}</p>
              <div className="pcard-links">
                {external && (
                  <a href={p!.preview} target="_blank" rel="noreferrer" className="link-more">
                    {w.open}
                  </a>
                )}
                <Link href={w.post} className="link-more">读复盘</Link>
              </div>
            </article>
          );
        })}
      </div>
      {others.length > 0 && (
        <ul className="work-more">
          {others.map((p) => (
            <li key={p.name}>
              <span className="work-more-cat">{PROJECT_CATEGORY[p.name]}</span>
              <span className="work-more-name">{p.name}</span>
              <span className="work-more-tech">{p.tech.slice(0, 3).join(" · ")}</span>
              {isExternal(p.preview) ? (
                <a href={p.preview} target="_blank" rel="noreferrer" className="link-more">打开</a>
              ) : (
                <Link href="/projects/" className="link-more">详情</Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  /* ── 栏目二：博客 ── */
  const blog = (
    <>
      <PaneHead title="博客" lead="做项目踩过的坑，和课上的笔记。" more={["/blog/", "全部文章"]} />
      <ol className="post-list stagger">
        {posts.slice(0, 6).map((post, i) => {
          const [y, m, d] = post.date.split("-");
          const cover = POST_COVERS[post.slug];
          return (
            <li key={post.slug} style={k(i)}>
              <Link href={`/blog/${post.slug}/`} className="post-row">
                <time dateTime={post.date} className="post-date">
                  <b>
                    {parseInt(m)}月{parseInt(d)}日
                  </b>
                  <span>{y}</span>
                </time>
                <div className="min-w-0">
                  <p className="post-cat">
                    {post.category}
                    <span className="post-date-m"> · {formatDate(post.date)}</span>
                  </p>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-sum">{post.summary}</p>
                </div>
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img {...screenshot(cover, "128px")} alt="" loading="lazy" className="post-thumb" />
                ) : (
                  <span />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );

  /* ── 栏目三：关于（技能、时间线、联系方式都在这里） ── */
  const about = (
    <>
      <PaneHead title="关于" lead="2024 年开始读计算机，现在在找实习。" more={["/resume/", "完整简历"]} />
      <div className="about-grid">
        <div className="about-text">
          <p>做的东西都放在自己的服务器上，从 SSH、Docker 到 HTTPS，一步步自己搭起来。</p>
          <p>学过数据库、操作系统和数据结构。数据库课上做过一个学生管理系统，Java 加 MySQL。</p>
          <p>后来有了自己的云服务器，开始把做的东西放上去：诗云、FitPiece 拼图、图床、评论系统，还有这个博客。过程都记在博客里了。</p>
        </div>
        <dl className="about-facts">
          {PROFILE.map(([key, v]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 id="skills" className="pane-sub">技能</h3>
      <ul className="skill-grid stagger">
        {SKILLS.map((s, i) => {
          const score = LEVEL_SCORE[s.level] ?? 1;
          return (
            <li key={s.name} className="skill" style={k(i)}>
              <span className="skill-name">{s.name}</span>
              <span className="skill-level">
                <span className="meter" aria-hidden="true">
                  {[0, 1, 2].map((n) => (
                    <i key={n} className={n < score ? "on" : undefined} />
                  ))}
                </span>
                {s.level}
              </span>
              <span className="skill-desc">{s.desc}</span>
            </li>
          );
        })}
      </ul>

      <h3 id="path" className="pane-sub">时间线</h3>
      <ol className="tl-cards stagger">
        {TIMELINE.map((t, i) => {
          const now = t.year === currentYear;
          const done = t.year <= currentYear;
          return (
            <li key={t.year} className={`tl-card${now ? " ink" : ""}${done ? "" : " todo"}`} style={k(i)}>
              <p className="tl-year">
                {t.year}
                {now && <span className="tl-now">现在</span>}
                {!done && <span className="tl-plan">计划</span>}
              </p>
              <p className="tl-title">{t.title}</p>
              <ul>
                {t.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div id="contact" className="contact-card">
        <h3>联系我</h3>
        <p>实习机会、项目合作，或者看了哪篇文章想聊聊，都可以发邮件或加微信。</p>
        <div className="contact-actions">
          <a href={EMAIL?.href} className="btn-primary">发邮件</a>
          <a href="/wechat-qr.jpg" target="_blank" rel="noreferrer" className="link-more">微信二维码</a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="link-more">GitHub</a>
        </div>
        {EMAIL && <p className="contact-mail">{EMAIL.value}</p>}
      </div>
    </>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(STRUCTURED) }} />
      <HomeApp
        side={side}
        foot={foot}
        legal={
          <>
            <span>© 2026 靖淯茗</span>
            <a href="https://beian.miit.gov.cn/">津ICP备2026005852号-2</a>
          </>
        }
        tabs={[
          { id: "work", label: "项目", count: WORK.length + others.length, content: work },
          { id: "blog", label: "博客", count: posts.length, content: blog },
          { id: "about", label: "关于", content: about },
        ]}
      />
    </>
  );
}
