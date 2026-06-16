export const SITE = {
  name: "Jing's Lab",
  author: "靖淯茗",
  url: "http://192.144.167.228", // 备案后换成 https://fitpiece.top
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
    preview: "",
    featured: true,
  },
  {
    name: "FitPiece 拼图游戏",
    desc: "Web 端拼图游戏：上传图片自动切片生成关卡，支持账号系统、自定义头像、公共图库与盲拼模式。自建 Node 后端，从注册登录到安全加固全部自己实现。",
    tech: ["JavaScript", "Node.js", "Canvas", "自托管"],
    github: "",
    preview: "/fitpiece/",
    featured: true,
  },
  {
    name: "学生管理系统",
    desc: "数据库课程项目：学生信息的增删改查、成绩统计与报表。",
    tech: ["Java", "MySQL", "JDBC"],
    github: "",
    preview: "",
    featured: true,
  },
  {
    name: "本站 Jing's Lab",
    desc: "你正在看的这个网站：博客 + 作品集 + 成长记录，自托管评论与图床。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Docker"],
    github: "",
    preview: "/",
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

export const CONTACTS = [
  {
    name: "Email",
    value: "jing.lab@163.com",
    href: "mailto:jing.lab@163.com",
  },
  { name: "微信", value: "鲤长青 · 点击查看二维码", href: "/wechat-qr.jpg" },
  { name: "GitHub", value: "建设中 · 即将上线", href: "" },
];
