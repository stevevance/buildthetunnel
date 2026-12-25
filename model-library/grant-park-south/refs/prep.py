"""Grant Park, south part: turns OpenStreetMap, the 2022 LiDAR and shapes read off the aerial into the module's data block.
Adapted from ../../grant-park/refs/prep.py, so the two halves match.
Run: python -I refs/prep.py <model folder> <preview.png>  (needs shapely, numpy, scipy, Pillow). Writes data/plan.json."""
import json, math, sys
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union as U
from PIL import Image, ImageDraw
G = sys.argv[1]; PK = G + '/private/pack-lidar'; H = 430
KX = 111320 * math.cos(math.radians(41.8703)); KZ = 111070
E, trees, seen, rel = {}, [], set(), {}
loc = lambda g: [((p['lon'] + 87.6204) * KX, (41.8703 - p['lat']) * KZ) for p in g if p]
for f in (PK + '/osm.json', G + '/private/osm-extra.json'):
    for e in json.load(open(f))['elements']:
        t = e.get('tags', {})
        if e['type'] == 'node' and t.get('natural') == 'tree' and e['id'] not in seen:
            seen.add(e['id']); trees.append(loc([e])[0])
        if e['type'] == 'way' and e.get('geometry'): E[e['id']] = (loc(e['geometry']), t)
        if e['type'] == 'relation' and t.get('natural') == 'sand':
            rel[e['id']] = [loc(m['geometry']) for m in e['members'] if m['role'] == 'outer' and m.get('geometry')]
way = lambda i: E[i][0]
poly = lambda i: Polygon(way(i)).buffer(0)
# ---- The three blocks, along OSM's kerbs, retaining walls and the fence round the tracks
A = Polygon(way(766323309) + way(766356963) + [(-212, 111), (-212, 102)] + way(1253424232) + [(-211, -121)] + way(1253424231) + [(-215, -308)]).buffer(0)
B = Polygon(way(766323307) + [(-155, -309), (-155, -284)] + way(1253424249) + way(1253424251) + [(-41, 295)]).buffer(0)
C = Polygon(way(766114487) + way(766114488)[:-2] + way(766114489)).buffer(0)
big = lambda g: max(g.geoms, key=lambda p: p.area) if hasattr(g, 'geoms') else g
A, B, C = map(big, (A, B, C)); blocks = U([A, B, C])
print('blocks', [(round(b.area), [round(v) for v in b.bounds]) for b in (A, B, C)])
im = Image.open(PK + '/ortho.jpg').convert('RGB'); K = im.width / (2 * H); rgb = np.asarray(im).astype(float)
a = np.nan_to_num(np.load(PK + '/ndsm.npy')); kk = a.shape[0] / (2 * H)
at = lambda x, z: float(a[min(a.shape[0]-1, max(0, int((z + H) * kk))), min(a.shape[1]-1, max(0, int((x + H) * kk)))])
def mask(g, k=kk, n=a.shape[0]):
    m = Image.new('1', (n, n)); d = ImageDraw.Draw(m)
    for p in getattr(g, 'geoms', [g]):
        if p.geom_type != 'Polygon': continue
        d.polygon([((x + H) * k, (z + H) * k) for x, z in p.exterior.coords], fill=1)
        for h in p.interiors: d.polygon([((x + H) * k, (z + H) * k) for x, z in h.coords], fill=0)
    return np.array(m)
# ---- Ball diamonds: OSM's infields, each in the tone the aerial shows, with its square (home plate) corner
clay, clayb, fields = [], [], []
for i, rings in rel.items():
    p = Polygon(rings[0]).buffer(0)
    if not blocks.contains(p.centroid): continue
    col = rgb[mask(p.buffer(-3), K, im.width)].mean(0); x0, z0, x1, z1 = p.bounds
    home = min([(x0, z0), (x1, z0), (x0, z1), (x1, z1)], key=lambda q: p.distance(Point(q)))
    pale = col[0] - col[2] < 25; (clayb if pale else clay).append(p)
    fields.append([round(home[0], 1), round(home[1], 1), 1 if home[0] == x0 else -1, 1 if home[1] == z0 else -1])
    print('field', i, [round(v) for v in p.bounds], col.round(), 'pale' if pale else 'tan', fields[-1])
clay, clayb = U(clay), U(clayb)
# ---- Walks, widened to the widths seen on the aerial (half widths)
WIDE = {913709367: 3.1, 913709363: 3.0, 913709365: 2.8, 913709361: 2.8, 913709359: 2.9, 913709393: 2.7, 933143023: 1.9, 766396446: 2.8, 956135019: 3.2, 913709371: 2.4, 1281268973: 1.0,
        913709395: 3.0, 766323316: 2.6, 1281268972: 1.5, 1038884794: 4.0, 956135017: 4.0, 914494154: 2.2}
walks, steps = [], []
for i, (g, t) in E.items():
    hw = t.get('highway')
    if hw not in ('footway', 'path', 'cycleway', 'pedestrian', 'steps') or t.get('footway') in ('crossing', 'traffic_island') or t.get('surface') in ('grass', 'woodchips') or t.get('bridge') or str(t.get('layer', '0')).startswith('-') or len(g) < 2: continue
    L = LineString(g)
    if not L.intersects(blocks): continue
    if t.get('area') == 'yes':
        walks.append(Polygon(g).buffer(0)); continue
    r = WIDE.get(i, 3.0 if t.get('footway') == 'sidewalk' else 2.4 if hw == 'cycleway' else 1.9)
    (steps if hw == 'steps' else walks).append(L.buffer(r, quad_segs=4, cap_style='flat' if hw == 'steps' else 'square', join_style='mitre' if len(g) < 7 else 'round'))
chips = [LineString(g).buffer(1.0, quad_segs=3) for i, (g, t) in E.items() if t.get('surface') == 'woodchips']
# ---- Gardens. OSM's outlines give the walks their edges; the formal ones are beds
inb = {i: poly(i) for i, (g, t) in E.items() if t.get('leisure') == 'garden' and g[0] == g[-1] and len(g) > 3 and blocks.buffer(1).contains(Polygon(g).buffer(0))}
SCROLL = [i for i in inb if 766344011 <= i <= 766344058 and len(way(i)) == 17]
OVAL = [766344059, 766344060, 766344061, 766344062]
SQ = [i for i, (g, t) in E.items() if t.get('barrier') == 'hedge' and t.get('area') == 'yes' and g[0] == g[-1] and blocks.contains(Polygon(g).buffer(0))]
BEDS = [763262306, 766343982, 766343983, 766343984, 766356965]
print('scrolls', len(SCROLL), 'squares', len(SQ), 'gardens', len(inb))
RC = LineString(way(913709395)).centroid if way(913709395)[0] != way(913709395)[-1] else poly(913709395).centroid
disc = RC.buffer(9, 20); print('round garden', RC)
FC = poly(561886811).centroid
LOGAN = Point(-253.9, -35.5)
bed = U([*[poly(i) for i in SCROLL + OVAL if i in inb], *[inb[i].buffer(-1.2) for i in BEDS if i in inb],          RC.buffer(2.6, 14), RC.buffer(12.6, 24).difference(RC.buffer(11, 24)).difference(LineString([RC, (RC.x - 14, RC.y + 8)]).buffer(2))]).intersection(blocks)
islands = U(list(inb.values())).difference(disc)
skate = poly(288932982).intersection(blocks)
court = U([poly(1281270334), poly(1281270335)])
pitches = [way(i)[:4] for i, (g, t) in E.items() if t.get('sport') in ('pickleball', 'tennis') and t.get('leisure') == 'pitch' and court.contains(Polygon(g).centroid)]
blue = U([Polygon(p).buffer(0.9 if Polygon(p).area > 150 else 0.3, join_style='mitre') for p in pitches])
yard = poly(1490354706)
fountain = FC.buffer(4.4, 24)
W = blocks.difference(fountain)
clay, clayb = clay.intersection(W), clayb.intersection(W)
hard = U([clay, clayb, skate, court]); W2 = W.difference(hard)
steps = U(steps).intersection(W2).difference(bed)
gravel = U([poly(349234970), box(-118, -52, -44, -30), *chips]).intersection(W2).difference(U([bed, steps, yard]))
path = U([*walks, disc, yard, FC.buffer(7.2, 24)]).intersection(W2).difference(U([bed, steps, gravel])).difference(islands.difference(U([poly(178602554), yard])))
path = path.buffer(-0.25, join_style='mitre').buffer(0.25, join_style='mitre').intersection(W2)
rest = W2.difference(U([bed, steps, gravel, path]))
lawn = rest.buffer(-0.4, join_style='mitre').buffer(0.4, join_style='mitre').intersection(rest)
path = U([path, rest.difference(lawn)]).buffer(0.01, join_style='mitre').difference(U([bed, steps, gravel, lawn, hard, fountain]))
# ---- Buildings this model draws
BL = (210542696, 210542697, 210542757, 1457884589, 1290892228)
bld = {i: way(i) for i in BL}
pyl = [i for i in (766344002, 766344006, 766344808, 766344809, 766344812)]
wingW = [at(x, z) for x in np.arange(-85, -79, .7) for z in np.arange(-16, 0, .7)]; wingN = [at(x, z) for x in np.arange(-75, -45, .7) for z in np.arange(-23, -20.5, .7)]; wingS = [at(x, z) for x in np.arange(-88, -79, .7) for z in np.arange(4, 23, .7)]
print('garage wings', np.percentile(wingW, [25, 50, 75]).round(1), np.percentile(wingN, [25, 50, 75]).round(1), np.percentile(wingS, [25, 50, 75]).round(1), 'canopy', np.percentile([at(x, z) for x in np.arange(-222, -217, .7) for z in np.arange(-84, -63, .7)], [25, 50, 75]).round(1))
# ---- Trees: OSM's positions, LiDAR heights, plus canopy the LiDAR shows and OSM lacks
ramp = U([LineString(way(766396447)).buffer(4), LineString([(-216, 55), (-216, 107)]).buffer(3), LineString(way(156515932)).buffer(3.5), box(-228, 101, -80, 113)])
nob = U([*[Polygon(g).buffer(2) for g in bld.values()], ramp, LOGAN.buffer(6), fountain.buffer(2)])
ovals = U([poly(i) for i in OVAL]); cones = [[round(x, 1), round(z, 1)] for x, z in trees if ovals.contains(Point(x, z))]; print('cones', cones)
nob = U([nob, ovals])
T = [(x, z) for x, z in trees if blocks.contains(Point(x, z)) and not nob.contains(Point(x, z))]
mx = ndimage.maximum_filter(a, size=int(2 * 2.2 * kk) | 1)
hgt = lambda x, z: float(mx[int((z + H) * kk), int((x + H) * kk)])
def radii(T):
    d = cKDTree(T).query(T, k=2)[0][:, 1]
    return [min(6.5, max(1.3, 0.62 * di), 0.36 * max(3.5, hgt(*p)) + 0.6) for di, p in zip(d, T)]
R = radii(T); cover = np.zeros(a.shape, bool); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
def stamp(x, z, r):
    i, j, q = int((z + H) * kk), int((x + H) * kk), int(r * kk) + 1
    s = np.s_[max(0, i-q):i+q+1, max(0, j-q):j+q+1]; cover[s] |= (yy[s] - i)**2 + (xx[s] - j)**2 <= (r * kk)**2
for (x, z), r in zip(T, R): stamp(x, z, r + 3.0)
ok = mask(blocks.buffer(-1.5).difference(U([nob, hard, yard, path.buffer(1.0), poly(766114499)])))
sm = ndimage.gaussian_filter(a, 1.6); cand = ok & (sm > 3.5) & ~cover; extra = []
while True:
    v = np.where(cand & ~cover, sm, 0); m = int(v.argmax())
    if v.flat[m] < 3.5: break
    i, j = divmod(m, a.shape[1]); x, z = j / kk - H, i / kk - H
    extra.append((x, z)); stamp(x, z, 7.6)
n0 = len(T); T += extra; R = radii(T); print('osm trees', n0, 'added', len(extra))
TT = [[round(x, 1), round(z, 1), round(min(24, max(3.2, hgt(x, z)), 99 if r > 2.45 else 3.2 * r + 1.8), 1), round(max(r, 3.2) if i >= n0 else r, 1)] for i, ((x, z), r) in enumerate(zip(T, R))]
# ---- Hedges: OSM's lines, the squares at the scrolls' ends, and a clipped edge round each scrolled bed
hl = [LineString(g).buffer(0.55, cap_style='square', join_style='mitre') for i, (g, t) in E.items() if t.get('barrier') == 'hedge' and t.get('area') != 'yes' and LineString(g).within(blocks)]
sq = [poly(i).difference(poly(i).buffer(-0.7, join_style='mitre')) for i in SQ]
edge = [poly(i).difference(poly(i).buffer(-0.55)) for i in SCROLL]
hedge, low = U(hl).simplify(0.2), U(sq + edge).simplify(0.05)
# ---- Stone walls and balustrades OSM maps inside the blocks
walls = U([LineString(g).buffer(0.25, cap_style='flat', join_style='mitre') for i, (g, t) in E.items() if t.get('barrier') == 'wall' and LineString(g).length > 5 and LineString(g).within(blocks.buffer(0.3)) and i not in (766114488, 766323328, 766323329, 766343980, 766343981)])
# ---- Agora: the darkest spots on its paving are the figures (their shadows run a little south-east), 106 of them
ag = poly(178602554).buffer(-0.5); lum = rgb.mean(2); m = mask(ag, K, im.width)
# darkness against the paving close by, so that a tower's shadow over the south end doesn't count
w = ndimage.gaussian_filter(m.astype(float), 9); g = ndimage.gaussian_filter(np.where(m, lum, 0), 9) / np.maximum(w, 1e-3) - ndimage.gaussian_filter(lum, 1.3); s = np.where(m, g, 0) * (np.arange(im.height)[:, None] < (278 + H) * K); fig = []
yy2, xx2 = np.ogrid[0:im.height, 0:im.width]
while len(fig) < 106:
    i, j = divmod(int(s.argmax()), im.width); fig.append([round(j / K - H, 1), round(i / K - H, 1), round(float(s[i, j]))])
    q = int(1.05 * K); y0, x0 = i - q, j - q; sub = s[y0:i+q+1, x0:j+q+1]; sub[(yy2[y0:i+q+1] - i)**2 + (xx2[:, x0:j+q+1] - j)**2 <= q * q] = 0
print('logan top', max(at(LOGAN.x + u, LOGAN.y + v) for u in np.arange(-4, 4, .4) for v in np.arange(-4, 4, .4)), 'agora z', min(f[1] for f in fig), max(f[1] for f in fig))
print('agora darkness', fig[0][2], fig[60][2], fig[105][2])
def out(g, tol=0.12, amin=3.0):
    r = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon' or p.area < amin: continue
        p = p.simplify(tol).buffer(0)
        for q in (p.geoms if hasattr(p, 'geoms') else [p]):
            if q.area < amin: continue
            r.append([[[round(x, 2), round(z, 2)] for x, z in ring.coords[:-1]] for ring in [q.exterior, *[h for h in q.interiors if Polygon(h).area > 0.4]]])
    return r
clumps = []; formal = U([poly(i) for i in SCROLL + OVAL])
# the gardens beside the footbridge's ramp are green: shrubs on lawn, no bare bed
shrubs = U([inb[i].buffer(-1.5) for i in (766323315, 766323314, 766323333, 766323312) if i in inb]).intersection(lawn)
for p in [*getattr(bed, 'geoms', [bed]), *getattr(shrubs, 'geoms', [shrubs])]:
    x0, z0, x1, z1 = p.bounds; f = formal.intersects(p.centroid.buffer(2)); q = p.buffer(-0.5); s = 1.35 if f else 2.6
    for i in range(int((x1 - x0) / s) + 1):
        for j in range(int((z1 - z0) / s) + 1):
            h = math.sin((i * 12.9 + j * 78.2 + x0)) * 43758.5; h -= math.floor(h); h2 = (h * 97.3) % 1
            c3 = Point(x0 + (i + 0.25 + 0.5 * h) * s, z0 + (j + 0.25 + 0.5 * h2) * s)
            if q.contains(c3): clumps.append([round(c3.x, 1), round(c3.y, 1)])
r2 = lambda g: [[round(x, 2), round(z, 2)] for x, z in g]
GR = {'lawn': lawn, 'path': path, 'steps': steps, 'gravel': gravel, 'bed': bed, 'clay': clay, 'clayb': clayb, 'skate': skate, 'court': court.difference(blue), 'blue': blue}
D = {'ground': {n: out(g) for n, g in GR.items()}, 'base': out(blocks, 0.1), 'hedge': out(hedge, 0.02, 0.5), 'low': out(low, 0.03, 0.2), 'walls': out(walls, 0.03, 0.5),
     'pitches': [r2(p) for p in pitches], 'fences': [r2(way(i)[:-1]) for i in (1281270334, 1281270335)], 'fields': fields, 'fig': [f[:2] for f in fig],
     'cones': cones, 'fc': r2([(FC.x, FC.y)])[0], 'rc': r2([(RC.x, RC.y)])[0], 'east': r2(way(766396447)), 'south': r2(way(156515932)),
     'hebe': r2(way(1457885975)[:-1]), 'tan': [f[0] for f in fields if clay.distance(Point(f[0], f[1])) < 1], 'pyl': [r2([poly(i).centroid.coords[0]])[0] for i in pyl], 'b': {str(i): r2(g[:-1]) for i, g in bld.items()}, 'trees': TT, 'nOsm': n0, 'clumps': clumps, 'bounds': [round(v, 1) for v in blocks.bounds]}
json.dump(D, open(G + '/data/plan.json', 'w'), separators=(',', ':'))
print({n: (len(g), sum(len(r) for p in g for r in p)) for n, g in D['ground'].items()}, 'hedge', sum(len(r) for p in D['hedge'] + D['low'] for r in p), 'walls', len(D['walls']), 'clumps', len(clumps), 'pitches', len(pitches), 'bytes', len(json.dumps(D)), D['bounds'], 'east', D['east'][0], D['east'][-1])
# ---- A quick look: the plan beside the aerial
S = 2.2; n = int(2 * H * S); pv = Image.new('RGB', (n, n), (70, 74, 80))
COL = {'lawn': (105, 145, 70), 'path': (205, 200, 188), 'steps': (150, 160, 175), 'gravel': (180, 165, 135), 'bed': (130, 90, 80), 'clay': (205, 160, 120), 'clayb': (225, 205, 185), 'skate': (215, 205, 180), 'court': (110, 140, 100), 'blue': (90, 140, 210)}
for k, g in GR.items(): pv.paste(COL[k], mask=Image.fromarray(mask(g, S, n)))
d = ImageDraw.Draw(pv); P = lambda r: [((x + H) * S, (z + H) * S) for x, z in r]
for p in D['hedge'] + D['low']: d.polygon(P(p[0]), outline=(20, 60, 30))
for i, (x, z, h, r) in enumerate(TT):
    (px, pz), = P([(x, z)]); d.ellipse((px - r*S, pz - r*S, px + r*S, pz + r*S), outline=(20, 90, 20) if i < n0 else (255, 60, 0))
for x, z in D['fig']: (px, pz), = P([(x, z)]); d.ellipse((px - 1, pz - 1, px + 1, pz + 1), fill=(90, 30, 10))
cr = [int((v + H) * S) for v in (-315, -325, 265, 312)]; pv = pv.crop(cr)
pv.save(sys.argv[2])
