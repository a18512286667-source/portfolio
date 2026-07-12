#!/bin/bash
# 构建并发布到腾讯云服务器
set -e
cd "$(dirname "$0")"

echo "==> 拉取服务器上的最新文章..."
rsync -az tencent:~/portfolio/content/posts/ content/posts/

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
  . tencent:~/portfolio/

echo "==> 发布完成: https://fitpiece.top/"
