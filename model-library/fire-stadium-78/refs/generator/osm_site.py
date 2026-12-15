# Print the OSM stadium construction polygon and any buildings / roads near it, in local metres round the centre.
import json, math, sys
LON0, LAT0 = -87.6321, 41.8650
K = 111320 * math.cos(math.radians(LAT0))
def xy(p): return (round((p['lon'] - LON0) * K, 1), round((LAT0 - p['lat']) * 111070, 1))
d = json.load(open(sys.argv[1]))
els = {e['id']: e for e in d['elements']}
st = els[1392247399]
print('stadium tags', st['tags'])
pts = [xy(p) for p in st['geometry']]
print('stadium ring', pts)
xs = [p[0] for p in pts]; zs = [p[1] for p in pts]
x0, x1, z0, z1 = min(xs) - 60, max(xs) + 60, min(zs) - 60, max(zs) + 60
print('bbox local', min(xs), max(xs), min(zs), max(zs))
for e in d['elements']:
    if e['id'] == 1392247399 or 'geometry' not in e: continue
    g = [xy(p) for p in e['geometry']]
    if any(x0 < x < x1 and z0 < z < z1 for x, z in g):
        t = e['tags']
        print(e['id'], t.get('building', ''), t.get('highway', ''), t.get('landuse', ''), t.get('name', ''), t.get('height', ''), t.get('building:levels', ''), g if len(g) < 25 else g[:3] + ['...'])
