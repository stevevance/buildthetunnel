#!/usr/bin/env python3
# Samples the 2022 Cook County LiDAR (ISGS DSM and DTM image services) on grids over Union Station, Chicago, in the
# film's local metres (origin -87.620063, 41.863968; x east, z south), saves lidar-grid.json and draws PNG rasters.
# Usage: python3 -I lidar-grid.py <out-dir>
import json, math, sys, os, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

B = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
FT = 0.3048006096
O = (-87.620063, 41.863968)
KX, KZ = 111320 * math.cos(math.radians(O[1])), 111070
out_dir = sys.argv[1]


def chunk(kind, pts):
    data = urllib.parse.urlencode({"f": "json", "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true",
        "geometry": json.dumps({"points": pts, "spatialReference": {"wkid": 4326}})}).encode()
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(B % kind, data=data), timeout=90))
            break
        except Exception:
            r = {}
    vals = [None] * len(pts)
    for s in r.get("samples", []):
        try: vals[s["locationId"]] = round(float(s["value"]) * FT, 2)
        except Exception: pass
    return vals


def samples(kind, pts):
    parts = [pts[i:i + 80] for i in range(0, len(pts), 80)]
    with ThreadPoolExecutor(6) as ex:
        res = list(ex.map(lambda p: chunk(kind, p), parts))
    return [v for r in res for v in r]


def grid(name, x0, x1, z0, z1, step, kinds=("DSM", "DTM")):
    xs = [x0 + i * step for i in range(int(round((x1 - x0) / step)) + 1)]
    zs = [z0 + i * step for i in range(int(round((z1 - z0) / step)) + 1)]
    pts = [[O[0] + x / KX, O[1] - z / KZ] for z in zs for x in xs]
    g = {"x0": x0, "z0": z0, "step": step, "nx": len(xs), "nz": len(zs)}
    for k in kinds:
        g[k] = samples(k, pts)
    return g


def draw(g, name, base, top, px):
    nx, nz = g["nx"], g["nz"]
    im = Image.new("RGB", (nx * px, nz * px))
    d = ImageDraw.Draw(im)
    for j in range(nz):
        for i in range(nx):
            v = g["DSM"][j * nx + i]
            if v is None: c = (255, 0, 255)
            else:
                t = max(0.0, min(1.0, (v - base) / (top - base)))
                c = (int(255 * min(1, 2 * t)), int(255 * (1 - abs(2 * t - 1)) ** 0.5), int(255 * max(0, 1 - 2 * t)))
            d.rectangle([i * px, j * px, i * px + px - 1, j * px + px - 1], fill=c)
    # grid lines every 50 m, labelled with local x and z
    s = g["step"]
    for k in range(nx):
        x = g["x0"] + k * s
        if abs(x % 50) < 1e-6:
            d.line([(k * px, 0), (k * px, nz * px)], fill=(255, 255, 255))
            d.text((k * px + 2, 2), str(int(x)), fill=(255, 255, 255))
    for k in range(nz):
        z = g["z0"] + k * s
        if abs(z % 50) < 1e-6:
            d.line([(0, k * px), (nx * px, k * px)], fill=(255, 255, 255))
            d.text((2, k * px + 2), str(int(z)), fill=(255, 255, 255))
    d.text((4, nz * px - 14), f"DSM {base}-{top} m NAVD88 (blue-green-red)", fill=(255, 255, 255))
    im.save(os.path.join(out_dir, name))


res = {}
res["area"] = grid("area", -1760, -1420, -2010, -1240, 4)
res["head"] = grid("head", -1745, -1625, -1705, -1560, 1.5)
json.dump(res, open(os.path.join(out_dir, "lidar-grid.json"), "w"))
draw(res["area"], "lidar-area.png", 180, 200, 3)
draw(res["head"], "lidar-head.png", 180, 215, 6)
for k, g in res.items():
    v = [q for q in g["DTM"] if q is not None]
    print(k, g["nx"], g["nz"], "DTM min/median/max", min(v), sorted(v)[len(v) // 2], max(v))
