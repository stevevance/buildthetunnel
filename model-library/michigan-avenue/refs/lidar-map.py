# python3 -I lidar-map.py <lidar-grid.csv>: one text map per building, north up, east right, 3 m cells; each character is
# the DSM height above the sidewalk in 3 m steps, base 36 (0-9 then a-z: 'a' = 30 m, 'r' = 81 m, 'z' = 105 m+).
import csv, sys
from collections import defaultdict
B = defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    B[r["building"]].append((float(r["lon"]), float(r["lat"]), float(r["dsm_m"]) - float(r["ground_m"])))
A = "0123456789abcdefghijklmnopqrstuvwxyz"
for name, pts in B.items():
    lats = sorted({p[1] for p in pts}, reverse=True); lons = sorted({p[0] for p in pts})
    d = {(p[0], p[1]): p[2] for p in pts}
    print(f"{name}  W {lons[0]:.6f} .. E {lons[-1]:.6f}, N {lats[0]:.6f} .. S {lats[-1]:.6f}")
    for la in lats:
        print("  " + "".join(A[max(0, min(35, int(d[(lo, la)] // 3)))] if (lo, la) in d else " " for lo in lons))
