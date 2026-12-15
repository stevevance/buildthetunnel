# python3 -I model-library/daley-center/refs/picasso-lidar.py: samples the 2022 Cook County LiDAR (ISGS DSM and DTM, getSamples) on a
# 1.5 m grid round the Chicago Picasso (OSM way 124865476) and prints DSM minus street grade (180.75 m NAVD88).
import json, os, urllib.request, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
lat0, lon0 = 41.8836228, -87.6299791
N = 5
pts = [[lon0 + i * 1.5 / 82931, lat0 + j * 1.5 / 111070] for i in range(-N, N + 1) for j in range(-N, N + 1)]
out = {}
for svc in ["IL_Cook_DSM_2022", "IL_Cook_DTM_2022", "IL_Cook_DEM_2018"]:
    vals = []
    for k in range(0, len(pts), 60):
        g = {"points": pts[k:k + 60], "spatialReference": {"wkid": 4326}}
        d = urllib.parse.urlencode({"geometry": json.dumps(g), "geometryType": "esriGeometryMultipoint",
                                    "returnFirstValueOnly": "true", "f": "json"}).encode()
        r = json.load(urllib.request.urlopen(
            "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/%s/ImageServer/getSamples" % svc, d, timeout=60))
        vals += [float(s["value"]) * 0.3048006 if s.get("value") not in (None, "NoData") else None for s in r["samples"]]
    out[svc] = vals
json.dump({"pts": pts, **out}, open(os.path.join(HERE, "picasso-lidar.json"), "w"))
dtm = sorted(v for v in out["IL_Cook_DTM_2022"] if v)
print("DTM median", round(dtm[len(dtm) // 2], 2))
for svc in ["IL_Cook_DSM_2022", "IL_Cook_DEM_2018"]:
    v = out[svc]
    print(svc, "minus 180.75; rows north to south, columns west to east, 1.5 m")
    for j in range(N, -N - 1, -1):
        print(" ".join("%5.1f" % (v[(i + N) * (2 * N + 1) + (j + N)] - 180.75) if v[(i + N) * (2 * N + 1) + (j + N)] else "  -  "
                       for i in range(-N, N + 1)))
