"""Grant Park: turns OpenStreetMap, the 2022 LiDAR and a few outlines read off the aerial into the module's data block.
Run: python -I refs/prep.py <model folder>  (needs shapely, numpy, scipy). Writes data/plan.json."""
import json, math, sys
import numpy as np
from scipy import ndimage
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union, polygonize, linemerge
G = sys.argv[1]; PK = G + '/private/pack-lidar'
KX = 111320 * math.cos(math.radians(41.8769)); KZ = 111070
E = {}; trees = []; seen = set()
# Merge the site pack's OSM file with the extra one (hedges, kerbs, flower beds, trees)
for f in (PK + '/osm.json', G + '/private/osm-extra.json'):
    for e in json.load(open(f))['elements']:
        if e['type'] == 'node' and e.get('tags', {}).get('natural') == 'tree' and e['id'] not in seen:
            seen.add(e['id']); trees.append(((e['lon'] + 87.6202) * KX, (41.8769 - e['lat']) * KZ))
        if e['type'] == 'way' and e.get('geometry'):
            E[e['id']] = ([((p['lon'] + 87.6202) * KX, (41.8769 - p['lat']) * KZ) for p in e['geometry'] if p], e.get('tags', {}))
way = lambda i: E[i][0]
poly = lambda i: Polygon(way(i)).buffer(0)
# ---- The blocks, along OSM's kerbs. The central block's kerb is four ways, closed along Balbo Dr's sidewalk
w, e_, n1, n2 = way(766036621), way(766036571), way(1153918467), way(765737832)
south = sorted([p for p in w + e_], key=lambda p: -p[1])[:2]
wn = w if w[0][1] < w[-1][1] else w[::-1]; en = e_ if e_[0][1] < e_[-1][1] else e_[::-1]
nn = sorted(n1 + way(1153918468) + n2, key=lambda p: p[0])
nn = [p for p in nn if p[1] < -146 or p[0] < 214]
centre = Polygon(wn[::-1] + nn + en).buffer(0)
butler = poly(139013800)
npc, spc = poly(401446863), poly(401446864)
k = way(763246730); med = Polygon(k).buffer(0).intersection(box(-172.6, 100, -40, 150))
blocks = unary_union([centre, butler, npc, spc, med])
print('blocks', [(round(b.area), [round(v) for v in b.bounds], b.is_valid) for b in (centre, butler, npc, spc, med)])
# ---- Read off the 2025 aerial (about +-1 m), in OSM's frame
PLAZA = Polygon([(68.5,-2.5),(94,-2.5),(94,-6),(106,-6),(106,-2.5),(133,-2.5),(133,31),(145,31),(165,50),(165,63),(171,63),(171,75),(180,82),(182,90),(198,90),
  (198,153),(184,153),(184,158),(174,166),(173,179),(165,179),(165,195),(148,212.5),(137,212.5),(137,245.5),(110.5,245.5),(110.5,250),(98,250),(98,245.5),(72,245.5),(72,212),(61,212),
  (40.5,194),(40.5,181),(33,181),(33,154),(-17,154),(-17,90),(33,90),(33,64),(37,64),(37,50),(56,31),(68.5,31)])
STEPS_E = box(198, 88, 204.5, 153); TAN_E = Polygon([(204.5,85),(222,85),(224,153),(204.5,153)])
STEPS = [Polygon([(94,-11),(106,-11),(106,-6),(94,-6)]), Polygon([(98,250),(110.5,250),(110.5,255),(98,255)])]
GRAY = [Polygon([(59,-36),(132,-36),(132,-18.5),(110,-18.5),(107,-11),(93,-11),(90,-18.5),(59,-18.5)]),
        Polygon([(69,262),(98,262),(98,255),(110.5,255),(110.5,262),(145,262),(145,280),(138,290),(74,290),(69,280)]),
        Polygon([(5.6,-286),(20.7,-285.6),(43.3,-278.5),(62.7,-261.6),(75.6,-239.7),(80,-213.8),(30.4,-211.7),(4.5,-237.5)]),
        Polygon([(-9.5,-387),(6.7,-404.5),(18.5,-388.7),(7.3,-377)]), box(6, -319, 16, -285), poly(763952139),
        Polygon([(-131,-30), (-131,-36), *[(-111 + 20*math.cos(t), -36 - 19*math.sin(t)) for t in np.linspace(math.pi, 0, 25)], (-91,-30)]),
        Polygon([(-13,-218),(4,-239),(31,-212),(11,-196)])]
GRAVEL = [poly(764016740), poly(764016725), Polygon([(-32,-427),(4.5,-428),(5.6,-405.5),(-12.7,-388),(-32,-388)]),
          Polygon([(-30,-215),(-8.4,-215),(8.8,-199),(8.4,-177),(-21,-174),(-30,-198)])]
# ---- Footways, widened to the widths seen on the aerial
WIDE = {914494123: 3.2, 914494117: 3.0, 914494139: 3.2, 914494146: 3.0, 914494134: 2.8, 914494115: 1.8, 914494114: 2.0, 914494118: 3.2, 1449450141: 3.0, 914494140: 3.5, 914494142: 2.0,
        913706627: 1.6, 933143035: 1.6, 913706602: 3.5, 913706609: 1.8, 913706622: 1.8, 913706612: 2.4, 913706613: 2.4, 913706619: 1.7, 913706621: 1.4, 913706607: 1.7, 913706614: 1.8, 913706632: 1.6, 913706620: 2.4}
CROSS = {914494102, 913706634, 913706625, 914494100, 914494096, 913706629, 913706630, 913706657, 913706656, 913706658, 913706666, 913706674, 913706675, 913706660, 913706663, 913706655}
walks = []
for i, (g, t) in E.items():
    if t.get('highway') not in ('footway', 'path', 'cycleway', 'pedestrian', 'steps') or t.get('footway') == 'crossing' or len(g) < 2: continue
    ring = g[0] == g[-1] and len(g) > 3
    if ring and t.get('highway') == 'pedestrian':
        if i in (765733544, 765734098):  # L- and U-shaped walks round the President's Courts: OSM closes them as areas
            walks.append(Polygon(g).buffer(0))
        elif i not in (766036602, 230512561, 764016740, 764016725): walks.append(Polygon(g).buffer(0))
        else: walks.append(Polygon(g).buffer(0))
        continue
    L = LineString(g)
    if not L.intersects(blocks): continue
    x = L.centroid.x
    r = WIDE.get(i, 4.2 if t.get('footway') == 'sidewalk' else 2.7 if i in CROSS else 2.6 if x < -150 else 1.5)
    walks.append(L.buffer(r, quad_segs=4, cap_style='square', join_style='mitre' if len(g) < 9 else 'round'))
# The four round gardens: a paved ring 16 m out, a green ring, and the flower bed OSM maps
rounds, bedrings = [], []
for i in (763100780, 763100781, 763229348, 763229349):
    c = poly(i).centroid; rounds.append(c.buffer(16, 24)); bedrings.append(c.buffer(11, 24))
# ---- Buckingham Fountain and the four small fountains
pool = poly(561821879); grassring = pool.buffer(5.1, join_style='mitre')
small = [poly(i).centroid for i in (178018504, 178018505, 178014292, 178014289)]
srings = [c.buffer(6, 16) for c in small]; spools = [c.buffer(2.9, 16) for c in small]
print('pool', [round(v, 1) for v in pool.bounds], 'small', [(round(c.x, 1), round(c.y, 1)) for c in small])
gardens = {i: poly(i) for i, (g, t) in E.items() if t.get('leisure') == 'garden' and g[0] == g[-1] and Polygon(g).buffer(0).within(blocks.buffer(1))}
BEDG = [i for i in gardens if str(i).startswith(('7629376', '7629375', '7639521', '7639641', '7640167', '7632467', '7631007')) and i not in (763100712, 763100720, 763100722, 763100707, 763100728, 763100733)]
ped144 = poly(763229350); southrose = poly(1228225157); northrose = poly(1228225156)
beds = [poly(i) for i, (g, t) in E.items() if t.get('landuse') == 'flowerbed' and g[0] == g[-1] and Point(g[0]).within(blocks)] + [gardens[i] for i in BEDG]
# The two pairs of ring beds in the North President's Court (aerial)
CIRC = [(-112.3, 19.7), (-103.6, 19.7), (-111, 67.5), (-101.8, 67.5)]
circ = [Point(p).buffer(3.1, 16).difference(Point(p).buffer(1.9, 16)) for p in CIRC]
U = unary_union
islands = U([p for i, p in gardens.items() if i not in (1228225156, 1228225157)])
hedgedbeds = U([Polygon([(135,34),(141,34),(162,55),(162,62.5),(150.5,62.5),(133.8,45.5)]) , Polygon([(69,34.5),(69,45.5),(51.5,63),(41.5,63),(41.5,52),(58,34.5)]),
  Polygon([(43.5,181),(51.5,181),(71.5,199),(71.5,209.5),(62.5,209.5),(43.5,192.5)]), Polygon([(161.5,179),(153,179),(136.8,198),(136.8,208),(147.5,208),(161.5,193)]), box(9.5,77.5,31.5,89.5), box(10,157,32,170.5)])
W = blocks.difference(U([pool, *spools]))
bed = U(beds).difference(ped144).intersection(W)
pink = U([PLAZA, med.intersection(box(-160.5, 100, -154.7, 150)), *circ]).intersection(W).difference(U([bed.difference(U(circ)), grassring, islands, hedgedbeds]))
bed = bed.difference(pink)
steps = U([*STEPS, STEPS_E]).intersection(W).difference(U([bed, islands, pink]))
gravel = U(GRAVEL).intersection(W).difference(U([bed, pink]))
path = U([*walks, *GRAY, *rounds, TAN_E, ped144]).intersection(W)
path = path.difference(U([bed, pink, steps, gravel, grassring, islands.difference(southrose), hedgedbeds, *srings, *[r for r in bedrings]]))
path = path.difference(northrose).difference(southrose.difference(ped144)) if True else path
# drop the median's street islands and slivers
path = path.buffer(-0.25, join_style='mitre').buffer(0.25, join_style='mitre').intersection(W)
rest = W.difference(U([bed, pink, steps, gravel, path]))
lawn = rest.buffer(-0.4, join_style='mitre').buffer(0.4, join_style='mitre').intersection(rest)          # drops slivers; the walks take them
path = U([path, rest.difference(lawn)]).buffer(0.01, join_style='mitre').difference(U([bed, pink, steps, gravel, lawn]))
# ---- Buildings
bld = {i: way(i) for i in (561883764, 561883768, 149987521, 149987562, 763100743, 764017202, 210671695, 210671739, 764016994)}
a = np.load(PK + '/ndsm.npy'); kk = a.shape[0] / 960.0
def at(x, z): return a[min(a.shape[0]-1, max(0, int((z + 480) * kk))), min(a.shape[1]-1, max(0, int((x + 480) * kk)))]
def inside(p, step=0.6):
    x0, z0, x1, z1 = p.bounds
    return np.array([at(x, z) for x in np.arange(x0, x1, step) for z in np.arange(z0, z1, step) if p.contains(Point(x, z))])
for i, g in bld.items():
    v = inside(Polygon(g)); print(i, [(round(p[0], 1), round(p[1], 1)) for p in g], np.round(np.percentile(v, [10, 50, 90, 99]), 1))
c = pool.centroid; print('fountain centre', c.x, c.y, 'heights by radius', [(r, round(float(np.median([at(c.x + r*math.cos(t), c.y + r*math.sin(t)) for t in np.linspace(0, 6.28, 48)])), 2)) for r in (0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,22,30,36)])
rg = way(764017202)
print('shell', [(u, v, round(float(at(*[ (rg[0][q]*(1-u)+rg[1][q]*u)*(1-v)+(rg[3][q]*(1-u)+rg[2][q]*u)*v for q in (0,1)])), 1)) for u in (.1,.5,.9) for v in (.1,.3,.5,.7,.9)])
# ---- Trees: OSM's positions, LiDAR heights, plus canopy the LiDAR shows and OSM lacks
nobuild = U([Polygon(g).buffer(2) for g in bld.values()])
T = [(x, z) for x, z in trees if blocks.contains(Point(x, z)) and not nobuild.contains(Point(x, z))]
mx = ndimage.maximum_filter(np.nan_to_num(a), size=int(2 * 2.2 * kk) | 1)
def hgt(x, z): return float(mx[int((z + 480) * kk), int((x + 480) * kk)])
from scipy.spatial import cKDTree
def radii(T):
    d = cKDTree(T).query(T, k=2)[0][:, 1]
    return [min(6.5, max(1.3, 0.62 * di), 0.36 * max(3.5, hgt(*p)) + 0.6) for di, p in zip(d, T)]
R = radii(T)
cover = np.zeros(a.shape, bool); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
def stamp(x, z, r):
    i, j, q = int((z + 480) * kk), int((x + 480) * kk), int(r * kk) + 1
    s = np.s_[max(0, i-q):i+q+1, max(0, j-q):j+q+1]; cover[s] |= (yy[s] - i)**2 + (xx[s] - j)**2 <= (r * kk)**2
for (x, z), r in zip(T, R): stamp(x, z, r + 3.0)
from PIL import Image, ImageDraw
def mask(g):
    im = Image.new('1', a.shape[::-1]); d = ImageDraw.Draw(im)
    for p in getattr(g, 'geoms', [g]):
        d.polygon([((x + 480) * kk, (z + 480) * kk) for x, z in p.exterior.coords], fill=1)
        for h in p.interiors: d.polygon([((x + 480) * kk, (z + 480) * kk) for x, z in h.coords], fill=0)
    return np.array(im)
ok = mask(blocks.buffer(-1.5).difference(nobuild).difference(U([pink, grassring, pool, *GRAY, path.buffer(1.2)])).difference(box(18, -385, 172, -214)))
sm = ndimage.gaussian_filter(np.nan_to_num(a), 1.6); cand = ok & (sm > 4) & ~cover
extra = []
while True:
    v = np.where(cand & ~cover, sm, 0); m = int(v.argmax())
    if v.flat[m] < 4: break
    i, j = divmod(m, a.shape[1]); x, z = j / kk - 480, i / kk - 480
    extra.append((x, z)); stamp(x, z, 8.6)
print('osm trees', len(T), 'added', len(extra))
n0 = len(T); T += extra; R = radii(T)
# a slim crown between taller neighbors would take their height from the LiDAR: cap it by its spread
TT = [[round(x, 1), round(z, 1), round(min(24, max(3.2, hgt(x, z)), 99 if r > 2.45 else 3.2 * r + 1.8), 1), round(max(r, 3.4) if i >= n0 else r, 1)] for i, ((x, z), r) in enumerate(zip(T, R))]
print('heights', np.percentile([t[2] for t in TT], [5, 25, 50, 75, 95]), 'low', sum(t[2] <= 3.3 for t in TT))
# ---- Hedges, 1.1 m wide
hl = [LineString(g).buffer(0.55, cap_style='square', join_style='mitre') for i, (g, t) in E.items() if t.get('barrier') == 'hedge' and LineString(g).within(blocks.buffer(1))]
ring_h = [c2.buffer(6, 16).difference(c2.buffer(5, 16)) for c2 in small]
hedge = U(hl + ring_h).difference(U([pool.buffer(3)] )).simplify(0.2)
hv = inside(hedge); print('hedge LiDAR', np.round(np.percentile(hv, [10, 25, 50, 75]), 2))
def out(g, tol=0.12, amin=3.0):
    r = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon' or p.area < amin: continue
        p = p.simplify(tol).buffer(0)
        for q in (p.geoms if hasattr(p, 'geoms') else [p]):
            if q.area < amin: continue
            r.append([[[round(x, 2), round(z, 2)] for x, z in ring.coords[:-1]] for ring in [q.exterior, *[h for h in q.interiors if Polygon(h).area > 0.4]]])
    return r
# clumps: planting spots in the flower beds, on a jittered 1.7 m lattice
clumps = []
for p in (bed.geoms if hasattr(bed, 'geoms') else [bed]):
    x0, z0, x1, z1 = p.bounds; q = p.buffer(-0.5); s = 2.5
    for i in range(int((x1 - x0) / s) + 1):
        for j in range(int((z1 - z0) / s) + 1):
            h = math.sin((i * 12.9 + j * 78.2 + x0) ) * 43758.5; h -= math.floor(h); h2 = (h * 97.3) % 1
            c3 = Point(x0 + (i + 0.25 + 0.5 * h) * s, z0 + (j + 0.25 + 0.5 * h2) * s)
            if q.contains(c3): clumps.append([round(c3.x, 1), round(c3.y, 1)])
D = {'ground': {n: out(g) for n, g in (('lawn', lawn), ('path', path), ('pink', pink), ('steps', steps), ('gravel', gravel), ('bed', bed))},
     'base': out(blocks.difference(pool.buffer(-0.5)), 0.1),
     'hedge': out(hedge, 0.02, 0.5), 'pool': out(pool)[0][0], 'grass': [], 'small': [[round(c.x, 2), round(c.y, 2)] for c in small],
     'b': {str(i): [[round(x, 2), round(z, 2)] for x, z in g[:-1]] for i, g in bld.items()}, 'trees': TT, 'nOsm': n0, 'clumps': clumps,
     'bounds': [round(v, 1) for v in blocks.bounds]}
json.dump(D, open(G + '/data/plan.json', 'w'), separators=(',', ':'))
print({n: (len(g), sum(len(r) for p in g for r in p)) for n, g in D['ground'].items()}, 'hedge', len(D['hedge']), sum(len(r) for p in D['hedge'] for r in p), 'clumps', len(clumps), 'bytes', len(json.dumps(D)), D['bounds'])
# a quick look at the plan
S = 3; im = Image.new('RGB', (int((blocks.bounds[2]-blocks.bounds[0])*S)+20, int((blocks.bounds[3]-blocks.bounds[1])*S)+20), (70, 74, 80)); d = ImageDraw.Draw(im)
P = lambda r: [((x - blocks.bounds[0]) * S + 10, (z - blocks.bounds[1]) * S + 10) for x, z in r]
COL = {'lawn': (105, 145, 70), 'path': (205, 200, 188), 'pink': (214, 170, 160), 'steps': (150, 160, 175), 'gravel': (180, 165, 135), 'bed': (130, 90, 80)}
for n in COL:
    for p in D['ground'][n]:
        pass
    if n == 'lawn': pass
# holes need the true partition, so draw again from the geometry, lawn first then the others by area
for n, g in (('lawn', lawn), ('path', path), ('gravel', gravel), ('steps', steps), ('pink', pink), ('bed', bed), ('lawn', lawn)):
    M = mask(g)
    ys, xs = np.nonzero(np.array(im.convert('L')) >= 0) if False else (None, None)
    mm = Image.fromarray(M).resize((int(960 * S), int(960 * S))).crop((int((blocks.bounds[0] + 480) * S) - 10, int((blocks.bounds[1] + 480) * S) - 10, int((blocks.bounds[0] + 480) * S) - 10 + im.width, int((blocks.bounds[1] + 480) * S) - 10 + im.height))
    im.paste(COL[n], mask=mm)
d = ImageDraw.Draw(im)
for p in D['hedge']: d.polygon(P(p[0]), outline=(30, 80, 40))
for i, (x, z, h, r) in enumerate(TT):
    (px, pz), = P([(x, z)]); d.ellipse((px - r*S, pz - r*S, px + r*S, pz + r*S), outline=(20, 90, 20) if i < n0 else (255, 60, 0))
im.save(sys.argv[2])
