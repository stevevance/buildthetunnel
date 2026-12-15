# python3 -I model-library/maggie-daley-park/scripts/prep.py <overpass.json> [--emit]
# Reads the Overpass response and data/lidar-grid.csv, samples the LiDAR DSM at each OSM tree and on
# 2 m grids over the climbing wall and the play garden (cached as CSV), prints what it finds, and with --emit writes the
# data block of maggie-daley-park.js (between "// <data>" and "// </data>"). Local metres about -87.6195, 41.8826.
import csv, json, math, os, sys, urllib.parse, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.abspath(os.path.join(HERE, ".."))
DATA = os.path.join(MODEL, "data")
LON0, LAT0 = -87.6195, 41.8826
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111070
FT = 0.3048006096
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
loc = lambda p: (round((p["lon"] - LON0) * KX, 2), round((LAT0 - p["lat"]) * KZ, 2))

def sample(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        c = pts[i:i + 80]
        geom = {"points": [[LON0 + x / KX, LAT0 - z / KZ] for x, z in c], "spatialReference": {"wkid": 4326}}
        data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        vals = {}
        for _ in range(3):
            try:
                with urllib.request.urlopen(SVC.format(kind), data=data, timeout=60) as r:
                    for s in json.load(r).get("samples", []):
                        try: vals[s["locationId"]] = float(s["value"]) * FT
                        except (KeyError, ValueError): pass
                break
            except Exception as e:
                print("retry", kind, e, file=sys.stderr)
        out += [vals.get(j) for j in range(len(c))]
    return out

def cached(name, pts, kinds):
    path = os.path.join(DATA, name)
    if os.path.exists(path):
        return [[float(v) if v else None for v in r] for r in list(csv.reader(open(path)))[1:]]
    cols = [sample(k, pts) for k in kinds]
    rows = [[x, z] + [c[i] for c in cols] for i, (x, z) in enumerate(pts)]
    with open(path, "w") as f:
        f.write("x,z," + ",".join(k.lower() + "_m" for k in kinds) + "\n")
        for r in rows: f.write(",".join("" if v is None else str(round(v, 2)) for v in r) + "\n")
    return rows

def inside(pt, ring):
    x, z = pt; c = False
    for i in range(len(ring)):
        x1, z1 = ring[i]; x2, z2 = ring[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
    return c

js = json.load(open(sys.argv[1]))
els = {(e["type"], e["id"]): e for e in js["elements"]}
park_el = els[("way", 224231352)]
PARK = [loc(p) for p in park_el["geometry"]][:-1]
trees_osm = [loc(e) for e in js["elements"] if e["type"] == "node" and inside(loc(e), PARK)]
ways = [e for e in js["elements"] if e["type"] == "way" and e.get("geometry")]
def wl(e): return [loc(p) for p in e["geometry"]]
def cen(g): return (sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g))
inpark = [e for e in ways if e["id"] != 224231352 and inside(cen(wl(e)), PARK)]
# keep a trimmed copy of what the model uses
json.dump({"note": "OSM (ODbL), Overpass 2026-12-13, ways and tree nodes inside Maggie Daley Park (way 224231352)",
           "elements": [park_el] + inpark + [e for e in js["elements"] if e["type"] == "node" and inside(loc(e), PARK)]},
          open(os.path.join(DATA, "osm.json"), "w"))

# ---- LiDAR ----
grid = [[float(v) if v else None for v in r] for r in list(csv.reader(open(os.path.join(DATA, "lidar-grid.csv"))))[1:]]
col = [g for g in grid if -106 <= g[0] <= -98 and -140 <= g[1] <= 140 and g[4] is not None]
col_d = sorted(g[4] for g in col)
Y0 = col_d[len(col_d) // 2]
print("Columbus Dr DTM median (street grade)", round(Y0, 2), "n", len(col_d), "range", round(col_d[0], 2), round(col_d[-1], 2))
ran = sorted(g[4] for g in grid if -80 <= g[0] <= 150 and -206 <= g[1] <= -196 and g[4] is not None)
print("Randolph DTM", [round(v, 2) for v in ran[::max(1, len(ran) // 8)]])
pk = [g for g in grid if inside((g[0], g[1]), PARK) and g[4] is not None]
print("park DTM above grade: min", round(min(g[4] for g in pk) - Y0, 2), "max", round(max(g[4] for g in pk) - Y0, 2))

OFFS = [(0, 0), (1.5, 0), (-1.5, 0), (0, 1.5), (0, -1.5)]
tp = [(x + dx, z + dz) for x, z in trees_osm for dx, dz in OFFS]
tr = cached("lidar-trees.csv", tp, ["DTM", "DSM"])
TREES = []
for i, (x, z) in enumerate(trees_osm):
    rs = tr[i * 5:(i + 1) * 5]
    d = [r[2] for r in rs if r[2] is not None]; s = [r[3] for r in rs if r[3] is not None]
    h = (max(s) - min(d)) if d and s else None
    TREES.append((x, z, h))
hs = sorted(t[2] for t in TREES if t[2] is not None)
print("trees", len(TREES), "heights q10/50/90", [round(hs[int(len(hs) * q)], 1) for q in (0.1, 0.5, 0.9)] if hs else None)

def fine(name, x0, x1, z0, z1, st=2.0):
    pts = [(x0 + i * st, z0 + j * st) for i in range(int((x1 - x0) / st) + 1) for j in range(int((z1 - z0) / st) + 1)]
    return cached(name, pts, ["DTM", "DSM"])
FW = {"wall": fine("lidar-wall.csv", -30, 100, -190, -95), "play": fine("lidar-play.csv", 0, 145, 0, 125)}
tset = [(x, z) for x, z, _ in TREES]
CL = {}
for k, rows in FW.items():
    hi = {(r[0], r[1]): r[3] - r[2] for r in rows if r[2] is not None and r[3] is not None and r[3] - r[2] > 2.5
          and min(((r[0] - a) ** 2 + (r[1] - b) ** 2) for a, b in tset) > 9}
    seen, comps = set(), []
    for p in hi:
        if p in seen: continue
        st, comp = [p], []
        seen.add(p)
        while st:
            q = st.pop(); comp.append(q)
            for dx in (-2, 0, 2):
                for dz in (-2, 0, 2):
                    n = (q[0] + dx, q[1] + dz)
                    if n in hi and n not in seen: seen.add(n); st.append(n)
        comps.append(comp)
    comps.sort(key=lambda c: -len(c))
    CL[k] = []
    for c in comps:
        xs = [p[0] for p in c]; zs = [p[1] for p in c]
        dsm = {(r[0], r[1]): (r[2], r[3]) for r in rows if r[2] is not None}
        CL[k].append([min(xs) - 1, max(xs) + 1, min(zs) - 1, max(zs) + 1, round(max(dsm[p][1] for p in c) - Y0, 1),
                      round(min(dsm[p][0] for p in c) - Y0, 1), len(c)])
    for c in comps[:14]:
        xs = [p[0] for p in c]; zs = [p[1] for p in c]; h = sorted(hi[p] for p in c)
        top = max(c, key=lambda p: hi[p])
        print(k, "n", len(c), f"x {min(xs):.0f}..{max(xs):.0f} z {min(zs):.0f}..{max(zs):.0f}",
              "h med", round(h[len(h) // 2], 1), "max", round(h[-1], 1), "at", top)

for e in inpark:
    t = e.get("tags", {})
    if "building" in t:
        g = wl(e)
        pts = [(x, z) for x, z in [cen(g)]]
        print("building", e["id"], t.get("building"), t.get("name", ""), "centre", [round(v, 1) for v in cen(g)])

if "--emit" in sys.argv:
    Y0R = round(Y0, 2)
    # terrain: the coarse grid, cropped to the park's bounds plus one step, as decimetres above street grade
    xs = sorted({g[0] for g in grid}); zs = sorted({g[1] for g in grid})
    bx0, bx1 = min(p[0] for p in PARK), max(p[0] for p in PARK); bz0, bz1 = min(p[1] for p in PARK), max(p[1] for p in PARK)
    gx = [x for x in xs if bx0 - 7 <= x <= bx1 + 7]; gz = [z for z in zs if bz0 - 7 <= z <= bz1 + 7]
    look = {(g[0], g[1]): g[4] for g in grid}
    vals = []
    for z in gz:
        for x in gx:
            v = look.get((x, z)); vals.append(0 if v is None else round((v - Y0) * 10))
    simp = lambda g: [[round(x, 1), round(z, 1)] for x, z in g]
    def kind(e):
        t = e["tags"]
        if t.get("tunnel") or t.get("indoor") or t.get("level") == "-1": return None
        if t.get("bridge") and t.get("highway") != "path": return None
        if t.get("name") == "Skating Ribbon": return "ribbon"
        if t.get("highway") in ("footway", "path", "steps", "cycleway", "pedestrian"):
            return "plaza" if t.get("area") == "yes" else "path"
        if t.get("leisure") == "pitch" and t.get("sport") == "tennis": return "court"
        if t.get("leisure") == "playground": return "play"
        if t.get("leisure") == "garden": return "bed"
        if t.get("landuse") in ("meadow", "grass", "construction"): return "meadow"
        if t.get("leisure") == "miniature_golf": return "golf"
        if t.get("building"): return "building"
        return None
    F = {}
    for e in inpark:
        k = kind(e)
        if k: F.setdefault(k, []).append({"id": e["id"], "g": simp(wl(e)), **({"n": e["tags"]["name"]} if "name" in e["tags"] else {}),
                                     **({"b": e["tags"]["building"]} if k == "building" else {})})
    T = [[round(x, 1), round(z, 1), round(h, 1) if h else 0] for x, z, h in TREES]
    # building heights: DSM minus the lowest DTM, over every LiDAR sample inside the footprint (coarse and fine grids)
    allpts = [(g[0], g[1], g[4], g[5]) for g in grid if g[4] is not None and g[5] is not None]
    for rows in FW.values(): allpts += [(r[0], r[1], r[2], r[3]) for r in rows if r[2] is not None and r[3] is not None]
    for b in F.get("building", []):
        g = b["g"]; x0, x1 = min(p[0] for p in g), max(p[0] for p in g); z0, z1 = min(p[1] for p in g), max(p[1] for p in g)
        ins = [p for p in allpts if x0 <= p[0] <= x1 and z0 <= p[1] <= z1 and inside((p[0], p[1]), g)]
        if ins:
            s = sorted(p[3] for p in ins)
            b["top"] = round(s[len(s) // 2] - Y0, 1); b["base"] = round(min(p[2] for p in ins) - Y0, 1); b["ns"] = len(ins)
        print("bldg", b["id"], b.get("top"), b.get("base"), b.get("ns"))
    data_cl = CL
    data = {"y0": Y0R, "park": simp(PARK), "grid": {"x0": gx[0], "z0": gz[0], "step": round(gx[1] - gx[0], 3), "nx": len(gx), "nz": len(gz), "dm": vals},
            "f": F, "trees": T}
    # tall-object clusters (DSM - DTM > 2.5 m, away from OSM trees): [x0, x1, z0, z1, top, base, cells], above grade
    data["clusters"] = data_cl

    # ---- The climbing wall (OSM "Climbing Park", relation 5813084) and the rest areas beside the skating ribbon ----
    # data/osm-rinks.json: relations 5514581 (the ice rink: the ribbon's outer and inner edges) and 5813084, from
    # data/osm-rinks.ql. A second 2 m LiDAR grid (lidar-wall2.csv) covers the climbing park south of lidar-wall.csv.
    rk = json.load(open(os.path.join(DATA, "osm-rinks.json")))["elements"]
    rel = {e["id"]: e for e in rk}
    mem = lambda r, role: [[loc(p) for p in m["geometry"]] for m in rel[r]["members"] if m["role"] == role]
    CLIMB = [g[:-1] if g[0] == g[-1] else g for g in mem(5813084, "outer")]
    RINK = mem(5514581, "outer")[0]
    wall2 = fine("lidar-wall2.csv", -44, 52, -96, -72)
    cells = {}
    for r in FW["wall"] + wall2:
        if r[2] is None or r[3] is None: continue
        if not any(inside((r[0], r[1]), g) or any(inside((r[0] + dx, r[1] + dz), g) for dx, dz in ((2, 0), (-2, 0), (0, 2), (0, -2))) for g in CLIMB): continue
        if r[3] - r[2] < 3 or min(((r[0] - a) ** 2 + (r[1] - b) ** 2) for a, b in tset) <= 9: continue
        cells[(r[0], r[1])] = [r[0], r[1], round(r[3] - Y0, 1), round(r[2] - Y0, 1)]
    hs2 = sorted(c[2] - c[3] for c in cells.values())
    print("climbing cells", len(cells), "height above ground q50/q90/max", [round(hs2[int(len(hs2) * q)], 1) for q in (0.5, 0.9)], round(hs2[-1], 1))
    # rest areas: where OSM's connector footways (north 1278682511, south 1278682510) meet the rink's outer edge, a
    # paved pad along that edge 22 m long and 5 m deep (assumed), benches every 3 m along its back facing the ice
    ring = RINK[:-1] if RINK[0] == RINK[-1] else RINK
    dense = []
    for i in range(len(ring)):
        (x1, z1), (x2, z2) = ring[i], ring[(i + 1) % len(ring)]
        n = max(1, int(math.hypot(x2 - x1, z2 - z1) / 0.5))
        dense += [(x1 + (x2 - x1) * k / n, z1 + (z2 - z1) * k / n) for k in range(n)]
    REST = []
    for wid, name in ((1278682511, "north"), (1278682510, "south")):
        w = els[("way", wid)]; g = wl(w)
        end = min(g, key=lambda p: min((p[0] - a) ** 2 + (p[1] - b) ** 2 for a, b in dense))
        k0 = min(range(len(dense)), key=lambda k: (dense[k][0] - end[0]) ** 2 + (dense[k][1] - end[1]) ** 2)
        arc = [dense[(k0 + k) % len(dense)] for k in range(-22, 23, 2)]   # +-11 m at 0.5 m a step
        def out(k):
            a, b = arc[max(k - 1, 0)], arc[min(k + 1, len(arc) - 1)]
            tx, tz = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, tz); nx, nz = -tz / L, tx / L
            p = arc[k]
            return (nx, nz) if not inside((p[0] + nx, p[1] + nz), ring) else (-nx, -nz)
        N = [out(k) for k in range(len(arc))]
        back = [(p[0] + n[0] * 5, p[1] + n[1] * 5) for p, n in zip(arc, N)]
        poly = [list(map(lambda v: round(v, 1), p)) for p in arc + back[::-1]]
        benches = []
        for k in range(1, len(arc) - 1, 3):
            p, n = arc[k], N[k]
            benches.append([round(p[0] + n[0] * 4.2, 1), round(p[1] + n[1] * 4.2, 1), round(math.atan2(-n[0], -n[1]), 2)])
        REST.append({"n": name, "way": wid, "g": poly, "benches": benches})
        print("rest", name, "at", [round(v, 1) for v in end], "benches", len(benches))
    data["climb"] = {"outlines": [simp(g) for g in CLIMB], "cells": sorted(cells.values())}
    data["rest"] = REST
    path = os.path.join(MODEL, "maggie-daley-park.js")
    src = open(path).read()
    a = src.index("// <data>"); b = src.index("// </data>")
    block = "// <data>\n// Generated by model-library/maggie-daley-park/scripts/prep.py from OSM and the 2022 LiDAR; do not edit by hand.\nconst D = " + json.dumps(data, separators=(",", ":")) + ";\n"
    open(path, "w").write(src[:a] + block + src[b:])
    print("emitted", len(block), "bytes;", {k: len(v) for k, v in F.items()})
