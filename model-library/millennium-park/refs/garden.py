# The park's ground as one cut mesh, and the Lurie Garden on it. Called by generate.py; needs shapely, numpy and Pillow.
#
# Every outline (OSM, metres) and an adaptive grid are noded together and polygonized, so neighbouring pieces share their
# vertices exactly: no steps, no cracks. Each piece belongs to the topmost region over it, and each region has its own
# height function. Where two regions' heights differ along a shared edge, a vertical wall closes the gap (the Seam wall,
# curbs, the boardwalk's edge, the sunken corner). Nothing here is random: every variation comes from a hash.
import json, math, os
import numpy as np, shapely
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, box
from shapely.ops import polygonize, unary_union, transform

def h2(a, b, c=0):
    s = math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
    return s - math.floor(s)
def noise(x, z, c=0):                                   # smooth value noise, 0..1
    i, j = math.floor(x), math.floor(z); u, v = x - i, z - j; u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
    return (h2(i, j, c) * (1 - u) + h2(i + 1, j, c) * u) * (1 - v) + (h2(i, j + 1, c) * (1 - u) + h2(i + 1, j + 1, c) * u) * v
rgb = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
def tone(c, f): return tuple(max(0, min(255, int(round(v * f)))) for v in c)
def mix(a, b, t): return tuple(int(round(p + (q - p) * t)) for p, q in zip(a, b))

def smooth(pts, closed=True, soft=40, seg=1.7):
    """Curves an outline through its own points: only at corners that turn less than `soft` degrees."""
    P = [tuple(p[:2]) for p in pts]
    if closed and P[0] == P[-1]: P = P[:-1]
    n = len(P); tan = []
    for i in range(n):
        a, b, c = P[i - 1] if closed or i else P[i], P[i], P[(i + 1) % n] if closed or i < n - 1 else P[i]
        d1, d2 = (b[0] - a[0], b[1] - a[1]), (c[0] - b[0], c[1] - b[1]); l1, l2 = math.hypot(*d1), math.hypot(*d2)
        if not l1 or not l2: tan.append(None); continue
        u1, u2 = (d1[0] / l1, d1[1] / l1), (d2[0] / l2, d2[1] / l2)
        if u1[0] * u2[0] + u1[1] * u2[1] < math.cos(math.radians(soft)): tan.append(None); continue
        w = (u1[0] * l2 + u2[0] * l1, u1[1] * l2 + u2[1] * l1); lw = math.hypot(*w); tan.append((w[0] / lw, w[1] / lw))
    out = []
    for i in range(n if closed else n - 1):
        a, b = P[i], P[(i + 1) % n]; l = math.dist(a, b); d = ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
        ta, tb = tan[i] or d, tan[(i + 1) % n] or d
        bend = max(math.dist(ta, d), math.dist(tb, d)); k = 1 if bend * l < 0.12 else max(2, min(12, int(round(l / seg))))
        for q in range(k):
            t = q / k; t2, t3 = t * t, t ** 3
            f = (2 * t3 - 3 * t2 + 1, (t3 - 2 * t2 + t) * l, 3 * t2 - 2 * t3, (t3 - t2) * l)
            out.append((f[0] * a[0] + f[1] * ta[0] + f[2] * b[0] + f[3] * tb[0], f[0] * a[1] + f[1] * ta[1] + f[2] * b[1] + f[3] * tb[1]))
    if not closed: out.append(P[-1])
    return out

# Whole numbers as printable text, small ones as one character, so gzip still sees the pattern (base64 would hide it)
ABC = "".join(chr(c) for c in range(35, 126) if chr(c) != "\\")
def ints(v):
    out = []
    for n in v:
        n = int(n); n = 2 * n if n >= 0 else -2 * n - 1
        while n >= 45: out.append(ABC[45 + n % 45]); n //= 45
        out.append(ABC[n])
    return "".join(out)

def pack(tris):
    """Triangles (three points in cm, attribute) as text. Each one is glued to an open edge of those before it, so it costs
    one number for the edge and one for its third point; a new point is stored as its distance from the parallelogram guess.
    unpack() in the module reads it back. Also returns the triangles in their new order, and each point's index."""
    by = {}
    for i, t in enumerate(tris):
        for e in range(3): by[(t[e], t[(e + 1) % 3])] = i
    done = bytearray(len(tris)); op, vt, xz, runs, order, idx, cache = [], [], [], [], [], {}, []
    todo = {}
    for i, t in enumerate(tris): todo.setdefault(t[3], []).append(i)
    def point(q, guess):
        if q in idx: vt.append(len(idx) - idx[q])       # so many points back
        else: vt.append(0); idx[q] = len(idx); xz.extend((q[0] - guess[0], q[1] - guess[1]))
    keys = set(todo); at = None; left = {k: len(v) for k, v in todo.items()}; prev = (0, 0)
    while keys:
        pick = None
        for n in range(len(cache) - 1, -1, -1):         # the newest open edge with a neighbour of the same attribute
            i = by.get((cache[n][1], cache[n][0]))
            if i is not None and not done[i]:
                if tris[i][3] == at: pick = (n, i); break
                if (at is None or not left[at]) and pick is None: pick = (n, i)
        if pick is None:
            k = at if at is not None and left[at] else min(keys)
            while done[todo[k][-1]]: todo[k].pop()
            i = todo[k][-1]; t = tris[i]; op.append(0); g = prev
            for q in t[:3]: point(q, g); g = q
            new = [(t[0], t[1], t[2]), (t[1], t[2], t[0]), (t[2], t[0], t[1])]; tri = t[:3]
        else:
            n, i = pick; a, b, o = cache.pop(n); c = next(q for q in tris[i][:3] if q != a and q != b); op.append(len(cache) + 1 - n)
            point(c, (a[0] + b[0] - o[0], a[1] + b[1] - o[1])); new = [(a, c, b), (c, b, a)]; tri = (b, a, c)
        prev = tri[2]; k = tris[i][3]; done[i] = 1; left[k] -= 1; order.append((*tri, k))
        if not left[k]: keys.discard(k)
        if k != at: runs += [k, 0]; at = k
        runs[-1] += 1
        for a, b, o in new:
            j = next((j for j in range(len(cache) - 1, -1, -1) if cache[j][0] == b and cache[j][1] == a), -1)
            if j >= 0: cache.pop(j)
            else: cache.append((a, b, o))
        del cache[:-250]
    return {"op": ints(op), "v": ints(vt), "x": ints(xz[::2]), "z": ints(xz[1::2]), "runs": ints(runs), "order": order}, idx

def build(ways, hAt, site, trees, D):
    W = {str(k): v["pts"] for k, v in ways.items()}; tags = {str(k): v["tags"] for k, v in ways.items()}
    area = lambda i, s=False: Polygon(smooth(W[str(i)]) if s else W[str(i)]).buffer(0)
    line = lambda pts, r, s=True: LineString(smooth(pts, False, 60) if s else pts).buffer(r, quad_segs=3)
    # ---- the 0.5 m LiDAR bare earth round the garden, and a height function per region from only that region's own cells
    from PIL import Image
    dem = np.array(Image.open(os.path.join(D, "../lurie/refs/lidar-dtm-0p5m-feet.tif"))).astype(float) * 0.3048 - 181.5
    nz, nx = dem.shape; X, Z = np.meshgrid(5.25 + 0.5 * np.arange(nx), 70.25 + 0.5 * np.arange(nz))
    def blur(a, sg):
        r = int(math.ceil(3 * sg)); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sg) ** 2)
        for ax in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(v, k)[r:r + len(v)], ax, a)
        return a
    def surface(poly, sg, inset=0.7):
        m = (shapely.contains_xy(poly.buffer(-inset), X, Z) & ~((X < 16) & (dem < 4) & (Z < 172))).astype(float); out = np.full(dem.shape, np.nan)
        for s in (sg, 6, 20, 60):
            den = blur(m, s); num = blur(m * dem, s); ok = np.isnan(out) & (den > (0.6 if s == sg else 0.05)); out[ok] = num[ok] / den[ok]
        out[np.isnan(out)] = float(dem[m > 0].mean())
        def f(x, z):
            u, v = min(nx - 1.001, max(0, (x - 5.25) * 2)), min(nz - 1.001, max(0, (z - 70.25) * 2)); i, j = int(u), int(v); u -= i; v -= j
            return (out[j, i] * (1 - u) + out[j, i + 1] * u) * (1 - v) + (out[j + 1, i] * (1 - u) + out[j + 1, i + 1] * u) * v
        return f
    park = area(23888253); patch = box(6.5, 76, 134, 188)
    # ---- the garden's outlines
    bwA = area(235492396, True); water = unary_union([bwA, area(764608559, True)]).buffer(0.7).buffer(-0.7).difference(bwA)
    water = unary_union([g for g in getattr(water, "geoms", [water]) if g.area > 5])      # not the slivers on the far side
    step = bwA.intersection(water.intersection(box(0, 0, 200, 171)).buffer(0.61)); deck = bwA.difference(step)
    LP, DP, WM, EM = (area(i) for i in (771241205, 771241206, 771241207, 771241208))
    wet = unary_union([bwA, water]); light = unary_union([LP, WM]).buffer(0.05).buffer(-0.05).difference(wet); dark = unary_union([DP, EM]).buffer(0.05).buffer(-0.05).difference(wet)
    H = {k: area(i, k == "north").difference(wet) for k, i in dict(north=764608564, east=764608567, ne=764608568, w1=764608563, w2=764608561, w3=764608562).items()}
    pN = line([(41, 159.8), (37.2, 141.7), (32.6, 115.4), (31.4, 104.2)], 1.0, False).union(LineString([(31.6, 103.3), (56.1, 102.2), (71.6, 101.6), (84, 100.9)]).buffer(1.0, join_style=2, cap_style=2))
    pW = unary_union([line([(23.5, 118.1), (25.4, 117.5), (32.6, 115.4), (42.9, 112.4), (47.9, 111.4), (53.8, 111.6), (77.5, 113.7)], 0.95), line([(26, 141.9), (37.2, 141.7), (66, 140.7)], 0.95), line([(53.8, 111.6), (56.1, 102.5)], 0.8)])
    pE = unary_union([line([(82.6, 114.5), (90.3, 115.3), (97.1, 116.4), (105.5, 117.2)], 0.95), line([(90.3, 115.3), (79.6, 139.8)], 0.8), line([(71.2, 140.8), (79.6, 139.8), (102, 137.0)], 0.95)]).difference(wet)
    bridges = unary_union([line([(81, 114.35), (84.2, 114.65)], 0.95, False), line([(69.5, 140.95), (73, 140.6)], 0.95, False)]).intersection(water)
    grav = line([(47, 111.5), (46.6, 122), (47, 133), (47.4, 151)], 0.45).union(line([(47, 114.5), (56, 113.9), (63, 116.2), (65.6, 121.5), (63.6, 129), (57, 132.7), (47, 133.2)], 0.45))
    seam = water.buffer(0.95).intersection(box(60, 83, 104, 158.3)).difference(unary_union([wet, pE])); seam = max((g for g in getattr(seam, "geoms", [seam])), key=lambda g: g.area) if seam.geom_type == "Polygon" else unary_union([g for g in seam.geoms if g.area > 2])
    curbs = unary_union([pN, pW, pE]).buffer(0.3).union(bwA.buffer(0.45)).intersection(light.union(dark))
    walk = area(126979418, True).difference(wet)
    curbs = curbs.union(light.union(dark).difference(light.union(dark).buffer(-0.4)))
    arc = W["764608571"][:9]; arcs = smooth(arc, False, 45); bowl = Polygon(arcs + [(122.2, 160.1), (127.9, 159.6), (130, 160), (130, 178.4)]).buffer(0)
    inner = unary_union([light, dark, wet, seam, bowl])
    F = {"base": surface(patch.difference(inner), 1.3, 0.5), "light": surface(light, 2.4), "dark": surface(dark.union(H["east"]), 2.4, 1.0), "deck": surface(bwA, 5),
         "bowl": surface(bowl, 1.6, 0.8), "pe": surface(pE, 1.6, 0.35)}
    edge = patch.exterior
    def base(x, z):                                     # the 0.5 m ground, blended into the park's 2.5 m ground over 4 m
        if not (6.5 < x < 134 and 76 < z < 188): return hAt(x, z)
        t = min(1, edge.distance(Point(x, z)) / 4); return hAt(x, z) * (1 - t) + F["base"](x, z) * t
    basin = lambda x, z: 4.35 if z > 170.9 else F["deck"](x, z) - 0.42
    def bowlH(x, z):
        t = min(1, max(0, 130 - x) / 4, max(0, 178.4 - z) / 3 if x > 108.2 else 0); return base(x, z) * (1 - t) + F["bowl"](x, z) * t
    # ---- the drifts: Voronoi cells about 4 m across with wandering edges; the salvia river and the band on the west
    warp = lambda x, z: (x + 1.7 * (noise(x / 2.6, z / 2.6, 1) - .5) + 0.8 * (noise(x / 1.1, z / 1.1, 3) - .5), z + 1.7 * (noise(x / 2.6, z / 2.6, 2) - .5) + 0.8 * (noise(x / 1.1, z / 1.1, 4) - .5))
    wp = lambda g: transform(lambda xs, zs: tuple(map(list, zip(*[warp(x, z) for x, z in zip(xs, zs)]))), g.segmentize(1.25)).buffer(0)
    seeds = shapely.MultiPoint([(i * 4.1 + 2.6 * h2(i, j, 5), j * 4.1 + 2.6 * h2(i, j, 6)) for i in range(6, 28) for j in range(23, 41)])
    cells = [wp(c) for c in shapely.voronoi_polygons(seeds).geoms]
    river = wp(line([(82, 101.5), (78, 103), (70, 109), (65, 113), (59, 119.5), (56, 125), (55, 136), (55.6, 143), (57, 150.5)], 2.9).union(line([(35.2, 103), (36.4, 109), (38.6, 124), (41, 139), (43.3, 153)], 2.5)))
    #        ground,   plant,  shape (0 mound, 1 grass, 2 spikes), height, spread
    LT = [("#6d8644", "#86a052", 0, .55, .85), ("#7d9650", "#93ab5e", 1, .75, .9), ("#8b9c5a", "#a9b476", 1, .8, .95), ("#64803f", "#7a9849", 0, .65, .85), ("#94a274", "#b9c3a0", 0, .45, .85),
          ("#87875c", "#a38b86", 2, .7, .8), ("#738a4e", "#8a9f63", 0, .9, .8), ("#7e944c", "#9aae5a", 1, .95, .9), ("#6f8a46", "#7f9b4e", 0, .5, .9)]
    DT = [("#50692f", "#62803b", 0, 1.1, 1.0), ("#5b7638", "#6f8e47", 0, .9, 1.0), ("#47602f", "#587639", 0, 1.35, 1.0), ("#6b8145", "#87995a", 1, 1.35, 1.0), ("#5d7440", "#7f9468", 2, 1.3, .9), ("#637d3d", "#7b9550", 0, .7, 1.0)]
    SV = [("#6b5c93", "#7e6da6", 2, .62, .8), ("#5f5288", "#716097", 2, .55, .8), ("#786c9b", "#9082b1", 2, .6, .8)]
    kinds = {"L": LT, "D": DT, "S": SV}; ctree = shapely.STRtree(cells)
    def drift(x, z, side):
        p = Point(x, z); hit = [int(k) for k in ctree.query(p, "intersects")]; k = min(hit) if hit else 0
        if side == "L" and river.contains(p): return "S", int(h2(k, 9) * 3) % 3
        return side, int(h2(k, 7 if side == "L" else 8) * len(kinds[side])) % len(kinds[side])
    # ---- the regions, lowest first: (name, polygon, material, colour, height)
    STONE, PATH, GRAV = rgb("#ddd2b9"), rgb("#bdb4a3"), rgb("#c3b493"); BED = rgb("#587038"); R = []
    add = lambda n, g, m, c=None, h=base: R.append((n, g, m, c, h)) if not g.is_empty else None
    add("site", box(*site), "sidewalk"); add("park", park, "paving")
    add("plaza", area(235492395, True), "garden", rgb("#cbc6bb"))
    skip = {"23888253", "126945427", "575059867", "771241205", "771241206", "771241207", "771241208", "764608559"}; low, greens = [], 0
    curvy = {"115914077", "173332716", "126945430", "126945433", "126945438", "764608593", "764608599", "764608600", "764608594"}
    for i, t in tags.items():
        p = W[i]
        if i in skip or len(p) < 4 or p[0] != p[-1] or i.startswith("13016032"): continue
        k = "lawn" if t.get("landuse") == "grass" else "bed" if t.get("leisure") == "garden" else "low" if i in ("764608586", "764608622", "764608623", "764608624", "764608625") else None
        if not k: continue
        g = Polygon(smooth(p) if i in curvy else p).buffer(0)
        if g.intersection(park).area < 0.5 * g.area: continue
        if k == "low": low.append(g); continue
        greens += 1
        add(k + i, g, "lawn" if k == "lawn" else "garden", None if k == "lawn" else tone(mix(BED, rgb("#6f8a45"), h2(int(i) % 997, 3)), 1.0))
    R.sort(key=lambda r: r[0].startswith("bed"))        # beds lie on lawns where the two overlap
    add("rink", area(764578897, True), "rink"); add("fountain", area(575059867, True), "water")
    G = area(126945427, True); beds = G.union(Polygon([(112.3, 102), (124.9, 104.8), (128.4, 105.5), (128.6, 159), (121, 160.4), (112.7, 165.3), (112.3, 140)]).buffer(0))
    add("bedE", beds, "garden", rgb("#56703a"))
    add("grassS", unary_union([box(62, 165.2, 93.7, 172), box(42.5, 165.3, 57, 173)]).difference(wet), "lawn")
    add("shaft", box(117.8, 130.3, 120.1, 145.9), "garden", rgb("#a9a69d"), lambda x, z: base(x, z) + 0.45)
    add("terrace", Polygon([(37, 159), (95, 158), (94.4, 165.1), (37.2, 165.9)]), "garden", rgb("#d8cfbc")); add("walk", walk.difference(box(37, 157.9, 94.4, 167)), "garden", rgb("#b9b6ae"))
    add("exelonSW", box(23.5, 170.5, 35.4, 180.5), "garden", rgb("#c9c4b8")); add("exelonSE", box(93.8, 169.3, 104.7, 178.6), "garden", rgb("#c9c4b8"))
    add("light", light, "garden", "L", lambda x, z: F["light"](x, z) + 0.12); add("dark", dark, "garden", "D", lambda x, z: F["dark"](x, z) + 0.12)
    lc = lambda x, z: max(F["light"](x, z) + 0.12, F["deck"](x, z) + 0.38 if 100 < z < 159 and bwA.distance(Point(x, z)) < 0.6 and pW.distance(Point(x, z)) > 0.31 else -9)
    add("curbL", curbs.intersection(light), "garden", STONE, lc); add("curbD", curbs.intersection(dark), "garden", STONE, lambda x, z: F["dark"](x, z) + 0.14)
    add("grav", grav.intersection(light), "garden", GRAV, lambda x, z: F["light"](x, z) + 0.05)
    add("pathN", pN.difference(light), "garden", PATH, F["light"]); add("pathW", pW, "garden", PATH, lambda x, z: F["light"](x, z) if x > 33 else base(x, z) + (F["light"](x, z) - base(x, z)) * max(0, min(1, (x - 26) / 7)))
    add("pathE", pE, "garden", PATH, lambda x, z: F["pe"](x, z) if x < 98 else F["pe"](x, z) + (base(x, z) - F["pe"](x, z)) * min(1, (x - 98) / 4))
    for k, g in H.items(): add("soil" + k, g, "garden", rgb("#4a4a30"))
    add("seam", seam, "garden", rgb("#e2d1aa"), lambda x, z: F["dark"](x, z) + 0.27)
    add("bowl", bowl, "garden", rgb("#c6c1b6"), bowlH)
    add("bowlbeds", unary_union([Polygon([(119.5, 165.2), (124.6, 163.3), (124.6, 170)]), Polygon([(112.6, 175.6), (113.8, 171.6), (119, 176)])]), "garden", BED, lambda x, z: bowlH(x, z) + 0.25)
    add("water", water, "water", None, basin)
    add("deck", deck, "garden", "W", F["deck"]); add("step", step, "garden", "V", lambda x, z: F["deck"](x, z) - 0.2)
    add("bridges", bridges, "garden", STONE, lambda x, z: F["deck"](x, z) + 0.03)
    # ---- the adaptive grid: 10, 5 or 2.5 m squares in the park, down to 1.25 m where the garden's ground bends
    lines = []
    def split(x, z, s):
        cx, cz = x + s / 2, z + s / 2; inP = patch.intersects(box(x, z, x + s, z + s)); f = base if inP else hAt
        c = [f(x, z), f(x + s, z), f(x, z + s), f(x + s, z + s)]
        dev = max([abs(f(cx, cz) - sum(c) / 4)] + [abs(f(x + s * u, z + s * v) - (c[0] * (1 - u) * (1 - v) + c[1] * u * (1 - v) + c[2] * (1 - u) * v + c[3] * u * v)) for u, v in ((.5, 0), (0, .5), (1, .5), (.5, 1), (.25, .25), (.75, .75))] + ([abs(c[0] + c[3] - c[1] - c[2]) / 4]))
        plates = inP and inner.intersects(box(x, z, x + s, z + s))
        if s > 2.5 and (dev > (0.07 if inP else 0.16) or plates or x + s > site[2] or z + s > site[3]) or s > 1.25 and inP and dev > 0.14:
            for a in (0, .5):
                for b in (0, .5):
                    if x + s * a < site[2] and z + s * b < site[3]: split(x + s * a, z + s * b, s / 2)
            return
        lines.append(LineString([(x, z), (min(x + s, site[2]), z)])); lines.append(LineString([(x, z), (x, min(z + s, site[3]))]))
    for i in range(int((site[2] - site[0]) / 10) + 1):
        for j in range(int((site[3] - site[1]) / 10) + 1): split(site[0] + 10 * i, site[1] + 10 * j, 10.0)
    axis = LineString(smooth(W["915304110"][1:], False, 60)); planks = [LineString([warpless(p, q, -9), warpless(p, q, 9)]).intersection(bwA) for p, q in along(W["915304110"][1:], 1.6)]
    pl = light.union(dark); clear = pl.difference(curbs.union(pE).union(pW).union(grav))
    bare = unary_union([wet] + [h.buffer(-0.3) for h in H.values()])
    lines = [l.difference(bare) for l in lines]
    lines += [g.boundary.intersection(box(*site)) for _, g, *_ in R] + planks + [c.boundary.intersection(clear) for c in cells if c.intersects(clear)] + [river.boundary.intersection(clear.intersection(light))]
    net = shapely.union_all(lines, grid_size=0.01); faces = [f for f in polygonize(net) if f.area > 1e-5]
    # ---- each piece: its topmost region, triangles, heights
    polys = [g for _, g, *_ in R]; tree = shapely.STRtree(polys); stats = {}; attrs = {}; tris = []
    def grad(f, x, z): e = 0.6; dx, dz = f(x + e, z) - f(x - e, z), f(x, z + e) - f(x, z - e); l = math.hypot(dx, 2 * e, dz); return (-dx / l, 2 * e / l, -dz / l)
    def up(poly):                                       # triangles seen from above, over the polygon's own points only, in whole cm
        for t in shapely.constrained_delaunay_triangles(poly).geoms:
            q = [(round(x * 100), round(z * 100)) for x, z in t.exterior.coords[:3]]; w = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])
            if w: yield [q[0], q[2], q[1]] if w > 0 else q
    # An attribute per triangle: region, material, height group (0: the park's ground), colour, and what its walls are made of
    kind = lambda n: 1 if n in ("deck", "step") else 2 if n == "bowl" else 0
    for f in faces:
        rp = f.representative_point(); hit = tree.query(rp, "within")
        if not len(hit): continue
        r = int(max(hit)); name, _, m, col, fn = R[r]; c, toned = "", 0
        if m == "garden":
            if col in ("L", "D"): kd, ki = drift(rp.x, rp.y, col); c = rgb(kinds[kd][ki][0])
            elif col in ("W", "V"): c = tone(rgb("#a3927b" if col == "W" else "#b09d83"), 0.93 + 0.12 * h2(int(axis.project(rp) / 1.6), 4))
            else: c, toned = col, 1
            c = "%02x%02x%02x" % c
        k = attrs.setdefault((r, m, 0 if fn is base or fn is hAt else r + 1, c, toned, kind(name)), len(attrs))
        for q in up(f): stats[name[:4]] = stats.get(name[:4], 0) + 1; tris.append((*q, k))
    A = list(attrs); land, pts = pack(tris); y, nn, last, seen = [], [], {}, set()
    inP = lambda x, z: 650 < x < 13400 and 7600 < z < 18800
    for a, b, c, k in land.pop("order"):                # heights and normals, where the module can't work them out from its terrain
        r, _, G_, *_ = A[k]
        for q in (a, b, c):
            if (G_, q) in seen or not G_ and not inP(*q): continue
            seen.add((G_, q)); fn = R[r][4]; x, z = q[0] / 100, q[1] / 100; n = grad(fn, x, z); v = (round(float(fn(x, z)) * 100), round(n[0] * 64), round(n[2] * 64)); o = last.get(G_, (550, 0, 0)); last[G_] = v
            y.append(v[0] - o[0]); nn += [v[1] - o[1], v[2] - o[2]]
    land |= {"y": ints(y), "n": ints(nn), "attr": A}
    # ---- hedges: clipped solids with a slightly uneven top; the module draws their sides from the outline loops
    ht, hy, hattr, loops = [], {}, [], []
    def hedge(poly, height, cell=1.5, blocks=False):
        b = poly.bounds; gl = [LineString([(x, b[1] - 1), (x, b[3] + 1)]) for x in np.arange(b[0] + .7, b[2], cell)] + [LineString([(b[0] - 1, z), (b[2] + 1, z)]) for z in np.arange(b[1] + .7, b[3], cell)]
        poly = poly.simplify(0.05); hattr.append([height, int(blocks)]); k = len(hattr) - 1
        for pp in getattr(poly, "geoms", [poly]):
            net = shapely.union_all([pp.boundary] + [l.intersection(pp) for l in gl], grid_size=0.01); own = set()
            for f in polygonize(net):
                if f.area > 1e-4 and pp.buffer(.02).contains(f.representative_point()):
                    for q in up(f): ht.append((*q, k)); own.update(q)
            for x, z in own: hy[(k, (x, z))] = round((base(x / 100, z / 100) + height + 0.3 * (noise(x / 160, z / 160, 13) - .5)) * 100)
            nodes = sorted({q for q in own if pp.exterior.distance(Point(q[0] / 100, q[1] / 100)) < 0.015}, key=lambda q: pp.exterior.project(Point(q[0] / 100, q[1] / 100)))
            loops.append((k, [q for i, q in enumerate(nodes) if math.dist(q, nodes[i - 1]) >= 2]))
    for k, p in H.items(): hedge(p.buffer(-0.02), {"north": 4.8, "east": 4.7, "ne": 4.5, "w1": 4.45, "w2": 4.5, "w3": 4.6}[k], 1.7, True)
    hedge(area(764608585), 4.0, 2); hedge(area(764608587), 3.2, 2); hedge(area(1301603235), 1.9, 2); hedge(area(1301603236), 2.4, 2)
    hedge(line(W["764608570"][2:], 0.8, False), 2.0, 3)
    for i in (764608581, 764608582, 764608583, 764608584): hedge(LineString(W[str(i)]).buffer(0.6, cap_style=2), 0.9, 3)
    for p in low: hedge(p, 0.75, 6)
    # ---- the corner bridge at Monroe and Columbus: ten steps down, a flat span over the sunken court, steps to the corner
    blocks = []
    def block(p, q, w, y0, y1, c): blocks.append([round(v, 2) for v in (*p, *q, w, y0, y1)] + ["%02x%02x%02x" % c])     # a box from p to q, drawn by the module
    A0, u = (111.9, 165.6), (0.727, 0.687); at = lambda s, off=0: (A0[0] + u[0] * s - u[1] * off, A0[1] + u[1] * s + u[0] * off); C = rgb("#cfc8b8")
    y0 = round(base(*at(-.6)), 2) + 0.03; prof = [(-0.4, 2.6, y0)] + [(2.6 + .36 * k, 2.96 + .36 * k, y0 - .15 * (k + 1)) for k in range(10)]; yf = prof[-1][2]; prof.append((6.2, 10.4, yf - .0)); prof[-1] = (6.2, 10.4, yf - .02)
    ye = base(*at(14.4)); n = max(2, int(round((yf - ye) / .16))); prof += [(10.4 + .34 * k, 10.74 + .34 * k, yf - .02 - (yf - ye) * (k + 1) / (n + 1)) for k in range(n)]
    for s0, s1, y in prof: block(at(s0), at(s1), 4.9, y - 0.55, y, C)
    for sd in (-2.6, 2.6):
        for (s0, s1, ya) in ((-0.4, 2.6, y0), (2.6, 6.2, yf + .7), (6.2, 10.4, yf)): block(at(s0, sd), at(s1, sd), 0.28, ya - 1.5 if s0 != 2.6 else yf - .6, ya + .95, tone(C, 1.04))
    for a, b2, w in (((39.6, 101.55), (44.3, 101.25), .5), ((66.9, 100.0), (71.8, 99.8), .5), ((32.5, 126.9), (33.1, 130.7), .5)):   # benches in the hedge's recesses
        y = base((a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2); y = max(y, F["light"](a[0], a[1])); block(a, b2, w, y - .4, y + .45, rgb("#9c7d5c"))
    for k in range(13):                                 # granite seats in Extrusion Plaza
        z = 90 + 5.6 * k; x = 17.6 + .045 * (z - 90) + (4.6 * (k % 2)); y = base(x, z); block((x, z), (x + 1.1, z + .1), 1.1, y - .3, y + .45, rgb("#8b8982"))
    # ---- the hedge's steel frame: posts and flat beams at the Seam and the gaps, sloping members over the Seam
    fr = []
    def rail(a, b2, every=4.4, off=0.2, posts=True, hgt=4.75):
        l = math.dist(a, b2); nn = ((b2[1] - a[1]) / l * off, -(b2[0] - a[0]) / l * off); n = max(1, round(l / every)); P = []
        for k in range(n + 1):
            x, z = a[0] + (b2[0] - a[0]) * k / n + nn[0], a[1] + (b2[1] - a[1]) * k / n + nn[1]; y = base(x, z); P.append((x, y + hgt + .3, z))
            if posts: fr.append((x, y - .5, z, x, y + hgt + .3, z, .16))
        for p, q in zip(P, P[1:]): fr.append((*p, *q, .2))
        return P
    w_ = rail((95.3, 81.4), (83.6, 100.3)); e_ = rail((91.7, 100.5), (101.2, 83.2))[::-1]
    for i, j in ((0, 1), (2, 1), (2, 3), (4, 3), (4, 4)): p, q = w_[min(i, len(w_) - 1)], e_[min(j, len(e_) - 1)]; fr.append((p[0], p[1] - .1, p[2], q[0], q[1] - .9 if i != j else q[1] - .1, q[2], .18))
    rail((83, 100.8), (72.3, 100.8), off=-.2); rail((66.4, 101.1), (44.8, 102.3), off=-.2); rail((39, 102.6), (30.3, 103.7), off=-.2)
    for a, b2 in (((31.4, 114.9), (25.2, 116.8)), ((25.7, 118.4), (31.8, 116.3)), ((30.2, 141.1), (35.9, 140.9)), ((36.6, 142.8), (30.9, 142.9))): rail(a, b2, 3, .0)
    # ---- planting: clumps over the painted drifts
    cl = []; pal = []; pi = {}
    def plant(kd, ki, x, y, z, hgt, sp):
        c = rgb(kinds[kd][ki][1]); c = tone(c, (.94, 1.0, 1.06)[int(h2(x, z, 20) * 3)]); k = pi.setdefault(c, len(pi)); cl.append((kinds[kd][ki][2], x, y, z, sp, hgt, k))
    good = {"L": clear.intersection(light).buffer(-.35), "D": clear.intersection(dark).difference(seam).buffer(-.35)}; [shapely.prepare(v) for v in good.values()]; sp = 1.36
    for i in range(int(30 / sp), int(108 / sp)):
        for j in range(int(100 / sp), int(160 / sp)):
            x, z = (i + .5 * (j % 2) + .55 * (h2(i, j, 14) - .5)) * sp, (j + .55 * (h2(i, j, 15) - .5)) * sp; p = Point(x, z)
            for sd, gd in good.items():
                if gd.contains(p): kd, ki = drift(x, z, sd); K = kinds[kd][ki]; room = gd.boundary.distance(p) + .45; v = .8 + .4 * h2(i, j, 16); plant(kd, ki, x, (F["light"] if sd == "L" else F["dark"])(x, z) + .08, z, K[3] * v, min(room, K[4] * (.85 + .3 * h2(i, j, 17))))
    shr = Polygon([(121.8, 104), (127.6, 106), (127.8, 158), (122.6, 158)]).union(area(1301603237)).union(area(1301603238)).buffer(-.6)
    for i in range(12, 48):
        for j in range(30, 68):
            x, z = (i + .6 * (h2(i, j, 18) - .5)) * 2.7, (j + .6 * (h2(i, j, 19) - .5)) * 2.7
            if shr.contains(Point(x, z)): plant("D", int(h2(i, j, 3) * 3), x, base(x, z) - .05, z, .8 + .5 * h2(i, j, 4), 1.45)
    # ---- trees: their own ground height inside the patch; the garden's get the finer LiDAR heights and spreading crowns
    J = json.load(open(os.path.join(D, "../lurie/refs/osm-garden-metres.json")))["trees"]; T = []; ng = 0
    for x, z, h in trees:
        m = next((t for t in J if math.dist((x, z), t[:2]) < 1), None)
        if not (6.5 < x < 134 and 76 < z < 188): T.append([x, z, h]); continue
        y = F["dark"](x, z) if dark.contains(Point(x, z)) else bowlH(x, z) if bowl.contains(Point(x, z)) else base(x, z); wide = bool(m and x > 64 and m[2] and m[2] >= 8); ng += wide
        T.append([x, z, m[2] if m and m[2] else h, round(y, 2), int(wide)])
    # ---- pack
    hedges, hp = pack(ht); y, last, seen = [], 1000, set()
    for a, b, c, k in hedges.pop("order"):
        for q in (a, b, c):
            if (k, q) not in seen: seen.add((k, q)); y.append(hy[(k, q)] - last); last = hy[(k, q)]
    lp, last = [], 0
    for k, l in loops:
        lp += [k, len(l)]
        for q in l: lp.append(hp[q] - last); last = hp[q]
    hedges |= {"y": ints(y), "attr": hattr, "loops": ints(lp)}
    cl.sort(key=lambda c: c[0]); col = lambda f: [f(c) for c in cl]; dl = lambda v: [b - a for a, b in zip([0] + v, v)]
    clumps = {k: ints(v) for k, v in dict(x=dl(col(lambda c: round(c[1] * 100))), y=dl(col(lambda c: round(c[2] * 100))), z=dl(col(lambda c: round(c[3] * 100))), s=col(lambda c: round(c[4] * 100) - 90), h=col(lambda c: round(c[5] * 100) - 80), c=col(lambda c: c[6])).items()}
    log = [str(stats), "cut pieces cover %.1f of the site's %.1f m2" % (sum(f.area for f in faces), (site[2] - site[0]) * (site[3] - site[1])), "ground pieces %d, triangles %d, points %d; hedge tops %d; lawns and beds from OSM %d; clumps %d; frame %d; spreading trees %d" % (len(faces), len(tris), len(pts), len(ht), greens, len(cl), len(fr), ng)]
    return {"land": land, "hedges": hedges, "blocks": blocks, "clumps": {"kinds": [sum(1 for c in cl if c[0] == k) for k in range(3)], "pal": ["%02x%02x%02x" % c for c in pi], **clumps}, "frame": [[round(v, 2) for v in f] for f in fr], "trees": T,
            "rink": [[round(a, 1), round(b, 1)] for a, b in area(764578897, True).exterior.coords[:-1]]}, log

def along(pts, d):                                      # points every d metres along a line, each with the next
    l = LineString(smooth(pts, False, 60)); P = [l.interpolate(k * d) for k in range(int(l.length / d) + 1)]
    return [((a.x, a.y), (b.x, b.y)) for a, b in zip(P, P[1:])]
def warpless(p, q, off):                                # a point square to the line p-q at p
    l = math.dist(p, q); return (p[0] - (q[1] - p[1]) / l * off, p[1] + (q[0] - p[0]) / l * off)
