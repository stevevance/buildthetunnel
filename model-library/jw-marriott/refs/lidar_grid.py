"""Sample the 2022 Cook County LiDAR (ISGS DSM and DTM) on a 2.5 m grid over 208 S LaSalle in the model's grid frame
(u east, w south, about JW_MARRIOTT_CENTRE, turned TH degrees clockwise), print a height map and the OSM footprint
in the grid frame. Usage: python3 -I lidar_grid.py OUT.csv"""
import csv, json, math, sys, urllib.parse, urllib.request

SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
FT = 0.3048006096
C = (-87.63302, 41.87908)
TH = math.radians(1.1)
K = 111320 * math.cos(math.radians(C[1]))


def samples(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i + 80]
        q = urllib.parse.urlencode({
            "geometry": json.dumps({"points": [list(p) for p in chunk], "spatialReference": {"wkid": 4326}}),
            "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"})
        r = json.load(urllib.request.urlopen(urllib.request.Request(SVC.format(kind), data=q.encode()), timeout=120))
        vals = {s["locationId"]: s.get("value") for s in r.get("samples", [])}
        for k in range(len(chunk)):
            try: out.append(float(vals.get(k)) * FT)
            except (TypeError, ValueError): out.append(float("nan"))
    return out


def uw_to_lonlat(u, w):
    x = u * math.cos(TH) + w * math.sin(TH); z = -u * math.sin(TH) + w * math.cos(TH)
    return (C[0] + x / K, C[1] - z / 111070)


def lonlat_to_uw(lon, lat):
    x = (lon - C[0]) * K; z = (C[1] - lat) * 111070
    return (x * math.cos(TH) - z * math.sin(TH), x * math.sin(TH) + z * math.cos(TH))


# OSM way 64888193 in the summary's frame (lon0 -87.6325, lat0 41.8790): convert to the grid frame
K0 = 111320 * math.cos(math.radians(41.8790))
RING = [(-91.46, 16.94), (-85.16, 16.82), (-1.45, 15.24), (2.0, 15.17), (5.79, 15.11), (5.71, 11.91), (5.32, -3.7),
        (5.16, -9.95), (5.0, -16.45), (4.62, -31.81), (4.56, -34.19), (-26.28, -33.71), (-56.84, -33.24),
        (-92.31, -32.7), (-92.27, -30.2), (-91.91, -9.41), (-91.74, 1.01), (-91.46, 16.94)]
print("OSM ring in the grid frame:")
print([tuple(round(v, 2) for v in lonlat_to_uw(-87.6325 + x / K0, 41.8790 - z / 111070)) for x, z in RING])

us = [-62 + 2.5 * i for i in range(51)]
ws = [-40 + 2.5 * j for j in range(33)]
pts = [uw_to_lonlat(u, w) for w in ws for u in us]
dsm = samples("DSM", pts); dtm = samples("DTM", pts)
with open(sys.argv[1], "w", newline="") as f:
    wr = csv.writer(f); wr.writerow(["u", "w", "lon", "lat", "dtm_m", "dsm_m"])
    k = 0
    for w in ws:
        for u in us:
            wr.writerow([u, w, round(pts[k][0], 7), round(pts[k][1], 7), round(dtm[k], 2), round(dsm[k], 2)]); k += 1
grade = sorted(v for v in dtm if v == v)
g0 = grade[len(grade) // 2]
print("DTM median", round(g0, 2), "min", round(grade[0], 2), "max", round(grade[-1], 2))
print("height above DTM median, metres/5 (0-9, then letters a=50 b=55 ...); rows w, cols u from", us[0])
k = 0
for w in ws:
    row = ""
    for u in us:
        h = dsm[k] - g0; k += 1
        row += "?" if h != h else ("." if h < 1 else "0123456789abcdefghijklmnopqrstuvwxyz"[min(35, int(h // 5))])
    print(f"{w:6.1f} {row}")
