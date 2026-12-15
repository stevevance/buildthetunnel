# Print a LiDAR CSV (from lidar_profile.py) as runs of DSM-above-DTM, every N rows.
#   python3 -I model-library/hub32-kedzie/refs/lidar-read.py file.csv [every]
import csv, sys
rows = list(csv.DictReader(open(sys.argv[1])))
every = int(sys.argv[2]) if len(sys.argv) > 2 else 2
g = sorted(float(r["dtm_m"]) for r in rows)
ground = g[len(g) // 2]
print("ground median %.2f m NAVD88" % ground)
for r in rows[::every]:
    d, t, s = float(r["dist_m"]), float(r["dtm_m"]), float(r["dsm_m"])
    print("%6.1f  %.5f,%.5f  dtm %+5.2f  dsm %+6.2f" % (d, float(r["lon"]), float(r["lat"]), t - ground, s - ground))
