# python3 -I summarise.py <refs dir>: prints the park's OSM features (local metres) and LiDAR heights for the model.
import sys, os, json, csv
D = sys.argv[1]
o = json.load(open(os.path.join(D, "osm-local.json")))
g = {}
for r in csv.DictReader(open(os.path.join(D, "lidar-grid.csv"))):
    try: g[(int(r["x"]), int(r["z"]))] = (float(r["dtm_m"]), float(r["dsm_m"]))
    except ValueError: pass
def h(pts):
    xs = [p[0] for p in pts]; zs = [p[1] for p in pts]
    a, b, c, d = min(xs), max(xs), min(zs), max(zs)
    hs = sorted(v[1] - v[0] for (x, z), v in g.items() if a <= x <= b and c <= z <= d)
    gr = sorted(v[0] for (x, z), v in g.items() if a <= x <= b and c <= z <= d)
    q = lambda s, f: round(s[int(f * (len(s) - 1))], 1) if s else None
    return f"x {a:.0f}..{b:.0f} z {c:.0f}..{d:.0f} n{len(pts)} dtm {q(gr,0.5)} h50 {q(hs,0.5)} h90 {q(hs,0.9)} max {q(hs,1)}"
inpark = lambda pts: pts and all(-200 < p[0] < 280 and -250 < p[1] < 310 for p in pts)
KEYS = ("building", "building:part", "man_made", "bridge", "leisure", "tourism", "amenity", "natural", "landuse", "water", "historic")
for w in o["ways"]:
    t = w["tags"]
    if not inpark(w["pts"]): continue
    if t.get("highway") and not (t.get("bridge") or t.get("name")): continue
    if not (any(k in t for k in KEYS) or t.get("name")): continue
    if t.get("highway") and t.get("highway") not in ("footway", "pedestrian", "path", "steps"): continue
    s = {k: v for k, v in t.items() if k in KEYS + ("name", "highway", "layer", "height", "building:levels", "min_height", "surface", "sport")}
    print(w["id"], s, h(w["pts"]))
for n in o["nodes"]:
    if -200 < n["pt"][0] < 280 and -250 < n["pt"][1] < 310:
        print("node", n["id"], {k: v for k, v in n["tags"].items() if k in ("name", "tourism", "amenity", "artwork_type")}, n["pt"])
tr = [p for p in o["trees"] if -180 < p[0] < 270 and -240 < p[1] < 300]
print(len(tr), "trees in area")
gr = sorted(v[0] for v in g.values()); print("dtm range", gr[0], gr[len(gr)//10], gr[len(gr)//2], gr[-len(gr)//10], gr[-1])
