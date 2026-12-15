# From a lidar-grid CSV: per longitude column, the bare-earth ridge (highest DTM in the strip, its latitude and width
# above base+2 m) and the surface (DSM) at the same place: traces an embankment (DTM high) or viaduct (DSM high only).
#   python3 -I model-library/st-charles-air-line/refs/lidar-ridge.py grid.csv lat_lo lat_hi
import csv, sys
from collections import defaultdict
lo, hi = float(sys.argv[2]), float(sys.argv[3])
cols = defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    la = float(r["lat"])
    if not lo <= la <= hi or r["dsm_m"] in ("", "None") or r["dtm_m"] in ("", "None"):
        continue
    cols[float(r["lon"])].append((la, float(r["dtm_m"]), float(r["dsm_m"])))
for lon in sorted(cols):
    c = sorted(cols[lon])
    base = sorted(p[1] for p in c)[len(c) // 5]
    top = max(c, key=lambda p: p[1])
    wide = [p for p in c if p[1] > base + 2]
    # surface band: where DSM is 4-12 m over the base (decks, trains), not towers
    band = [p for p in c if 4 < p[2] - base < 12 and p[2] - p[1] > 3]
    b = f"deck? {band[0][0]:.5f}-{band[-1][0]:.5f} dsm {sorted(p[2] for p in band)[len(band)//2]-base:+.1f}" if band else ""
    w = f"{wide[0][0]:.5f}-{wide[-1][0]:.5f}" if wide else "-"
    print(f"{lon:.4f} base {base:.1f} ridge {top[0]:.5f} dtm {top[1]-base:+.1f} dsm {top[2]-base:+.1f} fill {w} | {b}")
