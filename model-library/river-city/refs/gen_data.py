# River City: write the module's data block (between "// <data>" and "// </data>" in ../river-city.js) from spine.json (LiDAR,
# OSM, Goldberg's plan), osm-raw.json (OSM, November-December 2026) and the LiDAR grid (trees). v3. python3.11 gen_data.py
import re
from lidar_grid import *
from scipy.ndimage import maximum_filter
J = json.load(open(f"{HERE}/spine.json")); sp = np.array(J["spine"])
FL = lambda v: int(round((v - 13.7) / 2.66))          # the LiDAR's roofs stand at 35.0, 37.6, 40.3, 42.8, 48.1, 50.9, 53.6: whole floors
pods = []
for row in J["pods"]:
    r = []
    for k, (f, a, b) in enumerate(row):
        nb = FL(b) if k + 1 < len(row) else 0
        r.append([f, max(8, FL(a)), max(8, nb) if k + 1 < len(row) else 0])
    for k in range(len(r)):                             # a wide bay never stands above the narrow ones beside it
        if k + 1 < len(r): r[k][2] = min(r[k][2], r[k][1], r[k + 1][1])
    pods.append(r)
# the tips' bays share their LiDAR cells with the drop beside them: read off the clean cells and river-2014-north-end-wall.jpg
pods[0][0][1] = 11; pods[1][0][1] = 15; pods[1][0][2] = 13
el = {e["id"]: e for e in osm}
r1 = lambda a: [[round(float(x), 1), round(float(z), 1)] for x, z in a]
def poly(i):
    g = el[i]["geometry"]; p = loc(g); return p[:-1] if g[0] == g[-1] else p
podium, rot, roofpark = poly(1576810827), poly(1007423270), poly(1576810868)
rc = rot.mean(0); rr = float(np.hypot(*(rot - rc).T).mean())
SITE = np.array([(-58, -72), (-14, -78), (69, -78), (69, 37.5), (44, 37.5), (44, 88), (69, 95), (69, 126), (-30, 126), (-50, 80), (-58, 0)], float)
def inside(p, q):
    x, z = p; s = False
    for (a, b), (c, d) in zip(q, np.roll(q, 1, 0)):
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a: s = not s
    return s
frac = lambda e: np.mean([inside(p, SITE) for p in loc(e["geometry"])])
piers = [r1(poly(e["id"])) for e in el.values() if e["tags"].get("man_made") == "pier" and e["tags"].get("area") == "yes" and "geometry" in e and frac(e) > 0.5]
gardens = [r1(poly(e["id"])) for e in el.values() if e["tags"].get("leisure") == "garden" and "geometry" in e and frac(e) > 0.6]
for e in el.values():
    if "building" in e["tags"] and "geometry" in e:
        g = loc(e["geometry"]); print("building", e["id"], e["tags"].get("name", ""), "x", g[:, 0].min().round(), g[:, 0].max().round(), "z", g[:, 1].min().round(), g[:, 1].max().round(), "in site %.2f" % frac(e))
# trees: LiDAR local maxima on the park (3-13 m over it) and on the ground, outside the S; at least 4 m apart
cand = []
for i, j in zip(*np.where(h == maximum_filter(h, size=(6, 8)))):
    x, z, v = float(X[i, j]), float(Z[i, j]), float(h[i, j])
    if np.hypot(sp[:, 0] - x, sp[:, 1] - z).min() < 17.5 or np.hypot(x - rc[0], z - rc[1]) < rr + 2: continue
    if inside((x, z), roofpark) and 17 < v < 28 and x < 62.5: cand.append((v - 14, x, z, 14))
    elif inside((x, z), SITE) and not inside((x, z), roofpark) and 4 < v < 16 and x > -44 and (z > 72 or z < -80): cand.append((v, x, z, 0))
trees = []
for v, x, z, y in sorted(cand, reverse=True):
    if all(np.hypot(x - t[0], z - t[1]) > 4 for t in trees): trees.append([round(x, 1), round(z, 1), y, round(v, 1)])
out = "\n".join([
  "// <data> written by model-library/river-city/refs/gen_data.py; local metres round RIVER_CITY_CENTRE, x east, z south",
  "// the spine every 2.5 m, north tip to south tip: [x, z, half width left, right]",
  "const SPINE = " + json.dumps(J["spine"]) + ";",
  "// the narrow bays, left and right of the spine: [place along it (index), floors, floors of the wide bay after it]",
  "const PODS = " + json.dumps(pods) + ";",
  "const PODIUM = " + json.dumps(r1(podium)) + ";                 // OSM 1576810827 (River City Self Park)",
  "const ROOF_PARK = " + json.dumps(r1(roofpark)) + ";                 // OSM 1576810868 (River Road Park, rooftop)",
  "const ROTUNDA = %s;                 // OSM 1007423270: centre and radius" % json.dumps([round(float(rc[0]), 1), round(float(rc[1]), 1), round(rr, 1)]),
  "const PIERS = " + json.dumps(piers) + ";",
  "const GARDENS = " + json.dumps(gardens) + ";",
  "const LOTS = " + json.dumps([r1(poly(305815469))]) + ";                 // OSM 305815469 (800 S Wells, surface)",
  "const QUAY = " + json.dumps(r1(loc(el[1004775756]["geometry"]))) + ";                 // OSM 1004775756, the harbour's edge",
  "const TREES = " + json.dumps(trees) + ";                 // [x, z, base, height] from LiDAR peaks",
  "const SITE = " + json.dumps(r1(SITE)) + ";",
  "// </data>"])
f = f"{HERE}/../river-city.js"; src = open(f).read()
src = re.sub(r"// <data>.*?// </data>", lambda m: out, src, flags=re.S); open(f, "w").write(src)
print(len(sp), "spine pts;", len(piers), "piers;", len(gardens), "gardens;", len(trees), "trees"); print(pods)
