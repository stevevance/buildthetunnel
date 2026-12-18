# Fine (0.5 m) LiDAR DSM sample in front of the State St facade: the marquee and the blade sign. Heights above 181.1 m.
import sys, math, os
sys.path.insert(0, os.path.expanduser("~/.claude/skills/cook-county-lidar/scripts"))
from lidar_profile import samples
LON0, LAT0 = -87.6273, 41.88541
K = 111320 * math.cos(math.radians(LAT0)); G = 181.1
xs = [-43 + 0.5 * i for i in range(21)]; zs = [5 + 1.0 * j for j in range(22)]
pts = [((LON0 + x / K), (LAT0 - z / 111070)) for z in zs for x in xs]
d = []
for i in range(0, len(pts), 80): d += samples("DSM", pts[i:i + 80])
print("x:   " + " ".join(f"{x:>4.0f}" if x == int(x) else "    " for x in xs))
for j, z in enumerate(zs):
    print(f"{z:>4.0f} " + " ".join("   ." if v is None or v - G < 1 else f"{v - G:4.0f}" for v in d[j * len(xs):(j + 1) * len(xs)]))
