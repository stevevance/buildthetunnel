# python3 -I model-library/uchicago-cancer-pavilion/refs/osm_local.py <osm.json> <lon0> <lat0> <way id> ...: way nodes in local metres
import json, sys, math
d = json.load(open(sys.argv[1]))
lon0, lat0 = float(sys.argv[2]), float(sys.argv[3])
k = 111320 * math.cos(math.radians(lat0))
ids = set(int(a) for a in sys.argv[4:])
for e in d['elements']:
    if e['id'] in ids:
        pts = [((g['lon'] - lon0) * k, (lat0 - g['lat']) * 111070) for g in e['geometry']]
        print(e['id'], e.get('tags', {}).get('name', e.get('tags', {}).get('building', '')))
        for i, (x, z) in enumerate(pts):
            nx, nz = pts[(i + 1) % len(pts)]
            print(f'  {x:8.2f} {z:8.2f}   edge {math.hypot(nx - x, nz - z):6.2f} m  bearing {math.degrees(math.atan2(nx - x, -(nz - z))) % 360:6.1f}')
