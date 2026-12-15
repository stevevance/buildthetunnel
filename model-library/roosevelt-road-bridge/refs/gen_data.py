#!/usr/bin/env python3
"""Roosevelt Road bridge: the deck profile and the bent lines baked into model-library/roosevelt-road-bridge/roosevelt-road-bridge.js.
  python3 gen_data.py <dir with centre.csv (lidar_profile.py along the centreline, 5 m) and osm2.json (Overpass, tracks)>
Profile: LiDAR DSM along the centreline, median of 5 samples (takes out vehicles), minus 180.66 m NAVD88, every 15 m.
Bents: the midpoints of the wider gaps between the yard tracks (OSM) at the deck's north and south edges."""
import csv, json, sys, math
D = sys.argv[1]
C = (-87.634735, 41.867315); KX = 111320 * math.cos(math.radians(C[1])); G = 180.66
rows = []
for r in csv.DictReader(open(D + '/centre.csv')):
    try: rows.append((float(r['lon']), float(r['dsm_m'])))
    except ValueError: pass
med = lambda a: sorted(a)[len(a) // 2]
prof = []
for i in range(0, len(rows), 3):
    lon = rows[i][0]
    if lon < -87.63975 or lon > -87.62755: continue
    y = med([q[1] for q in rows[max(0, i - 2):i + 3]]) - G
    prof.append([round((lon - C[0]) * KX, 1), round(max(0, y), 2)])
prof[0][1] = 0; prof[-1][1] = 0
print('PROFILE', json.dumps(prof, separators=(',', ':')))
els = json.load(open(D + '/osm2.json')); els = els.get('elements', els)
def cross(g, lat):
    for a, b in zip(g, g[1:]):
        if (a['lat'] - lat) * (b['lat'] - lat) <= 0 and a['lat'] != b['lat']:
            return a['lon'] + (lat - a['lat']) / (b['lat'] - a['lat']) * (b['lon'] - a['lon'])
tr = []
for e in els:
    if e.get('tags', {}).get('railway') and e.get('geometry'):
        c, n, s = (cross(e['geometry'], la) for la in (41.86733, 41.86745, 41.86716))
        if c and c < -87.635: tr.append((c, n if n else c, s if s else c))
tr.sort()
bents = []
for m in (-87.63781, -87.63749, -87.637175, -87.63700, -87.636835, -87.636645, -87.63645, -87.63626, -87.63608, -87.635895, -87.635695, -87.63551):
    a = max(t for t in tr if t[0] < m); b = min(t for t in tr if t[0] > m)
    bents.append([round(((a[1] + b[1]) / 2 - C[0]) * KX, 1), round(((a[2] + b[2]) / 2 - C[0]) * KX, 1), round((b[0] - a[0]) * KX, 1)])
print('BENTS [xNorth, xSouth, gap]', json.dumps(bents, separators=(',', ':')))
print('TRACKS x', json.dumps([round((t[0] - C[0]) * KX, 1) for t in tr]))
