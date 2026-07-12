#!/bin/bash
# 在服务器上执行：重新构建并更新静态文件
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WWW="${WWW_DIR:-$HOME/www/blog}"

echo "==> 构建站点..."
cd "$ROOT"
npm run build

echo "==> 更新静态文件..."
# node:20 容器内无 rsync，用 cp 覆盖（旧哈希文件不会被 html 引用，无害）
cp -r out/. "$WWW/"

echo "==> 修正权限..."
find "$WWW" -type d -exec chmod 755 {} \;
find "$WWW" -type f -exec chmod 644 {} \;

echo "==> 发布完成: http://192.144.167.228/"
