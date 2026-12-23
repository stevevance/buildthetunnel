"""Fetches the 2022 LiDAR surface and ground, the 2017/18 surface and Cook County's 2025 aerial for the site, on one local-metre grid.
Local axes: x east, z south, metres, from (-87.71791, 41.88684)."""
import urllib.request, urllib.parse, math, json, sys
LO, LA = -87.71791, 41.88684
KX, KZ = 111320*math.cos(math.radians(LA)), 111070
X0, X1, Z0, Z1 = -130, 135, -115, 185
b = (LO+X0/KX, LA-Z1/KZ, LO+X1/KX, LA-Z0/KZ)
def get(url, out, w, h, fmt, **k):
    p = dict(bbox=','.join(map(str,b)), bboxSR=4326, imageSR=4326, size=f'{w},{h}', format=fmt, f='image', **k)
    r = urllib.request.Request(url+'/exportImage?'+urllib.parse.urlencode(p), headers={'User-Agent':'Mozilla/5.0'})
    d = urllib.request.urlopen(r, timeout=120).read(); open(out,'wb').write(d); print(out, len(d), d[:60])
I = 'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/'
out = sys.argv[1]
# the service keeps pixels square in degrees, so the size has to match the box's shape in degrees or it silently widens the box
R = (b[3]-b[1])/(b[2]-b[0])
W = 1060; H = round(W*R)
for n in ('IL_Cook_DTM_2022','IL_Cook_DSM_2022','IL_Cook_DSM_2018'):
    try: get(I+n+'/ImageServer', f'{out}/{n}.tif', W, H, 'tiff', pixelType='F32', interpolation='RSP_BilinearInterpolation')
    except Exception as e: print(n, e)
for n in ('CookOrtho2025',):
    try: get('https://gis.cookcountyil.gov/imagery/rest/services/'+n+'/ImageServer', f'{out}/ortho.jpg', 3180, round(3180*R), 'jpg')
    except Exception as e: print(n, e)
