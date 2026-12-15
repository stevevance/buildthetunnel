# Renders module.tpl.js with the data in ../data into model-library/rock-island-connection/rock-island-connection.js.
#   python3 gen.py [removed] [counts]   (either argument: also fill REMOVED from data/removed.json / COUNTS from data/counts.txt)
# data/tracks.json comes from data/prep.py (OSM rail.json + 2022 Cook County LiDAR); data/streets.json from OSM.
import json, sys, os
H = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(H, '..', 'data') + '/'
ROOT = os.path.abspath(os.path.join(H, '..', '..', '..', '..', 'brag-output', '2026-11-24-cab-ride-hyde-rogers'))   # the film
s = open(os.path.join(H, 'module.tpl.js')).read()
tr = json.load(open(D + 'tracks.json'))
RI = {56237807, 57781902}
T = '[\n' + ',\n'.join('  [%d, "%s", %s]' % (t['id'], 'ri' if t['id'] in RI else 'x', ', '.join('%.6f, %.6f, %.2f' % tuple(p) for p in t['p'])) for t in tr) + '\n]'
st = json.load(open(D + 'streets.json'))
ST = '[\n' + ',\n'.join('  ' + json.dumps(x, separators=(', ', ', ')) for x in st) + '\n]'
rem = json.load(open(D + 'removed.json')) if len(sys.argv) > 1 else []
RM = '[\n' + ',\n'.join('  ' + json.dumps(x, separators=(', ', ', ')) for x in rem) + '\n]' if rem else '[]'
counts = open(D + 'counts.txt').read().strip() if len(sys.argv) > 2 else 'see the report'
s = s.replace('/*TRACKS*/', T).replace('/*STREETS*/', ST).replace('/*REMOVED*/', RM).replace('/*COUNTS*/', counts)
open(os.path.join(ROOT, 'model-library', 'rock-island-connection', 'rock-island-connection.js'), 'w').write(s)
