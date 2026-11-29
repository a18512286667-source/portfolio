#!/bin/bash
# 构建并发布到腾讯云服务器
set -e
cd "$(dirname "$0")"

echo "==> 合并服务器上的文章（只改了一边的自动合并；两边都改过会停下，见 docs/blog-publishing.md）..."
node scripts/pull-posts.mjs

echo "==> 构建站点..."
npm run build

echo "==> 同步到服务器..."
# 排除 .well-known：Let's Encrypt 证书续期校验目录，不能被 --delete 清掉
rsync -az --delete --exclude='.well-known' out/ tencent:~/www/blog/

# 统一权限：目录 755 / 文件 644，避免本地怪权限导致 nginx 容器无法读取（403）
echo "==> 修正权限..."
ssh tencent 'find ~/www/blog -path ~/www/blog/.well-known -prune -o -type d -exec chmod 755 {} \; ; find ~/www/blog -path ~/www/blog/.well-known -prune -o -type f -exec chmod 644 {} \;'

echo "==> 同步源码到服务器..."
rsync -az --delete \
  --exclude='.next' --exclude='node_modules' --exclude='out' --exclude='.git' \
  --exclude='.deploy-backup' --exclude='.deploy-state' \
  . tencent:~/portfolio/

# 本地文章已上传，现在本地 = 服务器，记下同步基线（下次判断“谁改过”用）
node scripts/pull-posts.mjs --record

echo "==> 发布完成: https://fitpiece.top/"
