# Make the module's data block from OSM: the four Terminal 2 rings (simplified to 0.5 m) and the gate nodes, in local
# metres about REF (x east, z south), written to data.js.txt for splicing into model-library/ohare-terminal-2/ohare-terminal-2.js.
#   python3 -I make-data.py <dir> <overpass-gates.json>
import json, math, sys

d = sys.argv[1]
REF = (-87.9060, 41.9755)
K0 = 111320 * math.cos(math.radians(REF[1]))
ways = json.load(open(f"{d}/osm-local.json"))

def dp(pts, tol):
    if len(pts) < 3: return pts
    (ax, az), (bx, bz) = pts[0], pts[-1]; L = math.hypot(bx - ax, bz - az) or 1e-9
    dists = [abs((bx - ax) * (az - z) - (ax - x) * (bz - az)) / L for x, z in pts[1:-1]]
    i = max(range(len(dists)), key=dists.__getitem__)
    if dists[i] <= tol: return [pts[0], pts[-1]]
    return dp(pts[:i + 2], tol)[:-1] + dp(pts[i + 1:], tol)

def simp(pts):
    r = [p for i, p in enumerate(pts) if i == 0 or math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.05]
    if r[0] == r[-1]: r = r[:-1]
    k = max(range(len(r)), key=lambda i: r[i][0])           # split at the east-most point so the ends are kept
    r = r[k:] + r[:k]
    j = max(range(len(r)), key=lambda i: math.hypot(r[i][0] - r[0][0], r[i][1] - r[0][1]))   # the far point
    s = dp(r[:j + 1], 0.5)[:-1] + dp(r[j:] + [r[0]], 0.5)[:-1]
    return [[round(x, 2), round(z, 2)] for x, z in s]

names = {"163500141": "HEAD", "163500105": "LINK", "163500104": "CONC_E", "163500106": "CONC_F"}
out = []
for wid, nm in names.items():
    s = simp(ways[wid]["pts"])
    out.append(f"// OSM way {wid} ({ways[wid]['tags'].get('name')}), {len(s)} points\nconst {nm} = {json.dumps(s, separators=(',', ':'))};")
    print(nm, len(ways[wid]["pts"]), "->", len(s))
g = json.load(open(sys.argv[2]))["elements"]
gates = []
for e in sorted(g, key=lambda e: e["tags"].get("ref", e["tags"].get("name", ""))):
    t = e["tags"]; ref = (t.get("ref") or t.get("name")).upper()
    x, z = (e["lon"] - REF[0]) * K0, (REF[1] - e["lat"]) * 111070
    gates.append([ref, round(x, 2), round(z, 2), t.get("level", "1")])
out.append(f"// OSM aeroway=gate nodes: [ref, x, z, level]\nconst GATES = {json.dumps(gates, separators=(',', ':'))};")
open(f"{d}/data.js.txt", "w").write("\n".join(out) + "\n")
xs = [p[0] for w in names for p in ways[w]["pts"]]; zs = [p[1] for w in names for p in ways[w]["pts"]]
print("gates", len(gates), "extent x", min(xs), max(xs), "z", min(zs), max(zs))
lon = lambda x: REF[0] + x / K0; lat = lambda z: REF[1] - z / 111070
print("bbox (+12 m for canopy and bridges)", [round(lon(min(xs) - 12), 5), round(lat(max(zs) + 30), 5), round(lon(max(xs) + 12), 5), round(lat(min(zs) - 14), 5)])
print("centre", [round(lon((min(xs) + max(xs)) / 2), 5), round(lat((min(zs) + max(zs)) / 2), 5)])
