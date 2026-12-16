"""Print the two LiDAR sections compactly in local metres about the dome centre (-87.60680, 41.86636)."""
import csv, math, os, sys
D = os.path.dirname(os.path.abspath(__file__))
LON0, LAT0 = -87.60680, 41.86636
K = 111320 * math.cos(math.radians(LAT0))
for name, axis in (("lidar-ew.csv", "x"), ("lidar-ns.csv", "z")):
    rows = list(csv.DictReader(open(os.path.join(D, name))))
    print(name, "(%s, dtm/dsm m NAVD88)" % axis)
    out = []
    for r in rows:
        x = (float(r["lon"]) - LON0) * K
        z = (LAT0 - float(r["lat"])) * 111070
        v = x if axis == "x" else z
        out.append("%.0f:%.1f/%.1f" % (v, float(r["dtm_m"]), float(r["dsm_m"])))
    for i in range(0, len(out), 10):
        print("  " + " ".join(out[i:i + 10]))
