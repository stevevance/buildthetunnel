#!/bin/sh
# sh refs/uchicago-cancer-pavilion/fetch.sh: downloads the Chicago YIMBY renderings (CannonDesign) and construction
# photos into refs/uchicago-cancer-pavilion/private/ (not openly licensed; used for shape, pattern and materials only)
D=refs/uchicago-cancer-pavilion/private
for i in 01 02 03 04 05 06; do
  curl -sfL -A "Mozilla/5.0" -o $D/UCHI-Cancer-$i.png https://chicagoyimby.com/wp-content/uploads/2023/03/UCHI-Cancer-$i.png || rm -f $D/UCHI-Cancer-$i.png
done
for i in 01 03 08 15 22 30; do
  curl -sfL -A "Mozilla/5.0" -o $D/yimby-2025-05-$i.jpg https://chicagoyimby.com/wp-content/uploads/2025/05/abbvie-foundation-cancer-pavilion-$i.jpg || rm -f $D/yimby-2025-05-$i.jpg
done
ls -la $D
