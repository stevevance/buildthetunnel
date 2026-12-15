#!/usr/bin/env python3
# McCormick Square: list the OSM buildings round Wintrust Arena and the two hotels (from model-library/mccormick-place/refs/osm.json,
# Overpass 2026-12-06) and measure each footprint in the 2022 Cook County LiDAR grids that model-library/mccormick-place/refs/lidar_grid.py
# saved (1 m, NAVD88 metres): the DSM's 50/90/98th percentile over the footprint less the DTM's median beside it.
# Writes footprints.json (rings in lon/lat) for the buildings of interest.
#   python3 -I model-library/mccormick-square/refs/survey.py
import json, os, struct, math
HERE = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(HERE, "..", "mccormick-place")
W, S, E, N = -87.6245, 41.8460, -87.6080, 41.8575
NX, NY = 1370, 1277
BOX = (41.8505, -87.6235, 41.8545, -87.6172)
def load(n):
    d = open(os.path.join(MP, "private", n + ".f32"), "rb").read(); return struct.unpack("<" + "f" * (len(d) // 4), d)
dsm, dtm = load("IL_Cook_DSM_2022"), load("IL_Cook_DTM_2022")
els = json.load(open(os.path.join(MP, "osm.json")))["elements"]
kx = 111320 * math.cos(math.radians(41.853))
def inside(x, y, ring):
    hit = False
    for (ax, ay), (bx, by) in zip(ring, ring[1:]):
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: hit = not hit
    return hit
out = []
for e in els:
    t = e.get("tags", {})
    if e["type"] != "way" or not ("building" in t or "building:part" in t): continue
    ring = [(g["lon"], g["lat"]) for g in e["geometry"]]
    clon = sum(p[0] for p in ring) / len(ring); clat = sum(p[1] for p in ring) / len(ring)
    if not (BOX[0] < clat < BOX[2] and BOX[1] < clon < BOX[3]): continue
    A = sum((a[0] - clon) * kx * (b[1] - clat) * 111070 - (b[0] - clon) * kx * (a[1] - clat) * 111070 for a, b in zip(ring, ring[1:])) / 2
    if abs(A) < 150: continue
    lo = [min(p[0] for p in ring), max(p[0] for p in ring)]; la = [min(p[1] for p in ring), max(p[1] for p in ring)]
    i0, i1 = int((lo[0] - W) / (E - W) * NX), int((lo[1] - W) / (E - W) * NX) + 1
    j0, j1 = int((N - la[1]) / (N - S) * NY), int((N - la[0]) / (N - S) * NY) + 1
    vs, gs = [], []
    for j in range(max(0, j0 - 12), min(NY, j1 + 12)):
        for i in range(max(0, i0 - 12), min(NX, i1 + 12)):
            x, y = W + (i + .5) / NX * (E - W), N - (j + .5) / NY * (N - S)
            if inside(x, y, ring):
                v = dsm[j * NX + i]
                if v == v: vs.append(v)
            else:
                g = dtm[j * NX + i]
                if g == g: gs.append(g)
    vs.sort(); gs.sort()
    gr = gs[len(gs) // 2] if gs else float("nan")
    pc = lambda q: round(vs[min(len(vs) - 1, int(q * len(vs)))] - gr, 1) if vs else None
    keys = {k: t[k] for k in ("name", "building", "building:part", "height", "building:levels", "min_height", "addr:housenumber", "addr:street") if k in t}
    print(e["id"], round(abs(A)), "c=%.5f,%.5f" % (clon, clat), "ground %.2f" % gr, "p50/90/98", pc(.5), pc(.9), pc(.98), keys)
    out.append({"id": e["id"], "tags": keys, "ring": ring, "ground": gr, "p50": pc(.5), "p90": pc(.9), "p98": pc(.98)})
json.dump(out, open(os.path.join(HERE, "footprints.json"), "w"))
