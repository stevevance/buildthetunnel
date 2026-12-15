import json, sys
d = json.load(open(sys.argv[1]))
KEEP = ('name', 'building', 'height', 'building:levels', 'railway', 'ref', 'addr:housenumber', 'addr:street', 'layer', 'min_height', 'public_transport', 'building:part')
for e in d['elements']:
    t = e.get('tags', {})
    g = e.get('geometry') or []
    if not g and 'members' in e:
        g = [p for m in e['members'] for p in (m.get('geometry') or [])]
    if not g:
        continue
    lo = [p['lon'] for p in g]; la = [p['lat'] for p in g]
    print(e['type'][0], e['id'], {k: t[k] for k in t if k in KEEP}, len(g), '%.5f %.5f %.5f %.5f' % (min(lo), min(la), max(lo), max(la)))
