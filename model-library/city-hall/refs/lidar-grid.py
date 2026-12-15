# python3 -I lidar-grid.py: samples the 2022 Cook County LiDAR (ISGS DTM + DSM) on a 2 m grid over the City Hall-County
# Building block, in local metres about (-87.631668, 41.883847) (x east, z south), and writes lidar-grid.csv.
import math, csv, importlib.util
from concurrent.futures import ThreadPoolExecutor
spec = importlib.util.spec_from_file_location("lp", "/Users/stevevance/.claude/skills/cook-county-lidar/scripts/lidar_profile.py")
lp = importlib.util.module_from_spec(spec); spec.loader.exec_module(lp)
lon0, lat0 = -87.631668, 41.883847; k = 111320 * math.cos(math.radians(lat0))
pts = [(x, z) for z in range(-80, 81, 2) for x in range(-76, 77, 2)]
ll = [(lon0 + x / k, lat0 - z / 111070) for x, z in pts]
chunks = [ll[i:i + 80] for i in range(0, len(ll), 80)]
def run(arg):
    kind, ch = arg
    return lp.samples(kind, ch)
with ThreadPoolExecutor(8) as ex:
    dtm = sum(ex.map(run, [("DTM", c) for c in chunks]), [])
    dsm = sum(ex.map(run, [("DSM", c) for c in chunks]), [])
with open("lidar-grid.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["x", "z", "dtm_m", "dsm_m"])
    for (x, z), a, b in zip(pts, dtm, dsm): w.writerow([x, z, a, b])
print(len(pts), "points")
