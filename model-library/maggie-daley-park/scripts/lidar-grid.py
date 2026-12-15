# python3 -I model-library/maggie-daley-park/scripts/lidar-grid.py <out.csv, e.g. data/lidar-grid.csv> [step_m]
# Samples the 2022 Cook County LiDAR (ISGS DTM and DSM image services) on a regular grid over Maggie Daley Park,
# local metres about the park centre (-87.6195, 41.8826): x east, z south. Writes x,z,lon,lat,dtm_m,dsm_m.
import json, math, sys, urllib.parse, urllib.request

OUT = sys.argv[1]
STEP = float(sys.argv[2]) if len(sys.argv) > 2 else 6.0
LON0, LAT0 = -87.6195, 41.8826
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111070
W, E, S, N = -87.6212, -87.6163, 41.8802, 41.8852
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
FT = 0.3048006096

pts = []
x = (W - LON0) * KX
while x <= (E - LON0) * KX:
    z = (LAT0 - N) * KZ
    while z <= (LAT0 - S) * KZ:
        pts.append((round(x, 1), round(z, 1), LON0 + x / KX, LAT0 - z / KZ))
        z += STEP
    x += STEP

def sample(kind, chunk):
    geom = {"points": [[p[2], p[3]] for p in chunk], "spatialReference": {"wkid": 4326}}
    data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                   "returnFirstValueOnly": "true", "f": "json"}).encode()
    for attempt in range(3):
        try:
            with urllib.request.urlopen(SVC.format(kind), data=data, timeout=60) as r:
                js = json.load(r)
            vals = {}
            for s in js.get("samples", []):
                try: vals[s["locationId"]] = float(s["value"]) * FT
                except (KeyError, ValueError): pass
            return [vals.get(i) for i in range(len(chunk))]
        except Exception as e:
            err = e
    print("failed", kind, err, file=sys.stderr)
    return [None] * len(chunk)

rows = []
for i in range(0, len(pts), 80):
    c = pts[i:i + 80]
    d, s = sample("DTM", c), sample("DSM", c)
    rows += [(*p, a, b) for p, a, b in zip(c, d, s)]
with open(OUT, "w") as f:
    f.write("x,z,lon,lat,dtm_m,dsm_m\n")
    for r in rows:
        f.write(f"{r[0]},{r[1]},{r[2]:.6f},{r[3]:.6f},{'' if r[4] is None else round(r[4], 2)},{'' if r[5] is None else round(r[5], 2)}\n")
ok = [r for r in rows if r[4] is not None]
print(len(rows), "points,", len(ok), "with DTM; DTM", round(min(r[4] for r in ok), 2), "-", round(max(r[4] for r in ok), 2))
