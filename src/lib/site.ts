export const SITE = {
  name: "Jing's Lab",
  author: "靖淯茗",
  url: "https://fitpiece.top",
  slogan: "Build · Learn · Share",
  ogImage: "/og-image.png", // 全局分享图
};

export type SkillLevel = "熟练" | "掌握" | "了解";

export const SKILLS: { name: string; level: SkillLevel; desc: string }[] = [
  { name: "Python", level: "熟练", desc: "数据处理、脚本与 AI 应用开发" },
  { name: "MySQL", level: "熟练", desc: "数据库设计、SQL 与 JDBC" },
  { name: "JavaScript", level: "熟练", desc: "Web 与微信小程序开发" },
  { name: "AI Tools", level: "熟练", desc: "Prompt 工程与 Agent 工作流" },
  { name: "Java", level: "掌握", desc: "面向对象与课程项目开发" },
  { name: "Linux", level: "掌握", desc: "服务器部署、Shell 与 Docker" },
  { name: "Next.js", level: "掌握", desc: "React 全栈与静态站点" },
  { name: "TypeScript", level: "了解", desc: "类型安全的工程化前端" },
];

export const PROJECTS = [
  {
    name: "AI 聊天回忆馆",
    desc: "基于大模型的微信小程序：和 AI 聊天，并把珍贵对话归档成可回看的回忆。",
    tech: ["微信小程序", "CloudBase", "DeepSeek API", "COS"],
    github: "",
    preview: "https://brain.fitpiece.top/",
    featured: true,
  },
  {
    name: "FitPiece 拼图游戏",
    desc: "Web 端拼图游戏：上传图片自动切片生成关卡，支持账号系统、自定义头像、公共图库与盲拼模式。自建 Node 后端，从注册登录到安全加固全部自己实现。",
    tech: ["JavaScript", "Node.js", "Canvas", "自托管"],
    github: "",
    preview: "https://game.fitpiece.top/",
    featured: true,
  },
  {
    name: "诗云 · 中华诗词星图",
    desc: "刘慈欣《诗云》意象的可视化复刻：34 万首古诗渲染成 3D 粒子星云，按朝代/作者/主题聚类，深空与宣纸双主题切换。",
    tech: ["Three.js", "Vite", "WebGL", "自托管"],
    github: "",
    preview: "https://shiyun.fitpiece.top/",
    featured: true,
  },
  {
    name: "本站 Jing's Lab",
    desc: "你正在看的这个网站：博客 + 作品集 + 成长记录，自托管 Twikoo 评论与图床，全程自己部署。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Docker"],
    github: "",
    preview: "/",
    featured: false,
  },
  {
    name: "学生管理系统",
    desc: "数据库课程项目：学生信息的增删改查、成绩统计与报表。",
    tech: ["Java", "MySQL", "JDBC"],
    github: "",
    preview: "",
    featured: false,
  },
];

export const TIMELINE = [
  {
    year: "2024",
    title: "进入大学",
    items: ["开始系统学习计算机科学", "第一行 Hello World"],
  },
  {
    year: "2025",
    title: "打基础",
    items: ["学习数据库系统", "学习操作系统", "数据结构与算法"],
  },
  {
    year: "2026",
    title: "动手做产品",
    items: ["AI 应用开发", "微信小程序上线", "拥有第一台云服务器"],
  },
  {
    year: "2027",
    title: "走向职场",
    items: ["实习与校招", "持续输出技术博客"],
  },
];

/** 博客文章封面图（按 slug；缺省回退占位图） */
export const POST_COVERS: Record<string, string> = {
  "couple-sites-project-notes": "/blog/couple-sites-project-notes/cover.webp",
  "shiyun-poetry-cloud": "/projects/shiyun.png",
  "building-fitpiece": "/projects/fitpiece.png",
  "build-my-own-server": "/projects/lab.png",
  "hello-world": "/projects/jingslab.png",
};

export const CONTACTS = [
  {
    name: "Email",
    value: "18512286667@163.com",
    href: "mailto:18512286667@163.com",
  },
  { name: "微信", value: "鲤长青 · 点击查看二维码", href: "/wechat-qr.jpg" },
];

/** 简历页（/resume）用到的补充信息；留空的字段不会显示 */
export const RESUME = {
  objective: "AI 应用 / Web 开发 / 数据库方向实习",
  education: {
    school: "", // TODO: 填写学校名称
    major: "计算机科学",
    degree: "本科在读",
    period: "2024 —",
    courses: ["数据库系统", "操作系统", "数据结构与算法"],
  },
  github: "https://github.com/a18512286667-source",
};

/** 服务器上跑着的服务（实验室页 /lab 展示） */
export interface LabService {
  name: string;
  desc: string;
  /** 公开地址；留空表示不对外（显示“仅内部使用”，也不做可达性检测） */
  href: string;
  tech: string[];
}

export interface LabServer {
  id: string;
  /** 实验室页上显示的名字 */
  name: string;
  /** 一句话说明：系统、部署方式等；留空不显示 */
  desc: string;
  /** 主域名，可留空 */
  domain: string;
  services: LabService[];
}

/**
 * 服务器列表。第二台目前是预留位：services 为空时，页面显示“准备中”。
 * 第二台配置好以后：填 name / desc / domain，并把服务加进 services 即可。
 * （服务器的 SSH、部署目录等运维信息记在 AGENTS.md 的「服务器」一节，不要写在这里——这里的内容会公开展示。）
 */
export const SERVERS: LabServer[] = [
  {
    id: "main",
    name: "主服务器",
    desc: "腾讯云轻量，Ubuntu 22.04，服务都用 Docker 部署。",
    domain: "fitpiece.top",
    services: [
      {
        name: "诗云 · 中华诗词星图",
        desc: "34 万首古诗做成 3D 星云，每个粒子是一首诗，按朝代/作者/主题聚类，深空与宣纸双主题。",
        href: "https://shiyun.fitpiece.top/",
        tech: ["Three.js", "Vite", "WebGL"],
      },
      {
        name: "FitPiece 拼图",
        desc: "上传任意图片生成拼图关卡的 Web 小游戏，自带账号系统与公共图库。",
        href: "https://game.fitpiece.top/",
        tech: ["Node.js", "Canvas"],
      },
      {
        name: "图床",
        desc: "EasyImage 自托管图床，博客配图都从这里来。",
        href: "https://img.fitpiece.top/",
        tech: ["Docker", "Nginx"],
      },
      {
        name: "Twikoo 评论",
        desc: "本站博客的评论后端，数据全在自己服务器上。",
        href: "",
        tech: ["Docker", "自托管"],
      },
      {
        name: "博客管理后台",
        desc: "自建轻量后台，浏览器里写 Markdown 一键发布，手机也能用。",
        href: "https://fitpiece.top/admin/",
        tech: ["Node.js", "Docker"],
      },
    ],
  },
  {
    id: "second",
    name: "第二台服务器",
    desc: "", // TODO: 配置好后填写，例如“阿里云 ECS，Debian 12”
    domain: "", // TODO: 例如 "xxx.fitpiece.top"
    services: [], // TODO: 部署了服务后按上面的格式添加
  },
];

/** 实验室页“最近在做” */
export const LAB_NOW = [
  "维护 fitpiece.top 的 HTTPS、子域名和自托管服务",
  "给诗云加更多名篇注释和赏析",
  "研究 AI Agent 工作流",
  "保持每周一篇博客",
];
