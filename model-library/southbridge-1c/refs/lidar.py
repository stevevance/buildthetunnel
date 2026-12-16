# Sample the 2022 Cook County LiDAR (ISGS DTM and DSM, US survey feet -> metres NAVD88) on a grid round the site:
#   python3 -I model-library/southbridge-1c/refs/lidar.py   (writes model-library/southbridge-1c/refs/lidar-grid.csv, prints a summary)
import json, os, urllib.parse, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
LON0, LAT0 = -87.62670, 41.85085
import math
KX = 111320 * math.cos(math.radians(LAT0)); KZ = 111070
FT = 1200 / 3937
pts = []
for j in range(-5, 6):          # z south, -30..30 m every 6 m (x and z local metres about the centre)
    for i in range(-5, 6):      # x east
        pts.append((i * 7.0, j * 6.0))
def sample(kind, chunk):
    geom = {"points": [[LON0 + x / KX, LAT0 - z / KZ] for x, z in chunk], "spatialReference": {"wkid": 4326}}
    body = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                   "returnFirstValueOnly": "true", "f": "json"}).encode()
    with urllib.request.urlopen(urllib.request.Request(SVC.format(kind), data=body), timeout=60) as r:
        d = json.load(r)
    out = {}
    for s in d.get("samples", []):
        try: out[s["locationId"]] = float(s["value"]) * FT
        except (ValueError, TypeError): pass
    return out
rows = []
for k in range(0, len(pts), 60):
    ch = pts[k:k + 60]
    dtm, dsm = sample("DTM", ch), sample("DSM", ch)
    for n, (x, z) in enumerate(ch):
        rows.append((x, z, dtm.get(n), dsm.get(n)))
with open(os.path.join(HERE, "lidar-grid.csv"), "w") as f:
    f.write("x,z,dtm_m,dsm_m\n")
    for r in rows: f.write(",".join("" if v is None else f"{v:.2f}" for v in r) + "\n")
print("DTM-DSM height grid (m above the median DTM), rows z -30..30 (north to south), cols x -35..35 (west to east)")
dt = sorted(r[2] for r in rows if r[2] is not None); med = dt[len(dt) // 2]
print("DTM median %.2f min %.2f max %.2f" % (med, dt[0], dt[-1]))
for j in range(11):
    print(" ".join("%5.1f" % ((r[3] or 0) - med) for r in rows[j * 11:(j + 1) * 11]))
print("DTM rows:")
for j in range(11):
    print(" ".join("%6.2f" % ((r[2] or 0)) for r in rows[j * 11:(j + 1) * 11]))
