#!/bin/sh
# 啟動萊茵鋼琴 Astro dev server
# 用法：sh start.sh  或  ./start.sh

set -eu

cd "$(dirname "$0")"

# 1. 沒裝過 node_modules 就先裝
if [ ! -d node_modules ]; then
  echo "[start] installing dependencies…"
  npm install
fi

# 2. 起 dev server
echo "[start] launching Astro dev server on http://localhost:4321"
exec npm run dev
