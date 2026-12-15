# From lidar-grid.csv: for each longitude column, the latitude runs where the surface (DSM) stands well above the
# column's low ground, with their DSM and DTM medians: the raised lines (embankments, viaducts) crossing that column.
#   python3 -I model-library/st-charles-air-line/refs/lidar-strips.py lidar-grid.csv [every]
import csv, sys, statistics as st
from collections import defaultdict
cols = defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    if r["dsm_m"] in ("", "None") or r["dtm_m"] in ("", "None"):
        continue
    cols[float(r["lon"])].append((float(r["lat"]), float(r["dtm_m"]), float(r["dsm_m"])))
every = int(sys.argv[2]) if len(sys.argv) > 2 else 1
for k, lon in enumerate(sorted(cols)):
    if k % every:
        continue
    c = sorted(cols[lon])
    base = sorted(p[1] for p in c)[len(c) // 5]  # 20th percentile of bare earth
    runs, cur = [], []
    for p in c:
        if p[2] - base > 4.0:
            cur.append(p)
        elif cur:
            runs.append(cur); cur = []
    if cur:
        runs.append(cur)
    txt = []
    for r in runs:
        if len(r) < 2:
            continue
        txt.append(f"{r[0][0]:.5f}-{r[-1][0]:.5f} dsm {st.median(p[2] for p in r)-base:+.1f} dtm {st.median(p[1] for p in r)-base:+.1f}")
    print(f"{lon:.4f} base {base:.1f}: " + " | ".join(txt))
