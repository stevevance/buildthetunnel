# python3 -I model-library/ohare-terminal-5/refs/lidar_cross.py <rings.json> <out.csv> <step_m> <svc> "x0,z0,x1,z1" ...
# DSM (or DEM2018) profiles along lines in local metres; prints height above the apron datum (198.19 m NAVD88,
# the DTM median outside the footprint) every sample, and DTM at the ends.
import json, math, sys, urllib.parse, urllib.request
R = json.load(open(sys.argv[1])); outf = sys.argv[2]; step = float(sys.argv[3]); svc = sys.argv[4]
lon0, lat0 = R["lon0"], R["lat0"]; K = 111320 * math.cos(math.radians(lat0)); G = 198.19
URL = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/%s/ImageServer/getSamples"
SV = {"DSM": "IL_Cook_DSM_2022", "DTM": "IL_Cook_DTM_2022", "DEM2018": "IL_Cook_DEM_2018"}
def sample(name, pts):
    res = []
    for i in range(0, len(pts), 80):
        chunk = [[lon0 + x / K, lat0 - z / 111070] for x, z in pts[i:i + 80]]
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
f = open(outf, "w"); f.write("line,x,z,%s_m,dtm_m\n" % svc.lower())
for spec in sys.argv[5:]:
    x0, z0, x1, z1 = map(float, spec.split(",")); L = math.hypot(x1 - x0, z1 - z0); n = int(L / step) + 1
    pts = [(x0 + (x1 - x0) * k / (n - 1), z0 + (z1 - z0) * k / (n - 1)) for k in range(n)]
    d = sample(svc, pts); t = sample("DTM", pts)
    for p, a, b in zip(pts, d, t): f.write("%s,%.1f,%.1f,%s,%s\n" % (spec.replace(",", " "), p[0], p[1], a, b))
    print(spec, "dtm ends %.1f %.1f" % ((t[0] or 0) - G, (t[-1] or 0) - G))
    print("  ", " ".join("-" if v is None else "%.0f" % (v - G) for v in d))
    if "--dtm" in sys.argv[1:4] or len(sys.argv[5:]) <= 3: print("  dtm", " ".join("-" if v is None else "%.0f" % (v - G) for v in t))
