#!/usr/bin/env bash
# Render the web page's two 360 views at Chicago/Halsted (tunnel.stevevance.net/cabride/pano/) from the film's scene, as
# tiles of 1024 px at three levels of detail (2048, 4096 and 8192 px faces), with the hotspots' directions from
# cabride/data/places.json. The tiles are served from R2 (see media-worker/), not git: upload them with tools/upload-panos.sh.
# Then the wards' boundaries seen from each (tools/web-wards.py, for the page's "Ward boundaries" switch).
# The times and the platform's position come from the film itself (tools/stills.mjs info:), so they follow its timing:
#   hero:     from the hero shot's own camera at the page's pause, a quarter second before the top of its pull-up
#             (app.js PAUSE_AT, film.hero.pullTo - 0.25; 222.11 s on 2026-11-28), 380 m up
#   erie:     120 m above Halsted and Erie (Steven, 2026-12-08: "another camera spot ... above the halsted/erie
#             intersection. this way the user can better see the station and the portal"), at the hero's time, facing
#             between the station and the north portal
#   platform: on the platform beside the middle of the train's last car (7.3 m left of the line, eye height), 0.7 s after
#             the train stops at Chicago/Halsted, as v9's was (2026-11-28: d 15393, 209.56 s)
# Run from the film's folder: tools/web-panos.sh  (about 5 minutes on the Mac)
# PLATFORM_BLENDER=1: the platform view is rendered in Blender Cycles instead (tools/blender-pano.py; the scene exported as
#   a GLB by cubemap.mjs --glb, rendered as six faces, then tiled by cubemap.mjs --from-faces). It renders one set of faces
#   at BLENDER_SIZE (default 4096; BLENDER_SAMPLES, default 128) and tiles the 2048 and 4096 levels from it (and 8192 only
#   when BLENDER_SIZE is 8192, an overnight render). BLENDER (default blender) is the Blender to run.
set -euo pipefail
cd "$(dirname "$0")/.."
PAGE=../../cabride
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
info=$(node tools/stills.mjs "$tmp" info:pullTo,arrivals,stations,train | tail -1)
read -r HERO_T PLAT_T PLAT_D <<< "$(node -e '
  const i = JSON.parse(process.argv[1]), ch = "Chicago/Halsted", tr = i.train;
  const s = i.stations.find((x) => x.name === ch), a = i.arrivals.find((x) => x.name === ch);
  if (!s || !a) throw new Error("no " + ch + " in the film");
  console.log((i.pullTo - 0.25).toFixed(2), (a.t + 0.7).toFixed(2), Math.round(s.stop + tr.nose - tr.length + tr.cars.at(-1) / 2));' "$info")"
echo "hero at $HERO_T s; platform at $PLAT_T s, d $PLAT_D"
for view in hero erie platform; do
  out="$PAGE/pano/chicago-halsted-$view"
  rm -rf "$out"
  case $view in
    hero) args=(--t "$HERO_T" --shot 2) ;;
    erie) args=(--t "$HERO_T" --shot 2 --at ll:-87.64767,41.8939,120 --face -87.6462,41.8948,0) ;;
    platform) args=(--t "$PLAT_T" --shot 2 --at "$PLAT_D,-7.3,2.7") ;;   # (on the west platform: the X1 keeps left)
  esac   # (on the west platform: the X1 keeps left)
  if [ "$view" = platform ] && [ "${PLATFORM_BLENDER:-0}" = 1 ]; then
    bsize=${BLENDER_SIZE:-4096}; work="$tmp/blender"; mkdir -p "$work"
    node tools/cubemap.mjs "$work" "${args[@]}" --glb "$work/scene.glb" | grep -E "MB"
    "${BLENDER:-blender}" -b -P tools/blender-pano.py -- "$work/scene.glb" "$work/scene.json" "$work/faces" \
      --size "$bsize" --samples "${BLENDER_SAMPLES:-128}" | grep -E "^(face|done|imported)"
    for level in "2048 2" "4096 4" "8192 8"; do
      read -r size tiles <<< "$level"
      [ "$size" -le "$bsize" ] || continue
      node tools/cubemap.mjs "$out" "${args[@]}" --from-faces "$work/faces" --size "$size" --tiles "$tiles" --targets "$PAGE/data/places.json" | grep -E "tiles in"
    done
    continue
  fi
  for level in "2048 2" "4096 4" "8192 8"; do
    read -r size tiles <<< "$level"
    node tools/cubemap.mjs "$out" "${args[@]}" --size "$size" --tiles "$tiles" --ss 2 --targets "$PAGE/data/places.json" | grep -E "tiles in"
  done
done
# the wards' boundaries as seen from each view's camera (cabride/data/wards.json)
python3 tools/web-wards.py
