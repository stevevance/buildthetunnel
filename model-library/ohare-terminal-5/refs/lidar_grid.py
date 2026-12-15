# python3 -I model-library/ohare-terminal-5/refs/lidar_grid.py <rings.json> <out dir> [step_m] [service]
# Samples the ISGS 2022 Cook County DSM (or DEM2018) on a grid over Terminal 5's OSM footprint (+25 m), and the DTM on a
# 3x coarser grid; writes lidar-grid[-<svc>].csv (x,z,in,dsm_m,dtm_m, NAVD88 metres) and lidar-heights[-<svc>].png
# (DSM minus the median apron DTM, 0 m black .. 30 m white, footprint pixels tinted).
import json, math, sys, os, struct, zlib, urllib.parse, urllib.request, statistics as st
R = json.load(open(sys.argv[1])); out = sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 8
svc = sys.argv[4] if len(sys.argv) > 4 else "DSM"
lon0, lat0 = R["lon0"], R["lat0"]; K = 111320 * math.cos(math.radians(lat0))
ll = lambda x, z: (lon0 + x / K, lat0 - z / 111070)
URL = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/%s/ImageServer/getSamples"
SV = {"DSM": "IL_Cook_DSM_2022", "DTM": "IL_Cook_DTM_2022", "DEM2018": "IL_Cook_DEM_2018"}
poly = R["t5"][0]
def inside(p):
    x, z = p; c = False
    for i in range(len(poly)):
        x1, z1 = poly[i]; x2, z2 = poly[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
    return c
def dseg(p):
    best = 1e9
    for i in range(len(poly)):
        (x1, z1), (x2, z2) = poly[i - 1], poly[i]; dx, dz = x2 - x1, z2 - z1; L = dx * dx + dz * dz or 1e-9
        t = max(0, min(1, ((p[0] - x1) * dx + (p[1] - z1) * dz) / L)); best = min(best, math.hypot(p[0] - x1 - t * dx, p[1] - z1 - t * dz))
    return best
def sample(name, pts):
    res = []
    for i in range(0, len(pts), 80):
        chunk = [list(ll(*p)) for p in pts[i:i + 80]]
        body = urllib.parse.urlencode({"geometry": json.dumps({"points": chunk, "spatialReference": {"wkid": 4326}}),
            "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
        r = {"samples": []}
        for t in range(3):
            try: r = json.load(urllib.request.urlopen(URL % SV[name], body, timeout=60)); break
            except Exception as e: print("retry", e, file=sys.stderr)
        v = {s["locationId"]: s.get("value") for s in r.get("samples", [])}
        for j in range(len(chunk)):
            try: res.append(float(v.get(j)) * 0.3048006096)
            except (TypeError, ValueError): res.append(None)
    return res
X0, X1, Z0, Z1 = -470, 470, -250, 250
pts, flag = [], []
x = X0
while x <= X1:
    z = Z0
    while z <= Z1:
        i = inside((x, z))
        if i or dseg((x, z)) < 25: pts.append((x, z)); flag.append(1 if i else 0)
        z += step
    x += step
print(len(pts), "points", file=sys.stderr)
dsm = sample(svc, pts)
gi = [i for i, p in enumerate(pts) if round(p[0] / step) % 3 == 0 and round(p[1] / step) % 3 == 0]
dtm = dict(zip(gi, sample("DTM", [pts[i] for i in gi])))
suf = "" if svc == "DSM" else "-" + svc
with open(os.path.join(out, "lidar-grid%s.csv" % suf), "w") as f:
    f.write("x,z,in,dsm_m,dtm_m\n")
    for i, p in enumerate(pts):
        f.write("%g,%g,%d,%s,%s\n" % (p[0], p[1], flag[i], "" if dsm[i] is None else round(dsm[i], 2), "" if dtm.get(i) is None else round(dtm[i], 2)))
g = [v for i, v in dtm.items() if v is not None and not flag[i]]
gm = st.median(g); print("DTM outside footprint: median %.2f p10 %.2f p90 %.2f" % (gm, *[st.quantiles(g, n=10)[k] for k in (0, 8)]))
W, H = int((X1 - X0) / step) + 1, int((Z1 - Z0) / step) + 1
img = [[(40, 0, 40)] * W for _ in range(H)]
for i, p in enumerate(pts):
    if dsm[i] is None: continue
    v = max(0, min(255, int((dsm[i] - gm) / 30 * 255))); c, r = int(round((p[0] - X0) / step)), int(round((p[1] - Z0) / step))
    img[r][c] = (v, v, min(255, v + 60)) if flag[i] else (v, min(255, v + 40), v)
raw = b"".join(b"\0" + bytes([c for px in row for c in px]) for row in img)
ch = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
open(os.path.join(out, "lidar-heights%s.png" % suf), "wb").write(b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw)) + ch(b"IEND", b""))
# height above apron per 40 m x-band inside footprint
for xb in range(X0, X1, 40):
    d = [dsm[i] - gm for i, p in enumerate(pts) if flag[i] and dsm[i] is not None and xb <= p[0] < xb + 40]
    if len(d) > 9: q = st.quantiles(d, n=10); print("x %4d..%4d n=%3d  h p10 %.1f med %.1f p90 %.1f" % (xb, xb + 40, len(d), q[0], st.median(d), q[8]))
