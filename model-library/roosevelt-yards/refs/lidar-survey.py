# Fetches the 2022 Cook County LiDAR (ISGS DTM and DSM image services) as 1 m rasters over the yards, measures the
# buildings' heights and the ground, and plots the NAIP aerial with OpenStreetMap's tracks and buildings beside the
# height-above-ground raster. Usage: python3 lidar-survey.py <cache-dir>
import json, math, sys, os, io, urllib.request
import numpy as np
from PIL import Image
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.path import Path
CACHE = sys.argv[1]
W, S, E, N = -87.6405, 41.8595, -87.6340, 41.8722
w, h = 540, 1411
FT = 0.3048006096
def raster(kind):
    f = os.path.join(CACHE, f'{kind}.tif')
    if not os.path.exists(f):
        u = (f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{kind}_2022/ImageServer/exportImage?'
             f'bbox={W},{S},{E},{N}&bboxSR=4326&imageSR=4326&size={w},{h}&format=tiff&pixelType=F32&interpolation=RSP_BilinearInterpolation&f=image')
        open(f, 'wb').write(urllib.request.urlopen(u, timeout=120).read())
    a = np.array(Image.open(f)).astype('float32') * FT
    return a
dtm, dsm = raster('DTM'), raster('DSM')
print('raster', dtm.shape, 'dtm range', np.nanpercentile(dtm, [1, 50, 99]).round(1))
nd = dsm - dtm
np.savez_compressed(os.path.join(CACHE, 'lidar.npz'), dtm=dtm, dsm=dsm)
def px(lon, lat): return ((lon - W) / (E - W) * w - 0.5, (N - lat) / (N - S) * h - 0.5)
d = json.load(open('osm-raw.json'))
cols, rows = np.meshgrid(np.arange(w), np.arange(h))
PT = np.column_stack([cols.ravel(), rows.ravel()])
print('--- buildings >= 120 m2 east of -87.6393 (id, name, area, lon, lat, ground, roof median, p90 height)')
for e in d['elements']:
    t = e.get('tags', {})
    if 'building' not in t: continue
    g = np.array([px(p['lon'], p['lat']) for p in e['geometry']])
    lon = np.mean([p['lon'] for p in e['geometry']]); lat = np.mean([p['lat'] for p in e['geometry']])
    if lon < -87.6393 or lon > -87.6352 or lat < S or lat > N: continue
    x0, y0, x1, y1 = int(g[:, 0].min()) - 4, int(g[:, 1].min()) - 4, int(g[:, 0].max()) + 5, int(g[:, 1].max()) + 5
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, w), min(y1, h)
    sub = PT.reshape(h, w, 2)[y0:y1, x0:x1].reshape(-1, 2)
    inside = Path(g).contains_points(sub).reshape(y1 - y0, x1 - x0)
    if inside.sum() < 120: continue
    hh = nd[y0:y1, x0:x1][inside]; gr = np.median(dtm[y0:y1, x0:x1][~inside]) if (~inside).any() else float('nan')
    print(e['id'], (t.get('name') or t.get('building'))[:34], int(inside.sum() * (539 / w) * (1410.6 / h)), round(lon, 5), round(lat, 5), 'ground %.1f roofmed %.1f p90 %.1f' % (gr, np.median(hh), np.percentile(hh, 90)))
print('--- ground (DTM, m NAVD88) on the rail ways, by latitude band')
bands = {}
for e in d['elements']:
    t = e.get('tags', {})
    if t.get('railway') != 'rail' or t.get('bridge'): continue
    for p in e['geometry']:
        c, r = px(p['lon'], p['lat'])
        if 0 <= c < w - 1 and 0 <= r < h - 1:
            bands.setdefault(round((p['lat'] - 41.86) / 0.001), []).append((dtm[int(r + .5), int(c + .5)], nd[int(r + .5), int(c + .5)]))
for b in sorted(bands): v = np.array(bands[b]); print('lat %.4f' % (41.86 + b * 0.001), 'n', len(v), 'dtm p10/50/90', np.percentile(v[:, 0], [10, 50, 90]).round(1), 'dsm-dtm p50/90', np.percentile(v[:, 1], [50, 90]).round(1))
print('--- street grade (DTM) along Canal St (-87.6392) and along Roosevelt (lat 41.8673..41.8676)')
for lat in [41.861, 41.863, 41.865, 41.867, 41.869, 41.871]:
    c, r = px(-87.63925, lat); print('canal', lat, round(float(dtm[int(r), int(c)]), 1), 'dsm', round(float(dsm[int(r), int(c)]), 1))
for e in d['elements']:
    t = e.get('tags', {})
    if t.get('highway') == 'secondary' and t.get('bridge'):
        g = e['geometry']; print('bridge way', e['id'], t.get('name'), [(round(p['lon'], 5), round(p['lat'], 5)) for p in (g[0], g[-1])], 'dsm', [round(float(dsm[int(px(p['lon'], p['lat'])[1]), int(px(p['lon'], p['lat'])[0])]), 1) for p in (g[0], g[-1]) if W < p['lon'] < E])
# ---- the plots: two halves, the aerial with OSM on the left, height above ground on the right ----
for name, (s, n) in {'north': (41.8655, 41.8722), 'south': (41.8595, 41.8662)}.items():
    fig, ax = plt.subplots(1, 2, figsize=(14, 9.6), dpi=100)
    ax[0].imshow(Image.open(f'naip-{name}.jpg'), extent=(W, E, s, n), aspect='auto')
    r0, r1 = int(px(W, n)[1] + .5), int(px(W, s)[1] + .5)
    ax[1].imshow(np.clip(nd[max(r0, 0):r1], 0, 14), extent=(W, E, s, n), aspect='auto', cmap='turbo')
    for e in d['elements']:
        t = e.get('tags', {}); xs = [p['lon'] for p in e['geometry']]; ys = [p['lat'] for p in e['geometry']]
        if t.get('railway') == 'rail':
            c = '#ff8a00' if 'BNSF' in t.get('operator', '') else ('#ff00ff' if 'Canadian' in t.get('operator', '') else ('#00e5ff' if t.get('service') else '#ffff00'))
            ax[0].plot(xs, ys, color=c, lw=0.7, ls=':' if t.get('tunnel') else '-')
        elif 'building' in t:
            for a in ax: a.plot(xs, ys, color='white', lw=0.8)
            if len(xs) > 3 and (max(xs) - min(xs)) > 0.0003 and min(ys) > s and max(ys) < n: ax[0].text(np.mean(xs), np.mean(ys), str(e['id'])[-4:], color='white', fontsize=7, ha='center')
        elif 'landuse' in t:
            ax[0].plot(xs, ys, color='#66ff66', lw=1.2, ls='--')
        elif t.get('highway') == 'service': ax[1].plot(xs, ys, color='#ffffff', lw=0.4)
    for a in ax:
        a.set_xlim(W, E); a.set_ylim(s, n); a.set_xticks(np.arange(-87.640, -87.6339, 0.001)); a.set_yticks(np.arange(math.ceil(s * 1000) / 1000, n, 0.001))
        a.tick_params(labelsize=7); a.grid(color='w', lw=0.2, alpha=0.5); a.ticklabel_format(useOffset=False)
    fig.tight_layout(); fig.savefig(f'survey-{name}.jpg', quality=82); plt.close(fig)
print('plots written')
