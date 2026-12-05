# Survey of the OSM extract (osm-raw.json): big buildings, rail ways by owner, landuse rings; plots them beside the ortho.
import json, math, sys, urllib.request, os
d = json.load(open('osm-raw.json'))
LON0, LAT0 = -87.6372, 41.8660
KX = 111320 * math.cos(math.radians(LAT0)); KY = 111070
def loc(p): return ((p['lon'] - LON0) * KX, (LAT0 - p['lat']) * KY)
def area(pts):
    return abs(sum(pts[i][0]*pts[i+1][1] - pts[i+1][0]*pts[i][1] for i in range(len(pts)-1))) / 2
def length(pts): return sum(math.dist(pts[i], pts[i+1]) for i in range(len(pts)-1))
B = []; R = {}; 
for e in d['elements']:
    t = e.get('tags', {}); g = [loc(p) for p in e['geometry']]
    if 'building' in t:
        a = area(g); cx = sum(p['lon'] for p in e['geometry'])/len(g); cy = sum(p['lat'] for p in e['geometry'])/len(g)
        B.append((a, e['id'], t.get('name', ''), t.get('building'), t.get('height', ''), t.get('building:levels', ''), round(cx, 5), round(cy, 5)))
    elif t.get('railway') == 'rail':
        k = (t.get('service', 'main'), t.get('operator', '') or t.get('owner', ''), t.get('name', ''), t.get('tunnel', ''), t.get('bridge', ''))
        R.setdefault(k, [0, 0]); R[k][0] += 1; R[k][1] += length(g)
    elif 'landuse' in t: print('landuse', e['id'], t, len(g), 'area', round(area(g)))
    elif not t.get('highway'): print('other', e['id'], {k: v for k, v in t.items() if k in ('man_made', 'name', 'bridge', 'tower:type', 'height')}) if t.get('man_made') not in ('bridge',) or True else None
for b in sorted(B, reverse=True)[:40]: print('bldg', round(b[0]), *b[1:])
for k, v in sorted(R.items(), key=lambda kv: -kv[1][1]): print('rail', k, v[0], round(v[1]))
