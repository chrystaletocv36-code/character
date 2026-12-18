#!/usr/bin/env bash
# 生成离线国内版 / Build the offline package.
# 用法 Usage: ./build-offline.sh /path/to/katex-0.16.9/package
set -euo pipefail
KATEX="${1:?需要 KaTeX 0.16.9 的 package 目录（npm pack katex@0.16.9）}"
cd "$(dirname "$0")"
OUT=../study-plan-offline
rm -rf "$OUT" && mkdir -p "$OUT/katex/contrib" "$OUT/katex/fonts"
cp app.js data-*.js "$OUT/"
cp "$KATEX/dist/katex.min.js" "$KATEX/dist/katex.min.css" "$OUT/katex/"
cp "$KATEX/dist/contrib/auto-render.min.js" "$OUT/katex/contrib/"
cp "$KATEX/dist/fonts/"*.woff2 "$OUT/katex/fonts/"
cp "$KATEX/LICENSE" "$OUT/katex/LICENSE" 2>/dev/null || true
# 去掉 Google 字体（国内加载不了，会拖慢打开），KaTeX 改为本地文件
sed -e '/fonts.googleapis.com/d' \
    -e 's#https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/#katex/#g' \
    -e 's#<title>数学B与物理1A学习计划</title>#<title>数学B与物理1A学习计划（离线版）</title>#' \
    index.html > "$OUT/index.html"
cat > "$OUT/使用说明.txt" <<'TXT'
数学 B 与物理 1A 学习计划 · 离线国内版

1. 解压整个文件夹（不要只拿出 index.html，其他文件都要在同一个文件夹里）。
2. 用 Chrome、Edge 或 Safari 双击打开 index.html。
3. 不需要网络、不需要 VPN、不需要登录 Claude。公式显示组件已经打包在 katex 文件夹里。
4. 学习进度保存在这台电脑的这个浏览器里：
   - 换电脑、换浏览器、清除浏览器数据都会丢失进度；
   - 不要用无痕 / 隐私模式打开；
   - 也不要移动或重命名这个文件夹，否则浏览器可能把它当成新页面，进度不见。
5. 单元里的“网上资源”需要联网；标着“需要 VPN”的在国内通常打不开，请用下面的 B 站 / 中国大学MOOC 链接。

Offline edition: unzip the whole folder and open index.html in Chrome, Edge or Safari.
No internet, VPN or Claude login is needed. Progress is stored in this browser on this computer only.
TXT
cd .. && rm -f study-plan-offline.zip && python3 -c "
import zipfile,os
z=zipfile.ZipFile('study-plan-offline.zip','w',zipfile.ZIP_DEFLATED)
for r,d,f in os.walk('study-plan-offline'):
  for n in f: z.write(os.path.join(r,n))
z.close()"
echo "done: $(du -h study-plan-offline.zip | cut -f1)"
