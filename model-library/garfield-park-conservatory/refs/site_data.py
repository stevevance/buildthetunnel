"""Turns the OpenStreetMap shapes, the 2022 ground and the tree tops into the constants at the top of garfield-park-conservatory.js."""
import sys, json, math, urllib.request, urllib.parse, os
D = os.path.dirname(os.path.abspath(__file__)); sys.argv = ['x', D+'/../private']; sys.path.insert(0, D)
from lidar import *
LO, LA = -87.71791, 41.88684; KX, KZ = 111320*math.cos(math.radians(LA)), 111070; G = 183.87
# ---- ground, every 10 m, in decimetres above the street (G - .8 m), from the bare-earth LiDAR
# (west of -126 the raster ends: its edge value carries on)
gx, gz = list(range(-210, 121, 10)), list(range(-120, 161, 10))
def cell(x, z):
    x, z = max(x, -126), max(z, -111); i, j = int((z-Z0)/S), int((x-X0)/S)
    return g[max(0, i-12):i+13, max(0, j-12):j+13]
vals = [float(np.median(cell(x, z))) for z in gz for x in gx]
print('const GROUND = [' + ', '.join('"' + ' '.join(str(round((vals[j*len(gx)+i]-G+.8)*10)) for i in range(len(gx))) + '"' for j in range(len(gz))) + '];')
# ---- OSM shapes, [east, north]
e = {w['id']: w for w in json.load(open(D+'/osm.json'))['elements'] if w['type'] == 'way'}
def ring(i, tol=.25):
    p = [((q['lon']-LO)*KX, (q['lat']-LA)*KZ) for q in e[i]['geometry']]; o = [p[0]]
    def rdp(a):
        if len(a) < 3: return a
        (x0, y0), (x1, y1) = a[0], a[-1]; L = math.hypot(x1-x0, y1-y0)
        d = [abs((x1-x0)*(y0-y)-(x0-x)*(y1-y0))/L if L > .01 else math.hypot(x-x0, y-y0) for x, y in a]; k = max(range(len(a)), key=lambda i: d[i])
        return a[:1]+a[-1:] if d[k] < tol else rdp(a[:k+1])[:-1]+rdp(a[k:])
    p = rdp(p)
    return [[round(x, 1), round(y, 1)] for x, y in p]
print('const OSM = {')
for n, i in dict(lawn=116186491, pool=116186501, terrace=970724390, play=417397302, bedWest=1271762282, bedNW=1271762283, bedSW=1271762284, bedNE=1271762285, bedSE=1271762286, yardWall=1271762287).items():
    r = ring(i); r = r[:-1] if r[0] == r[-1] else r; print(f'  {n}: {json.dumps(r)},')
print('};\nconst PATHS = {')
for i in (116186489, 116204284, 116204295, 116204297, 116204300, 116204305, 116204311, 116204313, 116204316, 116210623, 116210629, 417397296, 417397308, 970724391, 970724392, 1241043668, 1241043670, 1271762290, 1271762291, 417400836, 116204292, 116204283, 116181440): print(f'  w{i}: {json.dumps(ring(i, .3))},')
print('};')
# ---- tree tops, from the 2018 and 2022 surfaces: the highest cell within 3.2 m, over 3 m up, clear of the buildings
h = s22-g; H = h.shape; out = []
B = [(-88, -50, 26, 21.5), (32.5, 23, 62.5, 102.8), (-37, 27, 36, 100.5), (60, 38, 79.5, 88), (24, -24, 40, 1), (-140, -120, 107, -26)]
# smooth the canopy over about 1.5 m, then take the peaks
c = np.where((h > 1) & (h < 24), h, 0); K1 = 3
sm = sum(np.roll(np.roll(c, a, 0), b, 1) for a in range(-K1, K1+1) for b in range(-K1, K1+1))/(2*K1+1)**2
SITE = [[104,-31],[101,-45],[100,-70],[97,-82],[94,-95],[91,-106],[86,-122],[83,-139],[-47,-143],[-66,-146],[-90,-132],[-108,-126],[-130,-124],[-130,-22],[-96,-24],[-86,-21],[-33,-19.5],[7,-19.5],[7,-26],[25,-26],[25,23],[44,23],[61,20],[78,12],[95,3],[108,-3],[107,-20]]
def inside(x, n):
    r = False; j = len(SITE)-1
    for i, (a, b) in enumerate(SITE):
        if (b > n) != (SITE[j][1] > n) and x < (SITE[j][0]-a)*(n-b)/(SITE[j][1]-b)+a: r = not r
        j = i
    return r
k = int(2.6/S); cand = []
for i in range(k, H[0]-k):
    for j in range(k, H[1]-k):
        v = sm[i, j]
        if v < 1.6 or v < sm[i-k:i+k+1, j-k:j+k+1].max(): continue
        x, z = X0+j*S, Z0+i*S
        if not inside(x, -z) or any(a <= x <= cc and b <= z <= d for a, b, cc, d in B): continue
        cand.append((float(np.percentile(c[i-k:i+k+1, j-k:j+k+1], 97)), x, z))
for t, x, z in sorted(cand, reverse=True):
    if t < 3 or any(math.hypot(x-a, z-b) < (4.6 if t > 8 else 3.6) for a, b, _ in out): continue
    out.append((round(x, 1), round(z, 1), round(t, 1)))
print('trees', len(out)); print('const TREES = ' + json.dumps([[x, round(-z, 1), t] for x, z, t in out]) + ';')
