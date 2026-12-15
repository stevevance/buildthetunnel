# python3 -I model-library/uchicago-cancer-pavilion/refs/osm_summary.py <osm.json>: one line per way (id, key tags, bounds)
import json, sys
# reads stdin when the argument is "-" and saves it to the second argument
if sys.argv[1] == '-':
    raw = sys.stdin.read()
    open(sys.argv[2], 'w').write(raw)
    d = json.loads(raw)
else:
    d = json.load(open(sys.argv[1]))
KEYS = ('building', 'name', 'building:levels', 'height', 'highway', 'addr:housenumber', 'bridge', 'layer', 'construction')
for e in d['elements']:
    t = e.get('tags', {})
    b = e['bounds']
    print(e['id'], {k: v for k, v in t.items() if k in KEYS}, len(e['geometry']),
          round(b['minlon'], 5), round(b['minlat'], 5), round(b['maxlon'], 5), round(b['maxlat'], 5))
