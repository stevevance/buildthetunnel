"""Sample the 2022 Cook County LiDAR (ISGS DSM and DTM getSamples) on a grid over the Ogilvie block, in the film's
frame (x east, z south, m from [-87.620063, 41.863968]). Writes lidar_grid.csv and lidar_heights.png, prints summaries.
python3 -I lidar_grid.py <out-dir>"""
import json, math, sys, urllib.parse, urllib.request, csv
from concurrent.futures import ThreadPoolExecutor
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
FT = 0.3048006096
O = (-87.620063, 41.863968); KX = 111320 * math.cos(math.radians(O[1])); KY = 111070
X0, X1, Z0, Z1, S = -1772, -1622, -2440, -1984, 3
xs = [X0 + i * S for i in range(int((X1 - X0) / S) + 1)]
zs = [Z0 + j * S for j in range(int((Z1 - Z0) / S) + 1)]
pts = [(x, z) for z in zs for x in xs]
ll = [(O[0] + x / KX, O[1] - z / KY) for x, z in pts]

def call(args):
    kind, chunk = args
    q = urllib.parse.urlencode({"geometry": json.dumps({"points": [list(p) for p in chunk], "spatialReference": {"wkid": 4326}}),
                                "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"})
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(SVC.format(kind), data=q.encode()), timeout=120))
            break
        except Exception as e:
            err = e
    else:
        raise err
    vals = {}
    for s in r["samples"]:
        g = s["location"]
        try: v = float(s["value"]) * FT
        except ValueError: v = float("nan")
        vals[s.get("locationId", None)] = v
    return [vals.get(i, float("nan")) for i in range(len(chunk))]

def sample(kind):
    chunks = [(kind, ll[i:i + 80]) for i in range(0, len(ll), 80)]
    with ThreadPoolExecutor(8) as ex:
        return [v for part in ex.map(call, chunks) for v in part]

out = sys.argv[1]
dsm, dtm = sample("DSM"), sample("DTM")
with open(f"{out}/lidar_grid.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["x", "z", "dtm", "dsm"])
    for (x, z), a, b in zip(pts, dtm, dsm): w.writerow([x, z, round(a, 2), round(b, 2)])
print("points", len(pts), "DTM range", round(min(dtm), 1), round(max(dtm), 1))
try:
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    ground = sorted(v for v in dtm if v == v)[len(dtm) // 10]
    H = [[dsm[j * len(xs) + i] - ground for i in range(len(xs))] for j in range(len(zs))]
    fig, ax = plt.subplots(figsize=(6, 14))
    im = ax.imshow(H, extent=[X0, X1, Z1, Z0], origin="upper", cmap="turbo", vmin=0, vmax=40)
    ax.set_xlabel("x east (m)"); ax.set_ylabel("z south (m)"); plt.colorbar(im, label=f"DSM - {ground:.1f} m (clipped 0-40)")
    ax.set_title("Ogilvie: DSM above ground"); fig.tight_layout(); fig.savefig(f"{out}/lidar_heights.png", dpi=70)
    print("ground (10th pct DTM)", round(ground, 2))
except ImportError:
    print("no matplotlib")
