# Sample the 2022 Cook County LiDAR (ISGS DSM and DTM) on a 6 m grid over Roosevelt Collection, round the module's centre.
#   python3 model-library/roosevelt-collection/refs/generator/lidar_grid.py > model-library/roosevelt-collection/refs/lidar-grid.txt
import json, math, urllib.request, urllib.parse, concurrent.futures as cf
C = (-87.63262, 41.8687); KX = 111320 * math.cos(math.radians(C[1])); KZ = 111070; FT = 0.3048006096
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
xs = list(range(-78, 85, 6)); zs = list(range(-138, 160, 6))
pts = [(x, z) for z in zs for x in xs]
def ll(x, z): return (C[0] + x / KX, C[1] - z / KZ)
def call(svc, chunk):
    g = {"points": [list(ll(x, z)) for x, z in chunk], "spatialReference": {"wkid": 4326}}
    data = urllib.parse.urlencode({"geometry": json.dumps(g), "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
    r = json.load(urllib.request.urlopen(SVC % svc, data, timeout=60))
    out = [None] * len(chunk)
    for s in r.get("samples", []):
        try: out[s["locationId"]] = float(s["value"]) * FT
        except Exception: pass
    return out
chunks = [pts[i:i + 80] for i in range(0, len(pts), 80)]
res = {}
with cf.ThreadPoolExecutor(8) as ex:
    for svc in ("DSM", "DTM"):
        res[svc] = sum(ex.map(lambda c: call(svc, c), chunks), [])
dsm = dict(zip(pts, res["DSM"])); dtm = dict(zip(pts, res["DTM"]))
street = sorted(v for (x, z), v in dtm.items() if v and (z >= 150 or x <= -72))
G0 = street[len(street) // 2]
print(f"G0 (median DTM on Roosevelt and Wells) = {G0:.2f} m NAVD88")
with open("model-library/roosevelt-collection/refs/lidar-grid.csv", "w") as f:
    f.write("x,z,dsm,dtm\n")
    for p in pts: f.write(f"{p[0]},{p[1]},{dsm[p]},{dtm[p]}\n")
for name, src in (("DSM - G0", dsm), ("DTM - G0", dtm)):
    print(name, "(rows z, cols x =", xs[0], "..", xs[-1], "step 6)")
    for z in zs:
        print(f"{z:5d} " + "".join(f"{round(src[(x, z)] - G0):3d}" if src[(x, z)] is not None else "  ." for x in xs))
