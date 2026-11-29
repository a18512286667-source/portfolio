# Jing's Lab — 个人博客与作品集

靖淯茗的个人网站：技术博客 + 项目作品集 + 成长记录。

线上地址：http://192.144.167.228/ （备案后切换为 https://fitpiece.top）

## 技术栈

- **Next.js 16**（App Router，静态导出 `output: export`）
- **TypeScript** + **Tailwind CSS v4** + **Framer Motion**
- **MDX** 博客（next-mdx-remote + shiki 代码高亮 + rehype-slug 目录锚点）
- **Fuse.js** 客户端全文搜索
- **Twikoo** 自托管评论（服务器 Docker 容器，经 nginx `/twikoo/` 反代）
- 构建后自动生成 **RSS**（/rss.xml）与 **Sitemap**（/sitemap.xml）

## 目录结构

```
content/posts/        # 博客文章（.mdx），写完即发
src/app/              # 页面：首页 / blog / projects / lab
src/components/       # Header、Footer、粒子背景、滚动动画、评论等
src/lib/site.ts       # 个人信息、技能、项目、时间线数据（改这里）
src/lib/posts.ts      # 文章读取与目录提取
scripts/postbuild.mjs # RSS + Sitemap 生成
```

## 写文章

在 `content/posts/` 新建 `xxx.mdx`：

```mdx
---
title: "标题"
date: "2026-06-12"
summary: "一句话摘要"
category: "AI"        # AI / 数据库 / 操作系统 / Web开发 / 学习笔记 / 生活
tags: ["标签1", "标签2"]
---

正文 Markdown……
```

注意：`date` 晚于当天的文章不会发布（预留定时发布能力）。

可选字段：`updated: "2026-07-01"`（修改过文章时填写，用于站点地图和搜索引擎）。

发文前先检查一遍（文件名、字段、分类、MDX 语法等）：

```bash
npm run check:posts
```

发文后建议在 Mac 上运行一次，生成这篇文章的分享卡片图（依赖苹方字体），并把 `public/og/` 下的新图片一起提交：

```bash
npm run og
```

让 AI 帮忙发文时，它会按 `docs/blog-publishing.md` 的流程来做（`AGENTS.md` 里有指引）。

没运行也不影响构建，分享时会自动用全站的分享图。

新增项目截图后，运行 `node scripts/optimize-images.mjs` 生成 WebP，并在 `src/lib/images.ts` 里登记尺寸。

## 站点图标

图标是蓝色圆角方块里的字母 J，形状和颜色都定义在 `src/lib/brand.json`。改完运行：

```bash
npm run icons
```

会重新生成浏览器图标（`src/app/icon.svg`、`favicon.ico`）、iPhone 主屏幕图标（`apple-icon.png`）和安卓图标（`public/icon-*.png`）。导航左上角的标志直接读同一份配置；分享卡片里的小图标需要再运行一次 `npm run og`。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
```

## 部署

```bash
./deploy.sh      # next build + rsync 到服务器 ~/www/blog/
```

服务器端：nginx:alpine 容器托管静态文件（80 端口），同一 docker 网络里的
twikoo 容器提供评论后端。nginx 配置备份在 blog 仓库 `server/blog.conf`。

## 域名切换（备案通过后）

1. `src/lib/site.ts` 改 `SITE.url`，`deploy.sh` 与本 README 改地址
2. 构建时带 `SITE_URL=https://fitpiece.top`（RSS/Sitemap 用）
3. 服务器加 Caddy 或 nginx 证书配置，启用 HTTPS
