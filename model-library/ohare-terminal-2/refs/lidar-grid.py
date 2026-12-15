# Sample the 2022 Cook County LiDAR (ISGS DSM and DTM) on a grid over Terminal 2, in local metres about the model's
# centre, and write lidar-grid.csv (x, z, lon, lat, dtm_m, dsm_m) and lidar-grid.png (DSM above 197.7 m NAVD88).
#   python3 -I lidar-grid.py <out-dir> [step_m] [x0 x1 z0 z1] [--svc DSM_2022|DEM_2018]
import json, math, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

C = (-87.9060, 41.9755)
K0 = 111320 * math.cos(math.radians(C[1]))
FT = 0.3048006096
BASE = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}/ImageServer/getSamples"
args = sys.argv[1:]
svc = "DSM_2022"
if "--svc" in args:
    i = args.index("--svc"); svc = args[i + 1]; del args[i:i + 2]
out = args[0]; step = float(args[1]) if len(args) > 1 else 10
x0, x1, z0, z1 = map(float, args[2:6]) if len(args) > 5 else (-280, 200, -215, 300)

def sample(name, pts):
    body = urllib.parse.urlencode({"geometry": json.dumps({"points": pts, "spatialReference": {"wkid": 4326}}),
        "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(BASE.format(name), body), timeout=60))
            v = [None] * len(pts)
            for s in r.get("samples", []):
                try: v[s["locationId"]] = float(s["value"]) * FT
                except (ValueError, KeyError): pass
            return v
        except Exception as e:
            err = e
    print("failed", name, err); return [None] * len(pts)

xs = [x0 + i * step for i in range(int((x1 - x0) / step) + 1)]
zs = [z0 + j * step for j in range(int((z1 - z0) / step) + 1)]
grid = [(x, z) for z in zs for x in xs]
ll = [[C[0] + x / K0, C[1] - z / 111070] for x, z in grid]
chunks = [ll[i:i + 80] for i in range(0, len(ll), 80)]
with ThreadPoolExecutor(6) as ex:
    dsm = sum(ex.map(lambda c: sample(svc, c), chunks), [])
    dtm = sum(ex.map(lambda c: sample("DTM_2022", c), chunks), [])
tag = "" if svc == "DSM_2022" else "-" + svc.lower()
with open(f"{out}/lidar-grid{tag}.csv", "w") as f:
    f.write("x,z,lon,lat,dtm_m,dsm_m\n")
    for (x, z), (lo, la), a, b in zip(grid, ll, dtm, dsm):
        f.write(f"{x},{z},{lo:.7f},{la:.7f},{a if a is None else round(a, 2)},{b if b is None else round(b, 2)}\n")
img = Image.new("RGB", (len(xs), len(zs)))
for k, ((x, z), h) in enumerate(zip(grid, dsm)):
    v = 0 if h is None else max(0, min(255, int((h - 197.7) * 8)))
    img.putpixel((k % len(xs), k // len(xs)), (v, v, v) if h is not None else (255, 0, 0))
img.resize((len(xs) * 3, len(zs) * 3), Image.NEAREST).save(f"{out}/lidar-grid{tag}.png")
g = [v for v in dtm if v is not None]
print("points", len(grid), "DTM median", round(sorted(g)[len(g) // 2], 2), "min", round(min(g), 2), "max", round(max(g), 2))
