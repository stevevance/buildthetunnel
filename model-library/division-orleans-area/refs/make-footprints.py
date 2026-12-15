#!/usr/bin/env python3
"""Writes model-library/division-orleans-area/parts/footprints.js from footprints.json (OSM), parcels.json (Cook County), the 2022
LiDAR rasters (private/raster/, see heights.py) and the 2019 NAIP (naip.jpg, for roof colours). Run from the film folder:
    python3 -I model-library/division-orleans-area/refs/make-footprints.py refs/division-orleans-area model-library/division-orleans-area/parts/footprints.js
Each building: [osm id, kind, height m, ground m NAVD88 - 180.9, ring x,z (site-local metres, 0.1 m), roof rgb, extra]
extra: {n: name, t: [[x0, z0, x1, z1, h, style]] tower plates on top of the base, w: wall style}.
"""
import json, math, sys
import numpy as np
from PIL import Image
from pyproj import Transformer
from matplotlib.path import Path
D, OUT = sys.argv[1], sys.argv[2]
FT = 0.3048006096; C = (-87.6368, 41.9038); KS = 111320 * math.cos(C[1] * math.pi / 180); G0 = 180.9
x0, y0, x1, y1 = map(float, open(D + "/private/raster/bbox3435.txt").read().split(",")); N = 1180; px = (x1 - x0) / N
L = lambda k: np.array(Image.open(f"{D}/private/raster/{k}.tif"), dtype=np.float32) * FT
dsm, dtm = L("DSM"), L("DTM"); nd = dsm - dtm
naip = np.array(Image.open(D + "/naip.jpg").convert("RGB"), dtype=np.float32)
tr = Transformer.from_crs(4326, 3435, always_xy=True); inv = Transformer.from_crs(3435, 4326, always_xy=True)
def to_pix(x, z):
    X, Y = tr.transform(C[0] + x / KS, C[1] - z / 111070); return ((X - x0) / px, (y1 - Y) / px)
def to_loc(c, r):
    lon, lat = inv.transform(x0 + (c + .5) * px, y1 - (r + .5) * px); return ((lon - C[0]) * KS, (C[1] - lat) * 111070)
loc = lambda lon, lat: ((lon - C[0]) * KS, (C[1] - lat) * 111070)
# what this module must leave clear: the library's lot and the CTA's right of way (17-04-500-*)
clear = []
for q in json.load(open(D + "/parcels.json")):
    if q["pin10"].startswith("1704500") or q["pin10"] == "1704220050":
        for poly in q["the_geom"]["coordinates"]: clear.append(Path([loc(*p) for p in poly[0]]))
in_clear = lambda x, z: any(p.contains_point((x, z)) for p in clear)
def pixels(ring, shrink=-1.0):
    path = Path([to_pix(*p) for p in ring]); cs, rs = zip(*path.vertices)
    c0, c1, r0, r1 = int(min(cs)), int(max(cs)) + 1, int(min(rs)), int(max(rs)) + 1
    cc, rr = np.meshgrid(np.arange(c0, c1 + 1) + .5, np.arange(r0, r1 + 1) + .5); P = np.c_[cc.ravel(), rr.ravel()]
    m = path.contains_points(P, radius=shrink)
    if m.sum() < 6: m = path.contains_points(P)
    return P[m].astype(int)
# Towers the LiDAR can't see: the DSM holds nothing over about 68 m above the ground here, and these roofs come back as
# holes. Heights from PD 136 (SO2019-5519, site plan) and OSM's levels; plates from the holes in the DSM (measured).
VOID = {405410178: ("Onni Old Town Park, phase 1 tower (PD 136: 32 stories, 341'-8\")", [114, 49, 179, 70, 104.1, "glass"]),
        656606802: ("Onni Old Town Park, phase 2 tower (PD 136: 39 stories, 430'-0\")", None),
        718976937: ("Onni Old Town Park, phase 3 tower (PD 136: 41 stories, 447'-2\")", [46, 145, 99, 168, 136.3, "glass3"])}
NAMES = {210680533: "The Venetian", 210679813: "Atrium Village (9 stories, 79'-6\")", 590824742: "Onni Old Town Park, phase 2 podium",
         210717496: "Jewel-Osco", 210679950: "400 W Division (Wells Fargo, Pearle Vision)", 210679928: "Seward Park field house",
         210679268: "Margaret Manor", 234424673: "The Hudson", 210680529: "The Neapolitan", 210680481: "Old Town Square shopping center",
         210680690: "1212 N LaSalle", 210679253: "St. Joseph church"}
blds, parks, skipped = [], [], []
for f in json.load(open(D + "/footprints.json")):
    p = f["p"]; ring = [(p[i], p[i + 1]) for i in range(0, len(p) - 2, 2)]
    cx, cz = f["c"]
    if f["kind"] == "parking":
        if in_clear(cx, cz): skipped.append((f["id"], "parking in the library lot or CTA right of way")); continue
        parks.append([f["id"], [round(v, 1) for xy in ring for v in xy]]); continue
    if in_clear(cx, cz): skipped.append((f["id"], f["name"] or f["addr"], "in the library lot or CTA right of way")); continue
    inside = sum(in_clear(x, z) for x, z in ring)
    if inside > len(ring) / 2: skipped.append((f["id"], f["addr"], "mostly in the right of way")); continue
    if f["area"] < 15: skipped.append((f["id"], "under 15 m2")); continue
    if f["id"] == 210679774: ring = [(x, min(z, -57.7)) for x, z in ring]   # 247 W Scott: its south wall 0.4 m over the library's lot line
    sel = pixels(ring); h = nd[sel[:, 1], sel[:, 0]]; g = dtm[sel[:, 1], sel[:, 0]]
    h = h[~np.isnan(h)]
    roof = h[h > 2.0]
    if len(roof) < 3: roof = h
    H = float(np.median(roof)); top = float(np.percentile(roof, 98))
    ground = float(np.nanmedian(g)) - G0
    rgb = naip[sel[:, 1], sel[:, 0]]; col = [int(v) for v in np.median(rgb, axis=0)]
    lv = int(f["levels"]) if f["levels"].isdigit() else 0
    ex = {}
    if f["id"] in NAMES: ex["n"] = NAMES[f["id"]]
    # tiers that the LiDAR sees: a tall part over a low one
    if top > 20 and f["id"] not in VOID:
        hi = h > 0.72 * top
        if 0.12 < hi.mean() < 0.7:
            pts = np.array([to_loc(c, r) for c, r in sel[~np.isnan(nd[sel[:, 1], sel[:, 0]])][hi]])
            xa, xb = np.percentile(pts[:, 0], [3, 97]); za, zb = np.percentile(pts[:, 1], [3, 97])
            low = h[(h > 2) & (h < 0.6 * top)]
            if len(low) > 10:
                H = float(np.median(low)); ex["t"] = [[round(xa, 1), round(za, 1), round(xb, 1), round(zb, 1), round(float(np.median(h[hi])), 1), "tower"]]
    if f["id"] in VOID:
        nm, plate = VOID[f["id"]]; ex["n"] = nm
        if plate is None:     # the whole footprint is the tower
            H = 131.1; ex["w"] = "glass2"; col = [150, 156, 162]
        else:
            ex["t"] = [plate]; H = float(np.median(h[(h > 12)])) if (h > 12).sum() > 10 else H
    elif lv >= 20 and lv * 3.0 > top + 12:        # OSM's levels over a LiDAR hole (1212 N LaSalle)
        hole = h < 3
        pts = np.array([to_loc(c, r) for c, r in sel[~np.isnan(nd[sel[:, 1], sel[:, 0]])][hole]]) if hole.sum() > 20 else None
        if pts is not None:
            xa, xb = np.percentile(pts[:, 0], [5, 95]); za, zb = np.percentile(pts[:, 1], [5, 95])
            H = float(np.median(h[h > 3])); ex["t"] = [[round(xa, 1), round(za, 1), round(xb, 1), round(zb, 1), round(lv * 3.0 + 3, 1), "tower"]]
            ex["n"] = ex.get("n", f["addr"]) + f" ({lv} floors, OSM)"
    H = max(2.6, H)
    # kind: 0 flats, 1 townhouse/house, 2 shop, 3 mid/high-rise, 4 big box, 5 garage/shed, 6 church, 7 school/public
    b = f["b"]
    if f["id"] == 210717496: k = 4
    elif b == "church": k = 6
    elif b in ("school", "public", "fire_station", "library"): k = 7
    elif b in ("retail", "commercial") or f["id"] in (210679950, 210680481): k = 2
    elif H > 20 or "t" in ex: k = 3
    elif f["area"] < 45 and H < 5: k = 5
    elif b in ("house", "terrace") or (f["area"] < 160 and H < 12): k = 1
    else: k = 0
    blds.append([f["id"], k, round(H, 1), round(ground, 1), [round(v, 1) for xy in ring for v in xy], col, ex])
# the CTA's "Future Transit Station" easement (PD 136, CTA Easement Area Map): 30 x 100 ft at Atrium Village's north-west
# corner, against the right of way's east line, from Division St's south lot line south; surface parking today.
ese = [-13.0, 6.3, -3.9, 6.3, -3.9, 36.8, -13.0, 36.8]
js = ("// Generated by model-library/division-orleans-area/refs/make-footprints.py. Don't edit by hand. Footprints (c) OpenStreetMap contributors\n"
      "// (ODbL); heights from the 2022 Cook County LiDAR (ISGS); roof colours from USDA NAIP 2019; tower heights the LiDAR\n"
      "// can't see from PD 136 (SO2019-5519). [osm id, kind, height, ground, ring x,z..., roof rgb, extra]: see the module.\n"
      "export const BUILDINGS = " + json.dumps(blds, separators=(",", ":")) + ";\n"
      "export const PARKING = " + json.dumps(parks, separators=(",", ":")) + ";\n"
      "export const EASEMENT = " + json.dumps(ese) + ";\n")
open(OUT, "w").write(js)
print(len(blds), "buildings,", len(parks), "lots;", len(js) // 1024, "KB; skipped", len(skipped))
for s in skipped: print("  skip", s)
for b in blds:
    if b[6].get("n") or b[6].get("t"): print(b[0], b[1], b[2], b[6])
