# From a lidar-grid CSV: per longitude column, the deck (cells where the DSM stands > 2.5 m over the DTM) inside each
# latitude window: centre latitude, width, median deck top (DSM) and ground (DTM) under it. Traces the Air Line and
# B&OCT viaducts over the yards, where OSM is missing or off.
#   python3 -I model-library/st-charles-air-line/refs/lidar-decks.py grid.csv lat0:lat1 [lat0:lat1 ...]
import csv, sys, statistics as st
from collections import defaultdict
wins = [tuple(map(float, w.split(":"))) for w in sys.argv[2:]]
cols = defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    if r["dsm_m"] in ("", "None") or r["dtm_m"] in ("", "None"):
        continue
    cols[float(r["lon"])].append((float(r["lat"]), float(r["dtm_m"]), float(r["dsm_m"])))
for lon in sorted(cols):
    out = []
    for a, b in wins:
        c = [p for p in cols[lon] if a <= p[0] < b and 2.5 < p[2] - p[1] and p[2] < 195]
        if len(c) < 2:
            out.append("        -                    ")
            continue
        out.append(f"{st.mean(p[0] for p in c):.5f} w{len(c)*3.3:4.0f} top {st.median(p[2] for p in c):5.1f} gnd {st.median(p[1] for p in c):5.1f}")
    print(f"{lon:.4f}  " + "  |  ".join(out))
