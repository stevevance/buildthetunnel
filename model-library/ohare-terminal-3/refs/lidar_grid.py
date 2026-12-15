# python3 -I model-library/ohare-terminal-3/refs/lidar_grid.py <rings.json> <out.csv> [step_m] [service]
# Samples the ISGS 2022 Cook County DSM on a grid inside Terminal 3's OSM footprints, and the DTM on a coarser grid,
# writes x,z,way,dsm_m,dtm_m (NAVD88 metres; dtm blank where not sampled). service: DSM (default) or DEM2018.
import json, math, sys, urllib.parse, urllib.request
R = json.load(open(sys.argv[1])); O = R["origin"]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 6
svc = sys.argv[4] if len(sys.argv) > 4 else "DSM"
K = 111320 * math.cos(math.radians(O[1]))
ll = lambda x, z: (O[0] + x / K, O[1] - z / 111070)
IDS = [683046850, 163500134, 682380605, 163500107, 163500109, 682076017, 163500108, 163500110, 682076016, 675104517]
URL = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/%s/ImageServer/getSamples"
SV = {"DSM": "IL_Cook_DSM_2022", "DTM": "IL_Cook_DTM_2022", "DEM2018": "IL_Cook_DEM_2018"}
def inside(p, poly):
    x, z = p; c = False
    for i in range(len(poly)):
        x1, z1 = poly[i]; x2, z2 = poly[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
    return c
def sample(name, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = [list(ll(*p)) for p in pts[i:i + 80]]
        body = urllib.parse.urlencode({"geometry": json.dumps({"points": chunk, "spatialReference": {"wkid": 4326}}),
            "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
        for t in range(3):
            try:
                r = json.load(urllib.request.urlopen(URL % SV[name], body, timeout=60)); break
            except Exception as e:
                print("retry", e, file=sys.stderr); r = {"samples": []}
        v = {s["locationId"]: s.get("value") for s in r.get("samples", [])}
        for j in range(len(chunk)):
            try: out.append(float(v.get(j)) * 0.3048006096)
            except (TypeError, ValueError): out.append(None)
    return out
pts, tag = [], []
for w in R["ways"]:
    if w["id"] not in IDS: continue
    poly = w["pts"]; xs = [p[0] for p in poly]; zs = [p[1] for p in poly]
    x = math.floor(min(xs) / step) * step
    while x <= max(xs):
        z = math.floor(min(zs) / step) * step
        while z <= max(zs):
            if inside((x, z), poly): pts.append((x, z)); tag.append(w["id"])
            z += step
        x += step
print(len(pts), "points", file=sys.stderr)
dsm = sample(svc, pts)
dtm = sample("DTM", [p for i, p in enumerate(pts) if i % 9 == 0]) if svc != "DEM2018" else []
dt = {}
for k, i in enumerate(i for i in range(len(pts)) if i % 9 == 0):
    if k < len(dtm): dt[i] = dtm[k]
with open(sys.argv[2], "w") as f:
    f.write("x,z,way,dsm_m,dtm_m\n")
    for i, p in enumerate(pts):
        f.write("%g,%g,%d,%s,%s\n" % (p[0], p[1], tag[i], "" if dsm[i] is None else round(dsm[i], 2), "" if dt.get(i) is None else round(dt[i], 2)))
# summary per way
import statistics as st
for wid in IDS:
    d = [dsm[i] for i in range(len(pts)) if tag[i] == wid and dsm[i] is not None]
    g = [dt[i] for i in dt if tag[i] == wid and dt[i] is not None]
    if d: print(wid, len(d), "dsm p10/med/p90 %.1f %.1f %.1f" % tuple(st.quantiles(d, n=10)[k] for k in (0, 4, 8)) if len(d) > 9 else d,
                "dtm med %.2f" % st.median(g) if g else "")
