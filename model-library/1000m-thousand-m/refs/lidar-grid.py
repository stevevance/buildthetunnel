# Sample the 2022 Cook County LiDAR (ISGS DSM and DTM) on a 3 m grid over 1000M and the Graphic Arts Building,
# and print a height map (DSM minus the Michigan Ave sidewalk DTM, metres). Writes lidar-grid.csv.
import json, math, urllib.request, urllib.parse
lon0, lat0 = -87.62483, 41.86990
k = 111320 * math.cos(math.radians(lat0))
FT = 0.3048006096
def samples(svc, pts):
    out = []
    for i in range(0, len(pts), 80):
        geom = {"points": pts[i:i+80], "spatialReference": {"wkid": 4326}}
        body = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
            "returnFirstValueOnly": "true", "f": "json"}).encode()
        url = f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/getSamples"
        r = json.load(urllib.request.urlopen(urllib.request.Request(url, body), timeout=60))
        s = sorted(r["samples"], key=lambda s: s["locationId"])
        out += [float(x["value"]) * FT if x.get("value") not in (None, "NoData") else float("nan") for x in s]
    return out
xs = [x for x in range(-39, 52, 3)]; zs = [z for z in range(-27, 43, 3)]
grid = [(x, z) for z in zs for x in xs]
pts = [[lon0 + x / k, lat0 - z / 111070] for x, z in grid]
dsm = samples("IL_Cook_DSM_2022", pts); dtm = samples("IL_Cook_DTM_2022", pts)
# sidewalk: DTM on the west sidewalk of Michigan, x 40-43
side = sorted(dtm[i] for i, (x, z) in enumerate(grid) if 40 <= x <= 43)
g0 = side[len(side) // 2]
print("sidewalk DTM median %.2f m NAVD88 (range %.2f-%.2f)" % (g0, side[0], side[-1]))
with open("lidar-grid.csv", "w") as f:
    f.write("x,z,dsm_m,dtm_m\n")
    for (x, z), a, b in zip(grid, dsm, dtm): f.write(f"{x},{z},{a:.2f},{b:.2f}\n")
print("      " + "".join("%5d" % x for x in xs))
for j, z in enumerate(zs):
    row = dsm[j * len(xs):(j + 1) * len(xs)]
    print("%5d " % z + "".join("%5.0f" % (v - g0) if v == v else "    ." for v in row))
