#!/bin/bash
# v2: numbered contact sheets of the Commons photos (3 sheets of 6), into model-library/st-charles-air-line/refs/v2-sheets/
cd "$(dirname "$0")"
mkdir -p v2-sheets
i=0
for f in commons/*.jpg; do
  i=$((i+1)); n=$(printf %02d $i)
  echo "$n $(basename "$f") $(identify -format '%wx%h' "$f")"
  convert "$f" -resize 460x330 -gravity northwest -fill yellow -undercolor black -pointsize 28 -annotate +4+4 "$i" "v2-sheets/p$n.jpg"
done
montage v2-sheets/p0[1-6].jpg -tile 3x2 -geometry 460x330+4+4 v2-sheets/sheetA.jpg
montage v2-sheets/p0[7-9].jpg v2-sheets/p1[0-2].jpg -tile 3x2 -geometry 460x330+4+4 v2-sheets/sheetB.jpg
montage v2-sheets/p1[3-8].jpg -tile 3x2 -geometry 460x330+4+4 v2-sheets/sheetC.jpg
