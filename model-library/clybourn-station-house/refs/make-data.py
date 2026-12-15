#!/usr/bin/env python3
# Build model-library/clybourn-station-house/parts/data.js from the film probe (film-probe.json), OSM (osm.json, osm-shelters.json,
# osm-upnw-chains.json) and the 2022 LiDAR along the UP-NW (lidar-upnw.csv). Everything in the film's frame (x east, z south,
# metres from the film's origin).   python3 -I model-library/clybourn-station-house/refs/make-data.py
import json, math, os, csv
H = os.path.dirname(os.path.abspath(__file__))
pr = json.load(open(H + "/film-probe.json")); osm = json.load(open(H + "/osm.json")); sh = json.load(open(H + "/osm-shelters.json"))
chains = json.load(open(H + "/osm-upnw-chains.json"))
O = pr["origin"]; KX = 111320 * math.cos(math.radians(O[1])); KZ = 111070
F = lambda lon, lat: ((lon - O[0]) * KX, (O[1] - lat) * KZ)
C = pr["cly"]; CD = C["d"]
P = pr["pts"]                                  # [d, x, y, z, rx, rz] every 2 m
def onLine(x, z):                              # (d, lat) of a point, from the nearest probe point
    best = min(P, key=lambda p: (p[1] - x) ** 2 + (p[3] - z) ** 2)
    d, px, py, pz, rx, rz = best
    tx, tz = -rz, rx                           # forward = right rotated (z south): check sign below
    a = (x - px) * tx + (z - pz) * tz; lat = (x - px) * rx + (z - pz) * rz
    return d + a, lat, math.hypot(x - px, z - pz)
# forward sign: the next probe point should be ahead
p0, p1 = P[0], P[1]
fwd = ((p1[1] - p0[1]) * -p0[5] + (p1[3] - p0[3]) * p0[4]) > 0
if not fwd:
    def onLine(x, z, _f=onLine):
        best = min(P, key=lambda p: (p[1] - x) ** 2 + (p[3] - z) ** 2)
        d, px, py, pz, rx, rz = best; tx, tz = rz, -rx
        return d + (x - px) * tx + (z - pz) * tz, (x - px) * rx + (z - pz) * rz, math.hypot(x - px, z - pz)
def lineAt(d, lat=0):
    i = max(0, min(len(P) - 2, int((d - P[0][0]) // 2))); a, b = P[i], P[i + 1]; t = (d - a[0]) / (b[0] - a[0])
    x = a[1] + (b[1] - a[1]) * t; z = a[3] + (b[3] - a[3]) * t; y = a[2] + (b[2] - a[2]) * t
    return x + a[4] * lat, y, z + a[5] * lat
# the UP-NW centreline: the mean of OSM's two main tracks, resampled every 4 m, south-east to north-west
def resample(c, step):
    pts = [F(*p) for p in c]; out = [pts[0]]; acc = 0
    for i in range(len(pts) - 1):
        a, b = pts[i], pts[i + 1]; L = math.dist(a, b)
        if L < 1e-6: continue
        while acc + step <= L + 1e-9:
            acc += step; t = acc / L; out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
        acc -= L
    return out
A = resample(chains[0], 2.0)[::-1]; B = resample(chains[1], 2.0)[::-1]       # (now SE first)
def nearest(p, Q): return min(Q, key=lambda q: (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2)
cen = [((a[0] + nearest(a, B)[0]) / 2, (a[1] + nearest(a, B)[1]) / 2, math.dist(a, nearest(a, B))) for a in A[::2]]
# from the new end of the film's UP-NW (D0) to past Webster Ave
D0 = CD - 240; BLEND = 170; LATF = -12.5
lid = [r for r in csv.DictReader(open(H + "/lidar-upnw.csv"))]
LL = [(F(float(r["lon"]), float(r["lat"])), float(r["dtm_m"]), float(r["dsm_m"])) for r in lid]
def bed(x, z):                                 # the track bed (NAVD88 m): the DSM on bridges, the DTM on fill, a 9-sample median
    i = min(range(len(LL)), key=lambda k: (LL[k][0][0] - x) ** 2 + (LL[k][0][1] - z) ** 2)
    v = sorted((LL[k][2] if LL[k][2] - LL[k][1] > 0.4 else LL[k][1]) for k in range(max(0, i - 4), min(len(LL), i + 5)))
    return v[len(v) // 2], math.dist(LL[i][0], (x, z))
BED_STN = 183.73; EMB_STN = 5.0                # the bed at the station (LiDAR) is the film's 5.0 m
smooth = lambda t: (lambda u: u * u * (3 - 2 * u))(min(max(t, 0), 1))
nw = []; started = False
for (x, z, sep) in cen:
    d, lat, off = onLine(x, z)
    if not started and (off > 60 or d < D0): continue
    started = True
    if off < 300 and d < D0 + BLEND:           # ease out of the film's own (lat -12.5) onto OSM's, never inside it
        w = smooth((d - D0) / BLEND); lat2 = min(LATF, LATF + (lat - LATF) * w)
        x, _, z = lineAt(d, lat2)
    b, bo = bed(x, z)
    yr = EMB_STN + (b - BED_STN) if bo < 25 else EMB_STN
    if off < 300 and d < D0 + BLEND:
        yf = lineAt(d)[1]; w = smooth((d - D0) / BLEND); yr = yf + (yr - yf) * w
    nw.append([round(x, 2), round(z, 2), round(yr, 3)])
    if (x, z) and F(-87.6762, 41.9221)[1] > z: break
# smooth the heights (11 samples)
ys = [p[2] for p in nw]
for i in range(len(nw)):
    k = ys[max(0, i - 5): i + 6]; nw[i][2] = round(sum(k) / len(k), 3) if i > 20 else nw[i][2]
HALF = round(sum(c[2] for c in cen) / len(cen) / 2, 2)
# streets crossing the UP-NW: where each OSM road crosses the centreline, its angle to it and its width (as the film's GAPS)
W = {"North Ashland Avenue": 22.7, "West Cortland Street": 12.0, "West Armitage Avenue": 12.6, "West Webster Avenue": 13.4, "North Elston Avenue": 13.4}
def seg_x(a, b, c, d):
    den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])
    if abs(den) < 1e-9: return None
    t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den
    u = -((a[0] - b[0]) * (a[1] - c[1]) - (a[1] - b[1]) * (a[0] - c[0])) / den
    return (t, u) if 0 <= t <= 1 and 0 <= u <= 1 else None
xs = []
for e in osm["elements"]:
    t = e.get("tags", {}); nm = t.get("name", "")
    if nm not in W or "geometry" not in e: continue
    g = [F(p["lon"], p["lat"]) for p in e["geometry"]]
    for i in range(len(g) - 1):
        for j in range(len(nw) - 1):
            r = seg_x(nw[j], nw[j + 1], g[i], g[i + 1])
            if not r: continue
            ang = math.atan2(g[i + 1][1] - g[i][1], g[i + 1][0] - g[i][0]) - math.atan2(nw[j + 1][1] - nw[j][1], nw[j + 1][0] - nw[j][0])
            xs.append({"name": nm, "j": round(j + r[0], 2), "k": round(math.cos(ang) / math.sin(ang), 4), "sin": round(abs(math.sin(ang)), 3), "w": W[nm]})
# merge the two carriageways of one street
mx = []
for c in sorted(xs, key=lambda c: c["j"]):
    if mx and mx[-1]["name"] == c["name"] and abs(mx[-1]["j"] - c["j"]) < 6: continue
    mx.append(c)
# OSM platforms, shelters, the bike shelter
plats = [{"ref": e["tags"].get("ref"), "p": [[round(v, 2) for v in F(q["lon"], q["lat"])] for q in e["geometry"]]} for e in osm["elements"] if e.get("tags", {}).get("railway") == "platform" and e["tags"].get("network") == "Metra"]
shel = [{"id": e["id"], "kind": e["tags"].get("amenity"), "p": [[round(v, 2) for v in F(q["lon"], q["lat"])] for q in e["geometry"]]} for e in sh["elements"]]
for pl in plats: pl["dl"] = [[round(v, 1) for v in onLine(*q)[:2]] for q in pl["p"]]
for s in shel: s["dl"] = [round(v, 1) for v in onLine(*[sum(q[k] for q in s["p"]) / len(s["p"]) for k in (0, 1)])[:2]]
line = [[p[0], round(p[1], 2), round(p[2], 3), round(p[3], 2), p[4], p[5]] for p in P[::2] if CD - 320 <= p[0] <= CD + 640]
gaps = [[round(a, 2), round(b, 2), round(k, 4)] for a, b, k in pr["gaps"] if CD - 320 < (a + b) / 2 < CD + 640]
out = {"origin": O, "cly": C, "D0": D0, "half": HALF, "line": line, "gaps": gaps, "nw": nw, "nwCross": mx, "platforms": plats, "shelters": shel}
os.makedirs(H + "/../../assets/clybourn-station-house", exist_ok=True)
open(H + "/../../assets/clybourn-station-house/data.js", "w").write(
    "// Generated by model-library/clybourn-station-house/refs/make-data.py: the film's alignment round Clybourn, the UP-NW's centreline\n"
    "// (OSM's two main tracks; bed from the 2022 LiDAR), the streets under it, OSM's platforms and shelters. Film frame.\n"
    "export const DATA = " + json.dumps(out, separators=(",", ":")) + ";\n")
print("nw pts", len(nw), "half", HALF, "D0", D0, "y range", min(p[2] for p in nw), max(p[2] for p in nw))
print("cross", [(c["name"][-14:], c["j"], c["sin"]) for c in mx])
print("nw d/lat", [[round(v) for v in onLine(p[0], p[1])[:2]] + [p[2]] for p in nw[::12]])
print("platforms", [(p["ref"], p["dl"][:3]) for p in plats])
print("shelters", [(s["id"], s["kind"], s["dl"]) for s in shel])
print("gaps", gaps)
