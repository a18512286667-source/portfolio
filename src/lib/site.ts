export const SITE = {
  name: "Jing's Lab",
  author: "靖淯茗",
  url: "http://192.144.167.228", // 备案后换成 https://fitpiece.top
  slogan: "Build · Learn · Share",
};

export const SKILLS = [
  { name: "Python", level: 80, desc: "数据处理、脚本与 AI 应用开发" },
  { name: "Java", level: 70, desc: "面向对象与课程项目开发" },
  { name: "MySQL", level: 75, desc: "数据库设计、SQL 与 JDBC" },
  { name: "Linux", level: 70, desc: "服务器部署、Shell 与 Docker" },
  { name: "JavaScript", level: 75, desc: "Web 与微信小程序开发" },
  { name: "TypeScript", level: 60, desc: "类型安全的工程化前端" },
  { name: "Next.js", level: 60, desc: "React 全栈与静态站点" },
  { name: "AI Tools", level: 85, desc: "Prompt 工程与 Agent 工作流" },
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
    desc: "Web 端拼图游戏，支持注册登录、上传图片自动切片生成拼图关卡。",
    tech: ["JavaScript", "CloudBase", "Canvas"],
    github: "",
    preview: "",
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
  { name: "GitHub", value: "github.com/yourname", href: "https://github.com/" },
  { name: "Email", value: "hello@fitpiece.top", href: "mailto:hello@fitpiece.top" },
  { name: "微信", value: "扫码添加（建设中）", href: "" },
  { name: "Telegram", value: "@yourname", href: "" },
];
