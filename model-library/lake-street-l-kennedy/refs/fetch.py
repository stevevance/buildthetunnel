# Lake St 'L' over the Kennedy: Cook County's 2025 orthophoto, OpenStreetMap lines and ISGS 2022 LiDAR (surface DSM, bare earth DTM).
# Plan frame: x east, n north, metres from -87.6460, 41.8818. Run: python3 -I refs/fetch.py OUTDIR
import io, math, os, sys, urllib.parse, urllib.request
import numpy as np
from PIL import Image
C = (-87.6460, 41.8818); KX = 111320*math.cos(math.radians(C[1])); KY = 111070; FT = 0.3048006096; OUT = sys.argv[1]
ll = lambda x, n: (C[0]+x/KX, C[1]+n/KY)
def merc(x, n):
    lo, la = ll(x, n); R = 6378137
    return math.radians(lo)*R, math.log(math.tan(math.pi/4+math.radians(la)/2))*R
def ortho(name, x0, x1, n0, n1, s):
    a, b = merc(x0, n0), merc(x1, n1); w = round((x1-x0)*s); h = round(w*(b[1]-a[1])/(b[0]-a[0]))
    q = urllib.parse.urlencode(dict(bbox="%f,%f,%f,%f" % (*a, *b), bboxSR=3857, imageSR=3857, size="%d,%d" % (w, h), format="jpg", f="image"))
    open(OUT+"/"+name, "wb").write(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?"+q, timeout=90).read())
def raster(kind):   # 1 m cells, metres NAVD88; saved so a second run doesn't ask again
    f = OUT+"/%s.npy" % kind
    if os.path.exists(f): return np.load(f)
    W, E, SO, NO = -87.6492, -87.6438, 41.8755, 41.8890
    q = dict(bbox="%f,%f,%f,%f" % (W, SO, E, NO), bboxSR=4326, imageSR=4326, size="448,1499", format="tiff", pixelType="F32", interpolation="RSP_NearestNeighbor", adjustAspectRatio="false", f="image")
    im = np.array(Image.open(io.BytesIO(urllib.request.urlopen("https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/exportImage?" % kind+urllib.parse.urlencode(q), timeout=120).read())), dtype=float)*FT
    np.save(f, im); return im
def at(a, x, n):    # metres above 180.8 at a plan point
    lo, la = ll(x, n); return a[int((41.8890-la)/.0135*a.shape[0]), int((lo+87.6492)/.0054*a.shape[1])]-180.8
AXIS = [(-143, 429.8), (-121, 430.25), (-62.3, 431.5), (59.9, 433.3), (154, 434.6), (180, 434.95)]   # midway between the tracks, OSM
axis = lambda x: float(np.interp(x, *zip(*AXIS)))
if __name__ == "__main__":
    if not os.path.exists(OUT+"/o4.jpg"):
        for i in range(5): ortho("o%d.jpg" % i, -140+i*66, -140+(i+1)*66, 413, 451, 24)
    S, D = raster("DSM"), raster("DTM")
    print("Metres above 180.8 m NAVD88. track = median surface within 2.5 m of the axis; gN, gS = highest surface 6-8.5 m north and south of it")
    print("(the girders); street = surface 4-5.5 m from the axis, lowest; walkN, walkS = surface 9.5-10.5 m out, median")
    for x in range(-142, 178, 8):
        X = [x+k for k in range(-3, 4)]; g = lambda lo, hi: [at(S, a, axis(a)+o) for a in X for o in np.arange(lo, hi+.01, .5)]
        d = lambda lo, hi: [at(D, a, axis(a)+o) for a in X for o in np.arange(lo, hi+.01, .5)]
        t = g(-2.5, 2.5)
        print("x %5d  track p25 %.2f med %.2f p90 %.2f  gN %.2f gS %.2f  street %.2f/%.2f  walkN %.2f walkS %.2f  DTM %.2f" % (x, *np.percentile(t, [25, 50, 90]), np.percentile(g(6, 8.5), 90), np.percentile(g(-8.5, -6), 90), min(g(4, 5.5)), min(g(-5.5, -4)), np.median(g(9.5, 10.5)), np.median(g(-10.5, -9.5)), np.median(d(-6, 6))))
