import sys, json, math, statistics
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, '/Users/stevevance/.claude/skills/cook-county-lidar/scripts')
from lidar_profile import samples
D = '/Users/stevevance/Sites/BuildTheTunnel/brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/rock-island-connection/refs/data/'
tr = {t['id']: t['p'] for t in json.load(open(D + 'tracks.json'))}
K = 111320 * math.cos(math.radians(41.759)); M = 111070
WAYS = {'NSs': 57708102, 'NSn': 57716946, 'BRC': 996157141, 'RI': 56237807, 'RIw': 57781902, 'cor': 57707991}
HALF, STEP = 38, 1.0
jobs = []
for name, wid in WAYS.items():
  p = [(a, b) for a, b, _ in tr[wid]]
  xy = [((a + 87.64) * K, (41.759 - b) * M) for a, b in p]
  S = [0]
  for i in range(1, len(xy)): S.append(S[-1] + math.dist(xy[i], xy[i-1]))
  s = 10
  while s < S[-1] - 10:
    j = next(k for k in range(1, len(S)) if S[k] >= s); f = (s - S[j-1]) / (S[j] - S[j-1])
    c = (xy[j-1][0] + (xy[j][0] - xy[j-1][0]) * f, xy[j-1][1] + (xy[j][1] - xy[j-1][1]) * f)
    dx, dz = xy[j][0] - xy[j-1][0], xy[j][1] - xy[j-1][1]; L = math.hypot(dx, dz); n = (-dz / L, dx / L)   # left normal (x east, z south)
    offs = [-HALF + k * STEP for k in range(int(2 * HALF / STEP) + 1)]
    pts = [((c[0] + n[0] * o) / K - 87.64, 41.759 - (c[1] + n[1] * o) / M) for o in offs]
    jobs.append((name, round(s), pts, offs, n))
    s += 25
def run(j):
  return j, samples('DTM', j[2]), samples('DSM', j[2])
res = list(ThreadPoolExecutor(8).map(run, jobs))
def side(offs, dtm, sgn):
  idx = [k for k in range(len(offs)) if offs[k] * sgn >= 0]; idx.sort(key=lambda k: abs(offs[k]))
  top = statistics.median([dtm[k] for k in range(len(offs)) if abs(offs[k]) <= 3])
  outer = sorted(dtm[k] for k in idx if abs(offs[k]) >= HALF - 10)
  g = outer[len(outer) // 5]; h = top - g
  lo = None
  for a, k in enumerate(idx[:-1]):
    if dtm[k] < g + 0.2 * h and dtm[idx[a+1]] < g + 0.2 * h: lo = a; break
  if lo is None or h < 1.5: return h, None, None
  hi = max(a for a in range(lo) if dtm[idx[a]] >= g + 0.8 * h) if any(dtm[idx[a]] >= g + 0.8 * h for a in range(lo)) else 0
  mid = next((a for a in range(hi, lo + 1) if dtm[idx[a]] < g + 0.5 * h), lo)
  return h, abs(offs[idx[mid]]), abs(offs[idx[lo]]) - abs(offs[idx[hi]])
comp = lambda n: ('N' if n[1] < -0.7 else 'S' if n[1] > 0.7 else 'E' if n[0] > 0.7 else 'W' if n[0] < -0.7 else ('N' if n[1] < 0 else 'S') + ('E' if n[0] > 0 else 'W'))
for (name, s, pts, offs, n), dtm, dsm in res:
  out = []
  for sgn in (1, -1):
    h, e, w = side(offs, dtm, sgn)
    out.append('%s %4.1f e%s r%s' % (comp((n[0] * sgn, n[1] * sgn)), h, '--' if e is None else '%2.0f' % e, '---' if w is None else '%3.1f' % (w / max(0.6 * h, 0.1))))
  c = pts[len(pts) // 2]
  print('%s %4d %.5f | %s' % (name, s, c[1], ' | '.join(out)))
json.dump([[j[0], j[1], j[2], j[3], d1, d2] for (j, d1, d2) in [(r[0], r[1], r[2]) for r in res]], open('xsec.json', 'w'))
