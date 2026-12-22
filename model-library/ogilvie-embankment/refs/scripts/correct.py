"""Put the south end where it really is (2026-12-22), and write the module's DATA line.   python3 -I correct.py

Reads data/model-data-2026-12-08.json (the module's data before this) and data/osm-lake-carroll-2026-12-22.json (OSM's tracks
from Lake St to Carroll Ave, which gen.py didn't have). gen.py is superseded: rerunning it would bring the old south end back.
Film frame: metres, x east, z south; Lake St's joint is z -2442.6."""
import json, math, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(HERE, "..", "data")
MOD = os.path.join(HERE, "..", "..", "ogilvie-embankment.js")
C = (-87.640508, 41.88382); KZ = 111070; KX = 111320 * math.cos(math.radians(C[1])); JOIN = -2442.6
film = lambda lon, lat: ((lon - C[0]) * KX - 1695, -(lat - C[1]) * KZ - 2205)
ll = lambda x, z: [round(C[0] + (x + 1695) / KX, 7), round(C[1] - (z + 2205) / KZ, 7)]
D = json.load(open(os.path.join(DATA, "model-data-2026-12-08.json"))); H = D["harvard"]
CX = [film(r[1], r[2]) for r in H]

def table(T):
    def f(v):
        if v <= T[0][0]: return T[0][1]
        for (a, p), (b, q) in zip(T, T[1:]):
            if v <= b: return p + (q - p) * (v - a) / (b - a)
        return T[-1][1]
    return f
# How far OSM's tracks stand left (west, then south-west) of the 2025 aerial, by distance d along the line: measured by
# matching the drawn rails against the aerial's, 40 m at a time; the 2022 LiDAR's walls and girders agree
raw = table([(40, 1.17), (215, 1.2), (250, 1.55), (290, 1.65), (340, 1.6), (400, 1.45), (460, 1.3), (520, 0.95), (560, 0.85), (610, 0.75), (650, 0.35), (700, 0)])
shift = lambda d: sum(raw(d + k) for k in range(-20, 21, 5)) / 9 if d < 730 else 0

def near(x, z):
    """d along the line and the bed's height at the nearest point of the centreline, with its smoothed right-hand normal"""
    best = None
    for i in range(len(CX) - 1):
        (ax, az), (bx, bz) = CX[i], CX[i + 1]; L2 = (bx - ax) ** 2 + (bz - az) ** 2
        u = min(1, max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / L2)); q = math.hypot(x - ax - u * (bx - ax), z - az - u * (bz - az))
        if best is None or q < best[0]: best = (q, H[i][0] + u * (H[i + 1][0] - H[i][0]), i, u)
    _, d, i, u = best
    a, b = CX[max(0, i - 4)], CX[min(len(CX) - 1, i + 5)]; n = math.hypot(b[0] - a[0], b[1] - a[1])
    return d, i, u, (-(b[1] - a[1]) / n, (b[0] - a[0]) / n)
def moved(x, z):
    d, _, _, (nx, nz) = near(x, z); s = shift(d); return x + nx * s, z + nz * s

# ---- the bed: the south end's rails meet Ogilvie's at 5.42 m; its edges from the LiDAR's walls and the aerial (film x) ----
H[0][2] = round(C[1] - (JOIN + 2205) / KZ, 7); H[0][3] = 0.0       # the end face square on the joint
for i, h in enumerate((5.42, 5.43, 5.44)): H[i][5] = max(H[i][5], h)
CX[0] = film(H[0][1], H[0][2])
WE = [(-1736.4, -1699.6), (-1735.2, -1700.1), (-1734.0, -1701.5), (-1734.35, -1702.3), (-1734.6, -1703.3), (-1734.85, -1704.0), (-1735.4, -1704.2),
      (-1735.6, -1704.4), (-1735.9, -1704.7), (-1736.1, -1704.9), (-1736.3, -1704.9), (-1736.6, -1705.2), (-1736.9, -1705.8), (-1737.0, -1706.1),
      (-1737.2, -1706.5), (-1737.4, -1706.6), (-1737.6, -1706.7), (-1737.8, -1706.7), (-1738.0, -1706.9), (-1738.1, -1707.2)]   # d 40 to 230
for r, (cx, _), (w, e) in zip(H, CX, WE): r[6] = r[8] = round(w - cx, 2); r[7] = r[9] = round(e - cx, 2)
LR = [(-10.75, 19.6), (-11.25, 19), (-11.25, 19.4), (-11.25, 19.7), (-11, 21), (-13, 21.6), (-19, 21.6), (-18.75, 21.2), (-17.25, 20.4), (-15.75, 18.9),
      (-13, 19), (-11, 19), (-10, 19.6), (-11.1, 19), (-11.1, 18.2), (-13.75, 17.6), (-15, 15.6), (-17.5, 13.9), (-21, 12.6), (-20.2, 13.6)]   # d 240 to 430
for r, (l, e) in zip(H[20:40], LR): r[8] = round(l + min(0, r[8] - r[6]), 2); r[9] = round(e + max(0, r[9] - r[7]), 2); r[6], r[7] = l, e

# ---- the tracks north of Carroll Ave: the same, moved by the measured shift (it fades out by d 720, before Desplaines St) ----
fz = lambda t: [film(p[0], p[1]) for p in t]
south_old = lambda t: min(z for _, z in fz(t)) > -2690 and max(x for x, _ in fz(t)) > -1745 and max(z for _, z in fz(t)) > -2660
tracks = []
for t in D["tracks"]:
    if south_old(t): continue                                      # the ten invented tracks and the clipped starts of OSM's six
    tracks.append([[*ll(*moved(*film(p[0], p[1]))), p[2]] if near(*film(p[0], p[1]))[0] < 740 else p for p in t])
# ---- Lake St to Carroll Ave: OSM's own tracks and switches, moved the same way, each drawn as a smooth curve that leaves
# a switch in line with the track it joins ----
ways = {e["id"]: fz([(p["lon"], p["lat"]) for p in e["geometry"]]) for e in json.load(open(os.path.join(DATA, "osm-lake-carroll-2026-12-22.json")))["elements"]}
unit = lambda a, b: ((b[0] - a[0]) / math.dist(a, b), (b[1] - a[1]) / math.dist(a, b))
key = lambda p: (round(p[0], 2), round(p[1], 2)); at = {}
for g in ways.values():
    if g[0][1] < g[-1][1]: g.reverse()                              # (every one runs north)
    at.setdefault(key(g[0]), [[], []])[1].append(unit(g[0], g[1])); at.setdefault(key(g[-1]), [[], []])[0].append(unit(g[-2], g[-1]))
def node_dir(p, own):
    into, out = at[key(p)]
    if not into or not out: return own
    a, b = max(((a, b) for a in into for b in out), key=lambda q: q[0][0] * q[1][0] + q[0][1] * q[1][1]); n = math.hypot(a[0] + b[0], a[1] + b[1])
    return (a[0] + b[0]) / n, (a[1] + b[1]) / n
joint = []
for wid, g in ways.items():
    T = [unit(g[max(0, i - 1)], g[min(len(g) - 1, i + 1)]) for i in range(len(g))]; T[0] = node_dir(g[0], T[0]); T[-1] = node_dir(g[-1], T[-1])
    pts = [g[0]]
    for i in range(len(g) - 1):
        p, q, L = g[i], g[i + 1], math.dist(g[i], g[i + 1]); n = max(1, math.ceil(L / 4))
        for k in range(1, n + 1):
            t = k / n; h = (2*t**3 - 3*t*t + 1, (t**3 - 2*t*t + t) * L, 3*t*t - 2*t**3, (t**3 - t*t) * L)
            pts.append(tuple(h[0] * p[j] + h[1] * T[i][j] + h[2] * q[j] + h[3] * T[i + 1][j] for j in (0, 1)))
    pts = [moved(*p) for p in pts]; run = []
    for a, b in zip(pts, pts[1:]):
        if a[1] > JOIN >= b[1]:
            u = (JOIN - a[1]) / (b[1] - a[1]); x = a[0] + (b[0] - a[0]) * u; run = [(x, JOIN)]; joint.append((round(x, 2), round((b[0] - a[0]) / (b[1] - a[1]), 4), wid))
        if b[1] < JOIN - 0.05: run = run or [a]; run.append(b)
    if len(run) > 1:
        out = []
        for x, z in run: _, i, u, _ = near(x, z); out.append([*ll(x, z), round(H[i][5] + (H[i + 1][5] - H[i][5]) * u, 3)])
        tracks.append(out)
# ---- two tracks that broke off for 14 to 18 m over Kinzie St (gen.py lost their points on the bend): the missing stretches ----
for e in json.load(open(os.path.join(DATA, "osm-lake-carroll-2026-12-22.json")))["kinzie"]:
    stop = {56630242: -2748.1, 56630664: -2746.5}[e["id"]]; g = fz([(p["lon"], p["lat"]) for p in e["geometry"]]); run = [g[0]]
    for a, b in zip(g, g[1:]):
        n = max(1, math.ceil(math.dist(a, b) / 4))
        for k in range(1, n + 1):
            q = (a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)
            if run[-1][1] > stop:
                if q[1] < stop: u = (stop - run[-1][1]) / (q[1] - run[-1][1]); q = (run[-1][0] + (q[0] - run[-1][0]) * u, stop)
                run.append(q)
    out = []
    for p in run: x, z = moved(*p); _, i, u, _ = near(x, z); out.append([*ll(x, z), round(H[i][5] + (H[i + 1][5] - H[i][5]) * u, 3)])
    tracks.append(out)
# ---- and one that broke off for 16 m over Grand Ave, on the same kind of bend: a smooth curve between its two ends ----
A = next(fz(t) for t in tracks if math.dist(fz(t)[-1], (-2114.8, -3026.0)) < 0.3); B = next(fz(t) for t in tracks if math.dist(fz(t)[0], (-2105.4, -3013.9)) < 0.3)
p, q, L = A[-1], B[0], math.dist(A[-1], B[0]); ta, tb = unit(A[-2], p), unit(q, B[1]); out = []; print("Grand Ave: headings", ta, tb)
for k in range(5):
    t = k / 4; h = (2*t**3 - 3*t*t + 1, (t**3 - 2*t*t + t) * L, 3*t*t - 2*t**3, (t**3 - t*t) * L)
    x, z = (h[0] * p[j] + h[1] * ta[j] + h[2] * q[j] + h[3] * tb[j] for j in (0, 1)); _, i, u, _ = near(x, z)
    out.append([*ll(x, z), round(H[i][5] + (H[i + 1][5] - H[i][5]) * u, 3)])
tracks.append(out)
D["tracks"] = tracks
json.dump(D, open(os.path.join(DATA, "model-data.json"), "w"), separators=(",", ":"))
s = open(MOD).read()
s, n = re.subn(r"const DATA = .*;\n", lambda _: "const DATA = " + json.dumps(D, separators=(",", ":")) + ";\n", s); assert n == 1
open(MOD, "w").write(s)
print("tracks", len(tracks), "points", sum(map(len, tracks))); print("the joint (x, dx/dz, OSM way):")
for j in sorted(joint): print("  ", j)
