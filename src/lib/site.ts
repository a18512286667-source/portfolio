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
