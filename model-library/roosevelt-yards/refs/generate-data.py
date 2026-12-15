# Makes the data block of model-library/roosevelt-yards/roosevelt-yards.js (data-block.js) from OpenStreetMap (osm-raw.json) and the 2022 Cook
# County LiDAR (the DTM/DSM rasters lidar-survey.py cached), and a check plot (check-plan.jpg).
#   python3 generate-data.py <cache-dir>
# Note: ArcGIS exportImage keeps pixels square in the image's units (degrees here), so the rasters cover more latitude
# than the bbox asked for; the georeferencing below allows for that (lidar-survey.py's first plots did not).
import json, math, sys, os
import numpy as np
from PIL import Image
from shapely.geometry import LineString, Polygon, Point, box
from shapely.ops import unary_union, substring
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.path import Path
CACHE = sys.argv[1]
C = (-87.6371, 41.8660)
KX = 111320 * math.cos(math.radians(C[1])); KY = 111070
m = lambda lon, lat: ((lon - C[0]) * KX, (lat - C[1]) * KY)          # metres, y north
ll = lambda x, y: (C[0] + x / KX, C[1] + y / KY)
W, S, E, N = -87.6405, 41.8595, -87.6340, 41.8722; w, h = 540, 1411
PXD = (E - W) / w; NT = (S + N) / 2 + h / 2 * PXD
z = np.load(os.path.join(CACHE, 'lidar.npz')); dtm, dsm = z['dtm'], z['dsm']; nd = dsm - dtm
def at(a, lon, lat):
    r, c = int(round((NT - lat) / PXD - 0.5)), int(round((lon - W) / PXD - 0.5))
    return float(a[min(max(r, 0), h - 1), min(max(c, 0), w - 1)])
ROOS = 41.86731                                                         # Roosevelt Rd's centreline (OSM's two bridge ways)
in_roos = lambda y, half=21: abs(y - (ROOS - C[1]) * KY) < half
CLIP = box(*m(-87.6393, 41.8597), *m(-87.6348, 41.8717))
els = json.load(open('osm-raw.json'))['elements']
geo = lambda e: [m(p['lon'], p['lat']) for p in e['geometry']]
# ---- tracks ----
tracks = []
for e in els:
    t = e.get('tags', {})
    if t.get('railway') != 'rail' or t.get('bridge') or 'Canadian' in t.get('operator', ''): continue
    ls = LineString(geo(e))
    if t.get('tunnel') == 'yes' and ll(*ls.centroid.coords[0])[1] > 41.8700: continue      # (under the buildings north of Polk St)
    passage = 1 if t.get('tunnel') == 'building_passage' else 0
    cls = 0 if t.get('service') in (None, 'crossover') else (2 if 'BNSF' in t.get('operator', '') else 1)
    part = ls.intersection(CLIP)
    for g in (part.geoms if hasattr(part, 'geoms') else [part]):
        if g.geom_type == 'LineString' and g.length > 4: tracks.append((cls, passage, g.simplify(0.08)))
print('tracks', len(tracks), 'by class', [sum(1 for t in tracks if t[0] == k) for k in (0, 1, 2)], 'length m', [round(sum(t[2].length for t in tracks if t[0] == k)) for k in (0, 1, 2)], 'vertices', sum(len(t[2].coords) for t in tracks))
trackU = unary_union([g.buffer(8) for _, _, g in tracks])
# ---- buildings ----
EXCL = {155559112, 155559122, 152449871, 155559109, 210541840, 210542660, 116032542, 151571142, 148788175, 1491636109}
blds, excl, tiny = [], [], []
for e in els:
    t = e.get('tags', {})
    if 'building' not in t or len(e['geometry']) < 4: continue
    poly = Polygon(geo(e)).buffer(0); name = t.get('name', '')
    if poly.is_empty or poly.geom_type != 'Polygon': continue
    c = poly.centroid
    if e['id'] in EXCL or 'ComEd' in name: excl.append(poly.buffer(18 if e['id'] == 155559109 else 2)); continue
    if not CLIP.contains(c) or in_roos(c.y, 24): continue
    if not (poly.intersects(trackU) or 'Amtrak' in name or 'Metra' in name): continue
    if poly.area < 14: tiny.append(c); continue
    x0, y0, x1, y1 = poly.bounds; vals = []
    for yy in np.arange(y0, y1, 1.2):
        for xx in np.arange(x0, x1, 1.0):
            if poly.contains(Point(xx, yy)): vals.append(at(nd, *ll(xx, yy)))
    vals = np.array(vals); up = vals[vals > 2.5]
    frac = len(up) / max(len(vals), 1)
    hgt = float(np.median(up)) if frac >= 0.3 else (4.0 if poly.area >= 60 else 0)
    kind = 1 if 'Amtrak' in name else (2 if 'Metra' in name else (1 if ll(c.x, c.y)[0] > -87.6370 else 2))
    print('bldg', e['id'], (name or t['building'])[:36], 'area', round(poly.area), 'roofed %.0f%%' % (frac * 100), 'h %.1f' % hgt, 'p90 %.1f' % (np.percentile(up, 90) if len(up) else 0), 'at', [round(v, 5) for v in ll(c.x, c.y)])
    if hgt > 0: blds.append((e['id'], name, round(hgt, 1), kind, poly.simplify(0.3)))
exclU = unary_union(excl); bU = unary_union([b[4].buffer(1.5) for b in blds] + [exclU])
# ---- service roads and the yard land ----
near = trackU.buffer(22); roads = []
for e in els:
    t = e.get('tags', {})
    if t.get('highway') != 'service' or t.get('bridge'): continue
    g = LineString(geo(e)).intersection(CLIP)
    if g.geom_type == 'LineString' and g.length > 8 and g.intersection(near).length >= 0.7 * g.length: roads.append(g.simplify(0.3))
land = [Polygon(geo(e)).buffer(0) for e in els if e.get('tags', {}).get('landuse') == 'railway' and e['tags'].get('location') != 'underground']
zone = unary_union([trackU] + [b[4].buffer(4) for b in blds] + [r.buffer(3) for r in roads] + land).buffer(14).buffer(-14)
zone = zone.intersection(CLIP).difference(exclU).buffer(-1.5).buffer(1.5)
rings = [Polygon(p.exterior).simplify(0.8) for p in (zone.geoms if hasattr(zone, 'geoms') else [zone]) if p.area > 800]
zoneU = unary_union(rings)
roads = [g2 for r in roads for g2 in (lambda x: x.geoms if hasattr(x, 'geoms') else [x])(r.intersection(zoneU)) if g2.geom_type == 'LineString' and g2.length > 8]
print('site rings', len(rings), 'area m2', [round(r.area) for r in rings], 'vertices', [len(r.exterior.coords) for r in rings], 'roads', len(roads), round(sum(r.length for r in roads)))
# ---- parked trains: where the 2022 LiDAR's surface stands 2.6-6.4 m over a yard track ----
runs = []; taken = Polygon()
order = sorted(range(len(tracks)), key=lambda i: -tracks[i][2].length)
for i in order:
    cls, passage, g = tracks[i]
    if cls == 0 or passage: continue
    n = int(g.length / 1.5); ok = []
    for k in range(n + 1):
        p = g.interpolate(k * 1.5); v = at(nd, *ll(p.x, p.y))
        ok.append(2.6 <= v <= 6.4 and not bU.contains(p) and not in_roos(p.y) and not taken.contains(p))
    k = 0
    while k <= n:
        if not ok[k]: k += 1; continue
        j = k
        while j + 1 <= n and (ok[j + 1] or (j + 2 <= n and ok[j + 2]) or (j + 3 <= n and ok[j + 3])): j += 1
        while not ok[j]: j -= 1
        if (j - k) * 1.5 >= 20:
            runs.append([i, round(k * 1.5, 1), round(j * 1.5, 1)]); taken = taken.union(substring(g, k * 1.5, j * 1.5).buffer(2.3))
        k = j + 1
print('runs', len(runs), 'length by class', [round(sum(r[2] - r[1] for r in runs if tracks[r[0]][0] == k)) for k in (1, 2)])
# ---- assumed: the BNSF/Metra yard as it stands at midday on a weekday (the LiDAR caught it nearly empty): a train on
# about two of every three of its longer tracks, clear of the switches (3.7 m from any other track) ----
from shapely.strtree import STRtree
lines = [t[2] for t in tracks]; tree = STRtree(lines)
def clear(i, p):
    for j in tree.query(p.buffer(3.7)):
        if j == i: continue
        o = lines[j]
        if o.distance(p) < 3.7:
            q = o.interpolate(o.project(p))
            if min(q.distance(Point(o.coords[0])), q.distance(Point(o.coords[-1]))) > 0.05: return False
    return True
nA = len(runs)
for i in order:
    cls, passage, g = tracks[i]
    if cls != 2 or passage or g.length < 150 or any(r[0] == i for r in runs) or (i * 7919) % 3 == 0: continue
    n = int(g.length / 1.5); ok = [False] * (n + 1)
    for k in range(n + 1):
        p = g.interpolate(k * 1.5)
        ok[k] = not bU.contains(p) and not in_roos(p.y) and not taken.contains(p) and clear(i, p)
    best = (0, 0); k = 0
    while k <= n:
        if not ok[k]: k += 1; continue
        j = k
        while j + 1 <= n and ok[j + 1]: j += 1
        if j - k > best[1] - best[0]: best = (k, j)
        k = j + 1
    a, b = best[0] * 1.5 + 6, best[1] * 1.5 - 6
    if b - a >= 100:
        b = min(b, a + 18.5 + 26.6 * (6 + (i * 31) % 6))
        runs.append([i, round(a, 1), round(b, 1), 1]); taken = taken.union(substring(g, a, b).buffer(2.3))
print('assumed Metra trains', len(runs) - nA, 'length', round(sum(r[2] - r[1] for r in runs[nA:])))
# ---- one or two straight Amtrak runs for the detailed train (177.85 m) ----
card = []
for r in sorted(runs, key=lambda r: -substring(tracks[r[0]][2], r[1], r[2]).centroid.x):
    i, s0, s1 = r[:3]
    if tracks[i][0] != 1 or s1 - s0 < 181 or len(card) >= 2 or any(c[0] == i for c in card): continue
    seg = substring(tracks[i][2], s0, s0 + 180); a, b = seg.coords[0], seg.coords[-1]
    if max(LineString([a, b]).distance(Point(p)) for p in seg.coords) < 0.4:
        card.append([i, s0, 1 if b[1] > a[1] else -1]); r[1] = round(s0 + 181, 1)
runs = [r for r in runs if r[2] - r[1] >= 20]
print('cardinal', card, [ll(*substring(tracks[c[0]][2], c[1], c[1] + 1).coords[0]) for c in card])
# ---- light towers: isolated returns more than 17 m up, on the yard land ----
pts = []
for r_, c_ in zip(*np.where(nd > 17)):
    lon, lat = W + (c_ + 0.5) * PXD, NT - (r_ + 0.5) * PXD; x, y = m(lon, lat)
    p = Point(x, y)
    if zoneU.contains(p) and not in_roos(y, 26) and bU.distance(p) > 4: pts.append((p, float(nd[r_, c_])))
cl = unary_union([p.buffer(5) for p, _ in pts]) if pts else Polygon()
lights = []
for g in (cl.geoms if hasattr(cl, 'geoms') else ([cl] if not cl.is_empty else [])):
    hs = [v for p, v in pts if g.contains(p)]
    if g.area < 400: lights.append((g.centroid.x, g.centroid.y, round(float(np.median(hs)), 1)))
print('lights', len(lights), 'heights', sorted(round(l[2]) for l in lights), 'tiny OSM buildings', len(tiny))
# ---- sheds OSM lacks: the LiDAR surface 5.6-12 m over the yard in long north-south blocks, off OSM's buildings and the
# Roosevelt Rd viaduct (Amtrak's long service-and-inspection sheds); and the crew footbridges (OSM footway bridges) ----
from scipy import ndimage
from shapely.geometry import MultiPoint
mask = (nd > 5.6) & (nd < 12)
rows_lat = NT - (np.arange(h) + 0.5) * PXD
mask[np.abs((rows_lat - ROOS) * KY) < 21, :] = False
lab, nlab = ndimage.label(mask)
for k, sl in enumerate(ndimage.find_objects(lab), 1):
    rr, cc = np.where(lab[sl] == k)
    if len(rr) < 450: continue
    rr = rr + sl[0].start; cc = cc + sl[1].start
    rect = MultiPoint([m(W + (c_ + 0.5) * PXD, NT - (r_ + 0.5) * PXD) for r_, c_ in zip(rr[::2], cc[::2])]).minimum_rotated_rectangle
    q = list(rect.exterior.coords); e1 = math.dist(q[0], q[1]); e2 = math.dist(q[1], q[2])
    lon_, wid = (e1, e2) if e1 > e2 else (e2, e1); a, b = (q[0], q[1]) if e1 > e2 else (q[1], q[2])
    ns = abs(b[1] - a[1]) / lon_
    if not zoneU.contains(rect.centroid) or ns < 0.86 or lon_ < 60 or not 6 < wid < 45 or rect.intersection(bU).area > 0.3 * rect.area: continue
    hg = round(float(np.median(nd[rr, cc])), 1)
    print('shed (LiDAR)', round(lon_), 'x', round(wid), 'm, h', hg, 'at', [round(v, 5) for v in ll(rect.centroid.x, rect.centroid.y)])
    blds.append((0, 'Amtrak service and inspection shed', hg, 3, rect))
foot = []
for e in els:
    t = e.get('tags', {})
    if t.get('highway') in ('footway', 'steps') and t.get('bridge'):
        g = LineString(geo(e)).intersection(zoneU)
        if g.geom_type == 'LineString' and g.length > 6 and not in_roos(g.centroid.y, 28): foot.append(g.simplify(0.3))
print('footbridges', len(foot), round(sum(f.length for f in foot)))
# ---- ground levels (NAVD88 m) ----
def med(a, sel): return round(float(np.median([at(a, *ll(*g.interpolate(f, normalized=True).coords[0])) for cls, ps, g in tracks if sel(g) for f in (0.2, 0.5, 0.8)])), 1)
print('track bed DTM south of Roosevelt', med(dtm, lambda g: g.centroid.y < -40), 'north', med(dtm, lambda g: g.centroid.y > 190), '| Canal St', [round(at(dtm, -87.63915, la), 1) for la in (41.862, 41.864, 41.866, 41.869)], '| Roosevelt deck DSM', [round(at(dsm, lo, ROOS), 1) for lo in (-87.638, -87.637, -87.636)], 'water', round(at(dtm, -87.6349, 41.865), 1))
# ---- the data block ----
enc = lambda coords: '[' + ','.join('%d,%d' % (round((ll(x, y)[0] - C[0]) * 1e6), round((ll(x, y)[1] - C[1]) * 1e6)) for x, y in coords) + ']'
out = ['// ---- data: made by model-library/roosevelt-yards/refs/generate-data.py from OpenStreetMap and the 2022 Cook County LiDAR. Coordinates are',
       '// flat lists of [dLon, dLat] in millionths of a degree from ROOSEVELT_YARDS_CENTRE. ----',
       'export const ROOSEVELT_YARDS_CENTRE = [%s, %s];' % C,
       '// the tracks: [class (0 main line, 1 Amtrak yard, 2 BNSF/Metra yard), 1 if inside a building, points]',
       'const TRACKS = [' + ',\n'.join('[%d,%d,%s]' % (c, p, enc(g.coords)) for c, p, g in tracks) + '];',
       '// trains standing in the yards: [track index, metres from, metres to] from the spring 2022 LiDAR; a 4th item, 1, marks an assumed one',
       'const RUNS = ' + json.dumps(runs, separators=(',', ':')) + ';',
       '// where the detailed Amtrak train stands: [track index, metres along it to its front coupler, +1 if it faces the track\'s start]',
       'const CARDINALS = ' + json.dumps(card, separators=(',', ':')) + ';',
       '// the buildings: [OSM way, name, roof height above the yard (LiDAR, m), 1 Amtrak / 2 Metra / 3 an open-sided shed found in the LiDAR, ring]',
       'const BUILDINGS = [' + ',\n'.join('[%d,%s,%s,%d,%s]' % (i, json.dumps(nm), hg, k, enc(p.exterior.coords)) for i, nm, hg, k, p in blds) + '];',
       '// crew footbridges over the tracks (OSM footway bridges)',
       'const FOOTBRIDGES = [' + ',\n'.join(enc(f.coords) for f in foot) + '];',
       '// service roads (OSM highway=service on the yard land)',
       'const ROADS = [' + ',\n'.join(enc(r.coords) for r in roads) + '];',
       '// yard lighting towers: [dLon, dLat, height in metres] (LiDAR returns more than 17 m up, clustered)',
       'const LIGHTS = ' + json.dumps([[round((ll(x, y)[0] - C[0]) * 1e6), round((ll(x, y)[1] - C[1]) * 1e6), hh] for x, y, hh in lights], separators=(',', ':')) + ';',
       '// the yard land, as closed rings',
       'const SITE = [' + ',\n'.join(enc(r.exterior.coords) for r in rings) + '];', '']
open('data-block.js', 'w').write('\n'.join(out)); print('data-block.js', os.path.getsize('data-block.js'), 'bytes')
# ---- the check plot ----
fig, ax = plt.subplots(1, 2, figsize=(11, 15), dpi=100)
for name, cy in (('south', 41.86285), ('north', 41.86885)):
    ax[0].imshow(Image.open(f'naip-{name}.jpg'), extent=(W, E, cy - 690 * 6.5e-6, cy + 690 * 6.5e-6), aspect='auto')
ax[1].imshow(np.clip(nd, 0, 14), extent=(W, E, NT - h * PXD, NT), aspect='auto', cmap='turbo')
L = lambda coords: list(zip(*[ll(x, y) for x, y in coords]))
for r in rings: [a.plot(*L(r.exterior.coords), color='#66ff66', lw=1.3) for a in ax]
for cls, ps, g in tracks: ax[0].plot(*L(g.coords), color=['#ffff00', '#00e5ff', '#ff8a00'][cls], lw=0.5)
for r in roads: ax[0].plot(*L(r.coords), color='white', lw=0.8, ls=':')
for i, nm, hg, k, p in blds:
    for a in ax: a.plot(*L(p.exterior.coords), color='white', lw=1)
    if p.area > 250: ax[0].text(*ll(p.centroid.x, p.centroid.y), '%s' % hg, color='white', fontsize=8, ha='center', weight='bold')
for r in runs: ax[0].plot(*L(substring(tracks[r[0]][2], r[1], r[2]).coords), color='red' if tracks[r[0]][0] == 1 else ('#ff00ff' if len(r) < 4 else '#ffffff'), lw=2)
for i, s0, d in card: ax[0].plot(*L(substring(tracks[i][2], s0, s0 + 178).coords), color='#00ff00', lw=3)
for x, y, hh in lights: [a.plot(*ll(x, y), marker='*', color='yellow', ms=9, mec='k') for a in ax]
for a in ax:
    a.set_xlim(-87.6398, -87.6344); a.set_ylim(41.8594, 41.8720); a.set_aspect(KY / KX); a.tick_params(labelsize=7); a.ticklabel_format(useOffset=False)
    a.set_xticks(np.arange(-87.639, -87.6344, 0.001)); a.axhline(ROOS, color='w', lw=0.5, ls='--')
fig.tight_layout(); fig.savefig('check-plan.jpg'); plt.close(fig)
