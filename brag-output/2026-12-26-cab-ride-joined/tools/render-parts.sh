#!/bin/sh
# The joined ride's parts, one at a time (the Mac hasn't the memory for two). sh tools/render-parts.sh [south rise main evanston] ; SIZE=1080 and DRAFT= for a finished one
# (rise: the climb out of the cab at 63rd St, drawn by the Rogers Park film as the 7.9 s before its 0:00; tools/join.mjs)
cd "$(dirname "$0")/.." && P="$PWD/parts" && mkdir -p "$P"
for k in ${@:-south rise main evanston}; do
  span=; case $k in south) d=2026-12-24-cab-ride-south-chicago;; main) d=2026-11-24-cab-ride-hyde-rogers;; rise) d=2026-11-24-cab-ride-hyde-rogers; span="--start -7.9 --end 0";; evanston) d=2026-12-26-cab-ride-evanston;; esac
  (cd "../$d" && node tools/direct-render.mjs --joined $span --size "${SIZE:-720}" ${DRAFT---draft} --output "$P/$k.mp4") || exit 1
done
echo ALL DONE
