# Sample the 2022 Cook County LiDAR DSM on a 2 m grid over the Chicago Theatre (local metres about CENTRE, x east,
# z south) and print heights above the street grade (181.1 m NAVD88) as a text map; writes lidar-grid.csv.
import sys, math, csv
sys.path.insert(0, __import__("os").path.expanduser("~/.claude/skills/cook-county-lidar/scripts"))
from lidar_profile import samples
LON0, LAT0 = -87.6273, 41.88541
K = 111320 * math.cos(math.radians(LAT0))
G = 181.1
xs = [x for x in range(-40, 41, 2)]; zs = [z for z in range(-30, 31, 2)]
pts = [((LON0 + x / K), (LAT0 - z / 111070)) for z in zs for x in xs]
dsm = samples("DSM", pts)
with open("lidar-grid.csv", "w") as f:
    w = csv.writer(f); w.writerow(["x", "z", "lon", "lat", "dsm_above_grade_m"])
    for (lon, lat), v, i in zip(pts, dsm, range(len(pts))):
        w.writerow([xs[i % len(xs)], zs[i // len(xs)], round(lon, 7), round(lat, 7), None if v is None else round(v - G, 1)])
print("x:  " + " ".join(f"{x:>3}" for x in xs))
for j, z in enumerate(zs):
    row = dsm[j * len(xs):(j + 1) * len(xs)]
    print(f"{z:>3} " + " ".join("  ." if v is None or v - G < 1.5 else f"{v - G:3.0f}" for v in row))
