#!/bin/bash
# 构建并发布到腾讯云服务器
set -e
cd "$(dirname "$0")"

echo "==> 构建站点..."
npm run build

echo "==> 同步到服务器..."
rsync -az --delete out/ tencent:~/www/blog/

echo "==> 发布完成: http://192.144.167.228/"
