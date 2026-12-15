#!/usr/bin/env python3
# Per-building roof heights from the 1 m LiDAR grids (lidar_grid.py) inside each OSM outline, the ground beside each,
# a colour-banded close-up of the halls (lidar-halls.png: 2 m colour bands from 0 to 50 m over the ground), and the
# film-frame local coordinates of the outlines and railways (osm-local.json; x east, z south, metres from the centre).
#   python3 -I model-library/mccormick-place/refs/lidar_stats.py
import json, os, math, struct, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lidar_grid import grab, png, W, S, E, N, NX, NY
HERE = os.path.dirname(os.path.abspath(__file__))
C = (-87.6155, 41.8524); KX = 111320 * math.cos(math.radians(C[1])); KZ = 111070
dsm, dtm = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
from lidar_grid import ij as _ij
def ij(lon, lat):             # v2: against the extent the server returned, not the requested bbox
    i, j = _ij("IL_Cook_DSM_2022", lon, lat); return int(i), int(j)
def loc(lon, lat): return round((lon - C[0]) * KX, 2), round((C[1] - lat) * KZ, 2)
els = json.load(open(os.path.join(HERE, "osm.json")))["elements"]
WANT = {769452749: "north", 204886155: "south", 769452759: "west", 769743254: "west-north-part", 769743265: "west-hall-part",
        769743269: "west-link", 769743255: "west-roof", 136340574: "lakeside", 1025043590: "lakeside-part-a", 1025043591: "lakeside-roof",
        769724044: "grand-concourse", 769724046: "concourse-roof", 769427391: "sky-bridge", 1286933676: "sky-bridge-east",
        1286946883: "south-roof-part", 1212751295: "roof-1212751295", 315945073: "platform", 381265570: "wintrust", 769452753: "hyatt",
        769452748: "hyatt-conf", 313782023: "marquis", 769452758: "lot-a", 1286946880: "hyatt-garage"}
def inside(x, y, ring):
    hit = False; j = len(ring) - 1
    for i in range(len(ring)):
        (ax, ay), (bx, by) = ring[i], ring[j]
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: hit = not hit
        j = i
    return hit
def pct(v, p): return v[min(len(v) - 1, int(p * len(v)))] if v else float("nan")
out = {"centre": C, "polys": {}, "rails": []}
for e in els:
    t = e.get("tags", {})
    if e["id"] in WANT and e.get("geometry"):
        ring = [ij(p["lon"], p["lat"]) for p in e["geometry"]]
        xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
        vals, gr = [], []
        for y in range(max(0, min(ys) - 25), min(NY, max(ys) + 25)):
            for x in range(max(0, min(xs) - 25), min(NX, max(xs) + 25)):
                if inside(x + 0.5, y + 0.5, ring):
                    v = dsm[y * NX + x]
                    if v == v: vals.append(v)
                elif x % 3 == 0 and y % 3 == 0:
                    g = dtm[y * NX + x]
                    if g == g: gr.append(g)
        vals.sort(); gr.sort(); g0 = pct(gr, 0.5)
        name = WANT[e["id"]]
        out["polys"][name] = {"id": e["id"], "tags": t, "ground": round(g0, 2), "ring": [loc(p["lon"], p["lat"]) for p in e["geometry"]]}
        print("%-18s %10d ground %.1f  roof above ground: p10 %.1f p50 %.1f p75 %.1f p90 %.1f p99 %.1f  n=%d" % (name, e["id"], g0,
              pct(vals, .1) - g0, pct(vals, .5) - g0, pct(vals, .75) - g0, pct(vals, .9) - g0, pct(vals, .99) - g0, len(vals)))
    if t.get("railway") in ("rail",) and e.get("geometry"):
        g = e["geometry"]
        if any(abs(p["lon"] - C[0]) < 0.006 and abs(p["lat"] - C[1]) < 0.006 for p in g):
            out["rails"].append({"id": e["id"], "name": t.get("name"), "tunnel": t.get("tunnel"), "bridge": t.get("bridge"), "line": [loc(p["lon"], p["lat"]) for p in g]})
json.dump(out, open(os.path.join(HERE, "osm-local.json"), "w"))
# close-up of the halls, 2 m colour bands
x0, x1, y0, y1 = 190, 1170, 220, 1030
w, h = x1 - x0, y1 - y0; g0 = 181.1
rgb = bytearray(w * h * 3)
for y in range(h):
    for x in range(w):
        v = dsm[(y + y0) * NX + x + x0]
        if v != v: continue
        d = v - g0
        if d < 3: c = (20, 20, 20)
        else:
            band = int(d / 2); f = min(1, d / 50)
            c = (int(255 * f), int(200 * (1 - abs(f - 0.5) * 2)) + (40 if band % 2 else 0), int(255 * (1 - f)))
        rgb[(y * w + x) * 3:(y * w + x) * 3 + 3] = bytes(min(255, k) for k in c)
png(os.path.join(HERE, "lidar-halls.png"), w, h, rgb)
