#!/bin/bash
# v3: compose the numbered stills in model-library/st-charles-air-line/stills/ from the renders in v3-r2/ (tools/model-views-linux.mjs),
# each photo match with the photo on the left. Never overwrites v1 or v2 files.
#   bash model-library/st-charles-air-line/refs/v3-stills.sh
cd "$(dirname "$0")"
R=v3-r2 O=../../previews/st-charles-air-line C=commons
pair() { convert "$1" -resize x"$3" "$2" -resize x"$3" +append -resize 1400x "$4"; }
# 1: Steven's crop of the 2014 photo beside the same part of the v3 render (the 2014 match, cropped alike)
convert $R/m2014.png -crop 540x405+180+110 +repage $R/crop-steven.png
pair steven-photo-crop-2026-12-08.png $R/crop-steven.png 700 $O/v3-1-steven-crop-photo-and-v3.jpg
# 2-4: the three photo matches v2 made, photo | v3 (the 2014 render cropped to the photo's 3:2)
convert $R/m2014.png -crop 1350x900+125+0 +repage $R/crop-2014.png
pair $C/commons-2014-05-25-4500x3000-chicago-st-charles-air-line-bridge.jpg $R/crop-2014.png 600 $O/v3-2-match-2014.jpg
pair $C/commons-portal-view--looking-east----st--charles-air-line-bridge--spanning-sou.jpg $R/haer.png 600 $O/v3-3-match-haer-portal.jpg
pair $C/commons-b-oct-and-st--charles-air-line-bridges-from-canal-street--march-2019.jpg $R/canal.png 600 $O/v3-4-match-canal-2019.jpg
# 5-8: the counterweight and link close up, lowered from the river, both from Roosevelt Rd, the Air Line raised
convert $R/close.png -resize 1400x $O/v3-5-counterweight-and-link.jpg
convert $R/river.png -resize 1400x $O/v3-6-lowered-from-river.jpg
convert $R/roosevelt.png -resize 1400x $O/v3-7-both-from-roosevelt-rd.jpg
convert $R/raised.png -resize 1400x $O/v3-8-air-line-raised.jpg
ls $O | grep v3-
