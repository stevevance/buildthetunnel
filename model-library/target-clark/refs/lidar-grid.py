# Sample Cook County's 2022 LiDAR (ISGS DSM and DTM image services) on a grid over the Target block; writes lidar-grid.csv
import json, sys, urllib.request, urllib.parse, concurrent.futures as cf
LON0, LON1, LAT0, LAT1, STEP = -87.63185, -87.63035, 41.86735, 41.86900, 2.5
import math
KX = 111320 * math.cos(math.radians(41.868)); KY = 111070
nx = int((LON1 - LON0) * KX / STEP) + 1; ny = int((LAT1 - LAT0) * KY / STEP) + 1
pts = [(LON0 + i * STEP / KX, LAT1 - j * STEP / KY) for j in range(ny) for i in range(nx)]
def sample(svc, chunk):
    url = f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/getSamples"
    body = urllib.parse.urlencode({"geometry": json.dumps({"points": [list(p) for p in chunk], "spatialReference": {"wkid": 4326}}),
      "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
    for attempt in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(url, body), timeout=60))
            out = [None] * len(chunk)
            for s in r["samples"]:
                try: out[s["locationId"]] = float(s["value"]) * 0.3048006096
                except Exception: pass
            return out
        except Exception as e: err = e
    print("failed", err, file=sys.stderr); return [None] * len(chunk)
chunks = [pts[i:i + 80] for i in range(0, len(pts), 80)]
res = {}
with cf.ThreadPoolExecutor(8) as ex:
    for svc in ("IL_Cook_DSM_2022", "IL_Cook_DTM_2022"):
        res[svc] = [v for part in ex.map(lambda c: sample(svc, c), chunks) for v in part]
dsm, dtm = res["IL_Cook_DSM_2022"], res["IL_Cook_DTM_2022"]
with open("lidar-grid.csv", "w") as f:
    f.write("lon,lat,dsm_m,dtm_m\n")
    for p, a, b in zip(pts, dsm, dtm): f.write(f"{p[0]:.6f},{p[1]:.6f},{'' if a is None else round(a,2)},{'' if b is None else round(b,2)}\n")
print("grid", nx, "x", ny, "step", STEP, "m; lon0", LON0, "lat1 (north)", LAT1)
print("DSM - 170 m (NAVD88), every 5 m; rows north to south, columns west to east")
for j in range(0, ny, 2):
    print("%3d " % j + " ".join("%2d" % round(dsm[j * nx + i] - 170) if dsm[j * nx + i] is not None else " ." for i in range(0, nx, 2)))
print("DTM - 170 m, every 10 m")
for j in range(0, ny, 4):
    print("%3d " % j + " ".join("%4.1f" % (dtm[j * nx + i] - 170) if dtm[j * nx + i] is not None else "   ." for i in range(0, nx, 4)))
