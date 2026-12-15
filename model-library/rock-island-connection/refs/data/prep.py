import json, subprocess, csv, statistics, os
LIDAR = os.path.expanduser('~/.claude/skills/cook-county-lidar/scripts/lidar_profile.py')
G0 = 181.0
d = json.load(open('rail.json'))['elements']
W, E, S_, N = -87.6530, -87.6330, 41.7555, 41.7630
out = []
for w in d:
  t = w['tags']
  if t.get('railway') != 'rail': continue
  g = [(p['lon'], p['lat']) for p in w['geometry']]
  # clip by keeping vertices inside (plus one neighbor each side)
  inside = [W <= x <= E and S_ <= y <= N for x, y in g]
  if not any(inside): continue
  i0 = max(0, inside.index(True) - 1); i1 = min(len(g), len(inside) - inside[::-1].index(True) + 1)
  g = g[i0:i1]
  g = [p for k, p in enumerate(g) if k == 0 or p != g[k-1]]
  if len(g) < 2: continue
  line = ';'.join('%.6f,%.6f' % p for p in g)
  r = subprocess.run(['python3', LIDAR, '--line=' + line, '--step', '8', '--out', f'lidar/w{w["id"]}.csv'], capture_output=True, text=True)
  try: rows = list(csv.DictReader(open(f'lidar/w{w["id"]}.csv')))
  except Exception: print('fail', w['id']); continue
  z = []
  for x in rows:
    dtm, dsm = float(x['dtm_m']), float(x['dsm_m'])
    z.append(dsm if dsm - dtm > 2 and dsm < 192 else dtm)
  # rolling median to drop street dips / trains
  zz = [statistics.median(z[max(0, k-3):k+4]) for k in range(len(z))]
  pts = [(float(x['lon']), float(x['lat']), v) for x, v in zip(rows, zz)]
  pts = pts[::2] + ([pts[-1]] if (len(pts) - 1) % 2 else [])
  pts = [p for p in pts if W - 0.0005 <= p[0] <= E + 0.0005 and S_ - 0.0005 <= p[1] <= N + 0.0005]
  if len(pts) < 2: continue
  fam = t.get('operator', '') + ' ' + t.get('name', '') + ' ' + t.get('service', '')
  out.append({'id': w['id'], 'fam': fam.strip(), 'p': [[round(a, 6), round(b, 6), round(c - G0, 2)] for a, b, c in pts]})
  print(w['id'], fam.strip()[:40], len(pts), 'y %.1f..%.1f' % (min(p[2] for p in out[-1]['p']), max(p[2] for p in out[-1]['p'])))
json.dump(out, open('tracks.json', 'w'))
