# python3 -I generate.py <project root>: builds model-library/millennium-park/millennium-park.js from model-library/millennium-park/refs/module.template.js
# and the measured data: OSM (osm-local.json, local metres about MILLENNIUM_PARK_CENTRE) and the 2022 Cook County
# LiDAR grid (lidar-grid.csv, 4 m). Writes the data as one JSON block in place of /*DATA*/ and prints what it measured.
# The ground and the Lurie Garden come from garden.py, so run it with a Python that has shapely 2.1+, numpy and Pillow:
#   python3 -m venv <somewhere> && <somewhere>/bin/pip install shapely numpy pillow
import sys, os, json, csv, math, base64, struct, statistics
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import garden
ROOT = sys.argv[1]; D = os.path.join(ROOT, "model-library/millennium-park/refs")
BASE = 181.5                      # y = 0, NAVD88 m: Michigan Ave's sidewalk by the park (LiDAR bare earth 181.3-182.6)
o = json.load(open(os.path.join(D, "osm-local.json")))
W = {w["id"]: w for w in o["ways"]}
G = {}
for r in csv.DictReader(open(os.path.join(D, "lidar-grid.csv"))):
    try: G[(int(r["x"]), int(r["z"]))] = (float(r["dtm_m"]), float(r["dsm_m"]))
    except ValueError: pass
def near(x, z):
    return (int(round(x / 4)) * 4, int(round(z / 4)) * 4)
def dtm(x, z):                    # bilinear on the 4 m grid
    x0, z0 = math.floor(x / 4) * 4, math.floor(z / 4) * 4; fx, fz = (x - x0) / 4, (z - z0) / 4
    v = [G.get((x0 + a, z0 + b), (None,))[0] for a, b in ((0, 0), (4, 0), (0, 4), (4, 4))]
    if None in v: v = [q for q in v if q is not None] or [BASE]; return sum(v) / len(v)
    return (v[0] * (1 - fx) + v[1] * fx) * (1 - fz) + (v[2] * (1 - fx) + v[3] * fx) * fz
def dsm_max(x, z, r=4):
    return max([G[k][1] for k in ((x0, z0) for x0 in range(near(x, z)[0] - r, near(x, z)[0] + r + 1, 4)
                                  for z0 in range(near(x, z)[1] - r, near(x, z)[1] + r + 1, 4)) if k in G] or [BASE])
def inside(p, poly):
    x, z = p; c = False
    for i in range(len(poly)):
        (x1, z1), (x2, z2) = poly[i], poly[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
    return c
def bbox(pts):
    return min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts)
def gridpts(poly):
    a, b, c, d = bbox(poly)
    return [k for k in G if a <= k[0] <= c and b <= k[1] <= d and inside(k, poly)]
def roof(poly, q=0.9):            # LiDAR surface quantile over the polygon, y metres
    v = sorted(G[k][1] for k in gridpts(poly))
    return round(v[int(q * (len(v) - 1))] - BASE, 2) if v else None
R = lambda pts, n=1: [[round(x, n), round(z, n)] for x, z in pts]
pts = lambda i: W[str(i)]["pts"][:-1] if W[str(i)]["pts"][0] == W[str(i)]["pts"][-1] else W[str(i)]["pts"]
out, log = {"base": BASE}, []
# ---- the site: the park (OSM 23888253) out to its curbs (sidewalks 4 m, assumed), and the terrain on a 2.5 m grid
park = pts(23888253); a, b, c, d = bbox(park)
site = [math.floor(a - 4), math.floor(b - 4), math.ceil(c + 4), math.ceil(d + 4)]
out["site"] = site; log.append(f"park bbox {a:.1f} {b:.1f} {c:.1f} {d:.1f}; site {site}")
for nm in ("Michigan Avenue", "East Randolph Street", "North Columbus Drive", "South Columbus Drive", "East Monroe Street"):
    ws = [w for w in o["ways"] if w["tags"].get("name") == nm and w["tags"].get("highway") and not w["tags"].get("layer", "").startswith("-")]
    p = [q for w in ws for q in w["pts"] if -200 < q[0] < 260 and -260 < q[1] < 260]
    if p: log.append(f"{nm}: mean x {statistics.mean(q[0] for q in p):.1f} z {statistics.mean(q[1] for q in p):.1f} (n {len(p)})")
S = 2.5; nx, nz = int((site[2] - site[0]) / S), int((site[3] - site[1]) / S)
H = [int(round((dtm(site[0] + i * S, site[1] + j * S) - BASE) * 100)) for j in range(nz + 1) for i in range(nx + 1)]
out["terrain"] = {"x0": site[0], "z0": site[1], "step": S, "nx": nx, "nz": nz, "h": garden.ints(H[k] - (H[k - 1] if k % (nx + 1) else 0) - (H[k - nx - 1] if k > nx else 0) + (H[k - nx - 2] if k > nx and k % (nx + 1) else 0) for k in range(len(H)))}
def hAt(x, z):                    # the same bilinear ground as hAt() in the module
    fx, fz = (x - site[0]) / S, (z - site[1]) / S; i, j = math.floor(fx), math.floor(fz); u, w = fx - i, fz - j
    hv = lambda a, b: H[max(0, min(nz, b)) * (nx + 1) + max(0, min(nx, a))] / 100
    return (hv(i, j) * (1 - u) + hv(i + 1, j) * u) * (1 - w) + (hv(i, j + 1) * (1 - u) + hv(i + 1, j + 1) * u) * w
log.append(f"terrain {nx}x{nz} cells, y {min(H)/100:.2f}..{max(H)/100:.2f}")
# ---- buildings: OSM outlines, roofs from the LiDAR surface (90th percentile)
B = {"pavilion": 126978545, "exelonNW": 234847963, "exelonNE": 234847961, "exelonSW": 126977943, "exelonSE": 126977944,
     "harris": 234847962, "peristyle": 231253695, "crownN": 126945440, "crownS": 126945441, "cycle": 234847842,
     "parkGrill": 210671718, "cloudGate": 137060274, "lurie": 126945427, "lawn": 115914077, "rink": 764578897,
     "boeingN": 764586423, "fountain": 575059867}
out["b"] = {}
for k, i in B.items():
    p = pts(i); out["b"][k] = {"pts": R(p), "roof": roof(p), "ground": round(min(dtm(x, z) for x, z in p) - BASE, 2)}
    log.append(f"{k} (way {i}): bbox {[round(v, 1) for v in bbox(p)]} roof90 {out['b'][k]['roof']} ground {out['b'][k]['ground']}")
pv = pts(126978545); log.append(f"pavilion LiDAR max {roof(pv, 1.0)}")
lawn = pts(115914077)
v = sorted(G[k][1] - G[k][0] for k in gridpts(lawn)); log.append(f"Great Lawn DSM-DTM p95 {v[int(.95*len(v))]:.1f} p99 {v[int(.99*len(v))]:.1f}")
# Harris's entry on Randolph: the run of x along the park's north edge where the surface stands 3 m or more over the ground
hx = [x for x in range(24, 96, 4) if max(G.get((x, z), (0, 0))[1] - G.get((x, z), (0, 0))[0] for z in range(-176, -163, 4)) > 3]
log.append(f"Harris north strip, x with structures > 3 m: {hx}")
log.append(f"Harris north strip surface p90 {roof([[24,-178],[96,-178],[96,-162],[24,-162]])}")
# ---- the BP Bridge (centreline OSM 25026666): deck from the LiDAR surface, smoothed; ends on the ground
bp = W["25026666"]["pts"]
raw = [max(dsm_max(x, z, 0) - 1.0, dtm(x, z)) - BASE for x, z in bp]
med = [statistics.median(raw[max(0, i - 3): i + 4]) for i in range(len(raw))]
out["bp"] = [[round(x, 1), round(z, 1), round(y, 2)] for (x, z), y in zip(bp, med)]
log.append(f"BP bridge {len(bp)} pts, ends ({bp[0][0]:.0f},{bp[0][1]:.0f}) y {med[0]:.1f} / ({bp[-1][0]:.0f},{bp[-1][1]:.0f}) y {med[-1]:.1f}, max y {max(med):.1f}")
log.append("BP ground y along: " + " ".join(f"{dtm(x, z) - BASE:.1f}" for x, z in bp[::6]))
# ---- the Nichols Bridgeway (OSM 90707301): sampled every 4 m, deck = the LiDAR surface where it stands over the ground
nb = W["90707301"]["pts"]; L = []
for (x1, z1), (x2, z2) in zip(nb, nb[1:]):
    n = max(1, int(math.hypot(x2 - x1, z2 - z1) / 4))
    L += [(x1 + (x2 - x1) * t / n, z1 + (z2 - z1) * t / n) for t in range(n)]
L.append(tuple(nb[-1]))
prof = [(x, z, G.get(near(x, z), (BASE, BASE))[1] - BASE, dtm(x, z) - BASE) for x, z in L]
out["nichols"] = [[round(x, 1), round(z, 1), round(s, 2), round(g, 2)] for x, z, s, g in prof]
log.append("Nichols (z: surface/ground): " + " ".join(f"{z:.0f}:{s:.1f}/{g:.1f}" for x, z, s, g in prof))
# ---- trees: OSM natural=tree in the site, heights from the LiDAR (highest surface within 4 m, less the ground)
T = []
for x, z in o["trees"]:
    if not (site[0] < x < site[2] and site[1] < z < site[3]) or any(inside((x, z), pts(i)) for i in (126978545, 234847963, 234847961, 126977943, 126977944)): continue
    h = dsm_max(x, z) - dtm(x, z)
    T.append([round(x, 1), round(z, 1), round(h if 3 <= h <= 28 else 0, 1)])
edge = [site[0], site[1], site[0] + nx * S, site[1] + nz * S]
g, glog = garden.build({w["id"]: w for w in o["ways"]}, hAt, edge, T, D); log += glog
out["b"]["rink"]["pts"] = g.pop("rink"); T = g.pop("trees"); out["trees"] = T; out["garden"] = g
hs = [t[2] for t in T if t[2]]; log.append(f"trees {len(T)}, LiDAR heights for {len(hs)}: median {statistics.median(hs):.1f} max {max(hs):.1f}")
data = json.dumps(out, separators=(",", ":"))
tpl = open(os.path.join(D, "module.template.js")).read()
open(os.path.join(ROOT, "model-library/millennium-park/millennium-park.js"), "w").write(tpl.replace("/*DATA*/", data))
open(os.path.join(D, "measured.txt"), "w").write("\n".join(log) + "\n")
print("\n".join(log))
