# HANDOFF

## 2026-11-29 · 全站苹果风改版（Claude）

- 分支：`claude/blog-update-20261129`（基于 `main` @ `9208ce2`）
- Worktree：`/Users/qi/Documents/claude-work/portfolio-worktrees/blog-update-20261129`
- 发布：由 Codex 接手，本次**未部署、未推送**。

### 改了什么

视觉从“黑底荧光绿 + 终端/粒子”的极客风，改成 Apple 官网式的简洁风格：

- **全局设计令牌**（`src/app/globals.css`）
  - 浅色为主（白 `#fff` / 浅灰 `#f5f5f7` 交替分区），**跟随系统自动切换深色**（`prefers-color-scheme`），不再强制深色。
  - 主色改为苹果蓝 `#0071e3`（深色 `#0a84ff`），文字 `#1d1d1f` / 次要 `#6e6e73`。
  - 字体改用系统字体栈（SF Pro / 苹方 / 微软雅黑），**移除了 Google Fonts**（国内访问更快，不再依赖外网字体）。
  - 新增通用类：`.glass-nav`（毛玻璃导航）、`.btn-primary` / `.btn-secondary`（胶囊按钮）、`.link-more`（“了解更多 ›”链接）、`.tile`（28px 大圆角卡片）、`.text-gradient`（标题渐变字）。
  - 标题 `text-wrap: balance`；支持 `prefers-reduced-motion`。
  - 文章排版：代码块、引用、表格、图片改为大圆角、无描边。
- **导航与页脚**（`src/components/SiteShell.tsx`）
  - 48px 吸顶毛玻璃导航；移动端改为全屏大字菜单（路由变化自动收起，打开时锁定滚动）。
  - 页脚改为苹果式分栏：浏览 / 联系 / 订阅（RSS、站点地图）+ 版权行。
  - 删除粒子背景、鼠标光晕、四角边框、鼠标坐标显示。
- **首页**（`src/components/HomeClient.tsx`、`src/app/page.tsx`）
  - 居中 Hero：头像 + “Build. Learn. Share.”大标题（Share 渐变）+ 胶囊按钮。
  - 关于：左文右“设置列表”式资料卡。技能：三张图标卡。精选项目：苹果式产品卡（文字在上、截图在下）。最新文章：带封面卡片。历程：四列大号年份，当前年份渐变高亮并标“现在”（按构建年份计算）。联系：大标题 + 按钮。
- **博客列表**（`src/app/blog/page.tsx`、`BlogList.tsx`）：居中标题、圆角搜索框、胶囊分类筛选、头条大卡 + 网格卡片；无封面文章按分类显示渐变占位图。
- **文章页**（`src/app/blog/[slug]/page.tsx`、`PostToc.tsx`、`PostProgressBar.tsx`、`Twikoo.tsx`）：面包屑、头像作者行、圆角封面、圆角标签/作者卡/上下篇；目录与进度条改为苹果蓝。
- **项目页**（`src/app/projects/page.tsx`）、**实验室**（`src/app/lab/page.tsx`）、**404**（`src/app/not-found.tsx`）统一新风格。实验室页新增数字统计条（服务数 / 服务器数 / 在做事项数）。
- 新增 `src/components/projectMeta.tsx`：首页与项目页共用的项目分类、封面和无封面占位图。
- 删除未被引用的旧组件：`Particles.tsx`、`ThemeToggle.tsx`、`PostCard.tsx`。
- 顺手修掉了原有的 ESLint 报错（`main` 上 8 个 error → 现在 0）。

内容数据（`src/lib/site.ts`、文章、联系方式）**没有改动**。

### 验证结果

- `npm run build`：通过，14 个页面静态导出成功，`rss.xml` + `sitemap.xml` 已生成（6 篇文章）。
- `npx eslint src`：0 error / 0 warning；`npx tsc --noEmit`：通过。
- 本地预览（`next dev` + 构建产物 `out/` 静态服务）用 Chrome 无头截图检查：
  - 首页 / 博客 / 文章 / 项目 / 实验室 / 404 在 1440px 桌面浅色下正常；首页、博客、文章在深色模式和 390px 手机宽度下正常。
  - 所有页面无横向滚动、无 JS 运行时错误。
  - 移动端菜单可打开，点击链接后跳转并自动收起。
  - 未知路径返回 404 页面。
- 本地文章页控制台会出现 `/twikoo/` 404：本地没有评论后端，属正常现象，线上由 nginx 反代。

### 待办 / 注意

- [ ] **Codex 发布**：构建产物在 `out/`，按原流程 `./deploy.sh` 部署即可，无需改服务器配置。
- [ ] 线上发布后用手机实际看一遍（尤其是 iOS Safari 的毛玻璃导航和深色模式）。
- [ ] Twikoo 评论框是第三方样式，浅色下可用；如需完全统一风格，可再覆盖它的 CSS（本次未改）。
- [ ] “AI 聊天回忆馆”“学生管理系统”没有截图，目前用渐变占位图；有截图后放到 `public/projects/` 并在 `src/components/projectMeta.tsx` 的 `PROJECT_COVER` 里登记。
- [ ] 首页时间线“现在”按**构建时年份**高亮，跨年后需要重新构建一次。
- [ ] README 里线上地址仍写的是 IP（`192.144.167.228`），与现状不符，可顺手更新（本次未改）。
- 本地开发注意：worktree 里需要真实的 `node_modules`（`npm ci`）。Turbopack 不接受指向项目外的 `node_modules` 软链接。
