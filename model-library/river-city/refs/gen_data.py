# River City: write the module's data block (between "// <data>" and "// </data>" in model-library/river-city/river-city.js) from
# spine.json (LiDAR), osm-raw.json (OSM, November-December 2026) and the LiDAR grid (trees). python3 gen_data.py
import re
from lidar_grid import *
from matplotlib.path import Path as MPath
from scipy.ndimage import maximum_filter, uniform_filter1d
sp = np.array(json.load(open("spine.json")), float)
# smooth widths, clamp to what the LiDAR shows away from the joins (9.5-14 m each side of the spine)
for c in (2, 3): sp[:, c] = np.clip(uniform_filter1d(np.clip(sp[:, c], 9.5, 14.5), 5, mode="nearest"), 9.5, 14)
t0 = sp[1, :2] - sp[0, :2]; t0 /= np.linalg.norm(t0); t1 = sp[-1, :2] - sp[-2, :2]; t1 /= np.linalg.norm(t1)
head = sp[0].copy(); head[:2] = sp[0, :2] - 3.5 * t0      # the north tip, x = -9 (hillshade)
tail = sp[-1].copy(); tail[:2] = sp[-1, :2] + 5.0 * t1    # the south tip, x = 9.5
sp = np.vstack([head, sp, tail])
el = {e["id"]: e for e in json.load(open("osm-raw.json"))["elements"]}
r1 = lambda a: [[round(float(x), 1), round(float(z), 1)] for x, z in a]
poly = lambda i: loc(el[i]["geometry"])[:-1] if el[i]["geometry"][0] == el[i]["geometry"][-1] else loc(el[i]["geometry"])
podium = poly(1576810827); rot = poly(1007423270); roofpark = poly(1576810868)
rc = rot.mean(0); rr = float(np.hypot(*(rot - rc).T).mean())
SITE = np.array([(-58, -70), (-12, -70), (-12, -58), (66, -58), (66, 37), (44, 37), (44, 88), (69, 95), (69, 126), (-30, 126), (-50, 80), (-58, 0)], float)
sitep = MPath(SITE)
piers = [r1(poly(e["id"])) for e in el.values() if e["tags"].get("man_made") == "pier" and e["tags"].get("area") == "yes" and "geometry" in e and sitep.contains_points(loc(e["geometry"])).mean() > 0.5]
gardens = [r1(poly(e["id"])) for e in el.values() if e["tags"].get("leisure") == "garden" and "geometry" in e and sitep.contains_points(loc(e["geometry"])).mean() > 0.6]
lots = [r1(poly(305815469))]
quay = r1(loc(el[1004775756]["geometry"]))
# trees: LiDAR local maxima (5 m window) on the podium roof (16-27 m) and on the ground (4-16 m), outside the tower band
h = dsm - 178.7
pk = (h == maximum_filter(h, size=6))
band = MPath(np.vstack([sp[:, :2] + 0 * sp[:, :2]]))
def in_band(x, z):
    d = np.hypot(sp[:, 0] - x, sp[:, 1] - z); i = np.argmin(d); return d[i] < 15
trees = []
pp, gp = MPath(podium), sitep
for i, j in zip(*np.where(pk)):
    x, z, v = X[i, j], Z[i, j], h[i, j]
    if in_band(x, z) or np.hypot(x - rc[0], z - rc[1]) < rr + 2: continue
    if pp.contains_point((x, z)) and 16.5 < v < 27: trees.append([round(x, 1), round(z, 1), 14, round(v - 14, 1)])
    elif gp.contains_point((x, z)) and not pp.contains_point((x, z)) and 4 < v < 16 and x > -44: trees.append([round(x, 1), round(z, 1), 0, round(v, 1)])
out = "\n".join([
  "// <data> written by model-library/river-city/refs/gen_data.py; local metres round RIVER_CITY_CENTRE, x east, z south",
  "// the spine every ~2.6 m: [x, z, half width left, right, LiDAR slab height left, middle (the atrium), right]",
  "const SPINE = " + json.dumps([[round(float(v), 1) for v in r] for r in sp]) + ";",
  "const PODIUM = " + json.dumps(r1(podium)) + ";                 // OSM 1576810827 (River City Self Park)",
  "const ROOF_PARK = " + json.dumps(r1(roofpark)) + ";                 // OSM 1576810868 (River Road Park, rooftop)",
  "const ROTUNDA = %s;                 // OSM 1007423270: centre and radius" % json.dumps([round(float(rc[0]), 1), round(float(rc[1]), 1), round(rr, 1)]),
  "const PIERS = " + json.dumps(piers) + ";",
  "const GARDENS = " + json.dumps(gardens) + ";",
  "const LOTS = " + json.dumps(lots) + ";                 // OSM 305815469 (800 S Wells, surface)",
  "const QUAY = " + json.dumps(quay) + ";                 // OSM 1004775756, the harbour's edge",
  "const TREES = " + json.dumps(trees) + ";                 // [x, z, base, height] from LiDAR peaks",
  "const SITE = " + json.dumps(r1(SITE)) + ";",
  "// </data>"])
f = "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/river-city/river-city.js"
src = open(f).read() if os.path.exists(f) else ""
if "// <data>" in src: src = re.sub(r"// <data>.*?// </data>", lambda m: out, src, flags=re.S); open(f, "w").write(src)
else: open("data-block.js", "w").write(out)
print(len(sp), "spine pts;", len(piers), "piers;", len(gardens), "gardens;", len(trees), "trees; rotunda", rc.round(1), round(rr, 1))
print("podium", r1(podium)); print("lot", lots)
