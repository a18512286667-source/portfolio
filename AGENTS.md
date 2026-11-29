<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Jing's Lab 项目说明（给 AI 助手）

靖淯茗（站长）的个人网站 https://fitpiece.top/：博客、项目作品集、实验室、简历。Next.js 16 静态导出（`output: export`），部署到自己的服务器。

## 通用规则

- **用中文和站长交流。**
- 改代码前先读 `HANDOFF.md`，了解最近的改动和待办；改完在 `HANDOFF.md` 顶部追加一节：改了什么、怎么验证的、还有什么没做。
- 每次改完都要 `npm run build` 通过，再交付。
- **部署（`./deploy.sh`）、推送、删除文章都要站长明确同意**，不要自己决定。
- 不要读、改、提交 `admin/.password`，不要把密码、密钥写进仓库。

## 发博客

**发文章之前必须先读 [`docs/blog-publishing.md`](docs/blog-publishing.md)**，按里面的步骤做。最短流程：

1. `npm run pull:posts`（同步服务器上的文章；两边都改过会报冲突，交给站长）
2. 新建 `content/posts/<小写-连字符-文件名>.mdx`，按模板写 front matter 和正文
3. `npm run check:posts content/posts/<文件名>.mdx` → `npm run og`（Mac）→ `npm run build`
4. 提交，等站长同意后 `./deploy.sh`

## 目录速查

| 位置 | 内容 |
|---|---|
| `content/posts/` | 博客文章（`.mdx`） |
| `docs/blog-publishing.md` | 发博客的完整指南 |
| `src/lib/site.ts` | 个人信息、技能、项目、时间线、服务器与服务、简历配置 |
| `src/lib/posts.ts` | 文章读取、标签、相关文章、全文搜索文本 |
| `src/app/` | 页面：首页、`blog/`、`blog/tags/`、`projects/`、`lab/`、`resume/` |
| `scripts/check-posts.mjs` | 文章检查（`npm run check:posts`） |
| `scripts/og-images.mjs` | 生成分享卡片图（`npm run og`，需 macOS） |
| `scripts/optimize-images.mjs` | 截图转 WebP |
| `src/lib/brand.json` | 站点图标“J”的形状和颜色（唯一来源，导航标志也读它） |
| `scripts/icons.mjs` | 由 brand.json 生成全部图标（`npm run icons`） |
| `scripts/postbuild.mjs` | 构建后生成 RSS 与站点地图 |
| `scripts/pull-posts.mjs` | 和服务器同步文章（`npm run pull:posts`，`deploy.sh` 也用它） |
| `admin/` | 网页版发文后台（跑在服务器上，站长用） |
| `deploy.sh` | 一键部署（在站长电脑上运行） |

## 服务器

### 主服务器（在用）

| 项 | 值 |
|---|---|
| 用途 | 本站、诗云、FitPiece、图床、Twikoo 评论、发文后台 |
| 系统 | 腾讯云轻量，Ubuntu 22.04，2 核 2G |
| SSH | 站长电脑上的别名 `tencent` |
| 域名 | `fitpiece.top` 及子域名 `shiyun.` `game.` `img.` |
| 网站静态文件 | `~/www/blog/`（nginx:alpine 容器托管；`.well-known/` 是证书续期目录，别删） |
| 网站源码（含文章） | `~/portfolio/` |
| 评论 | Twikoo 容器，经 nginx `/twikoo/` 反代 |

### 第二台服务器（预留，待站长补充）

| 项 | 值 |
|---|---|
| 用途 | TODO |
| 系统 / 配置 | TODO |
| SSH 别名 | TODO |
| 域名 | TODO |
| 部署目录 | TODO |

站长配置好第二台后：

1. 补全上表。
2. 在 `src/lib/site.ts` 的 `SERVERS` 里填第二台的 `name` / `desc` / `domain`，把上面的服务加进 `services`。实验室页会自动显示，并做可达性检测；简历里“维护几台服务器”也会自动更新。
3. 如果有新的公开服务，按需加到 `PROJECTS`。

`site.ts` 里的内容会公开显示在网站上，**不要**把 IP、SSH 用户名、目录等运维信息写进去，这些只写在本文件。
