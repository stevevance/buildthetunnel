# Lurie Children's Hospital: Cook County 2025 orthophoto with OSM outlines, and heights from the 2022 LiDAR (ISGS DSM and DTM).
# Local metres from C: x east, y north. Run: python3 -I ortho-lidar.py
import json, math, os, subprocess, urllib.parse, urllib.request
C = (-87.62203, 41.89626); KX = 111320*math.cos(math.radians(C[1])); KY = 111070; FT = 0.3048006096
H = os.path.dirname(os.path.abspath(__file__))
def ll(x, y): return [C[0]+x/KX, C[1]+y/KY]
def xy(g): return ((g["lon"]-C[0])*KX, (g["lat"]-C[1])*KY)
def export(url, out, x0, x1, y0, y1, w, extra):
    # The server keeps square pixels in degrees, so ask for a height in degrees' proportion; otherwise it silently widens the box
    a, b = ll(x0, y0), ll(x1, y1); h = round(w*(b[1]-a[1])/(b[0]-a[0]))
    q = urllib.parse.urlencode(dict(bbox="%.7f,%.7f,%.7f,%.7f" % (*a, *b), bboxSR=4326, imageSR=4326, size="%d,%d" % (w, h), f="image", **extra))
    for k in range(3):
        try: open(out, "wb").write(urllib.request.urlopen(url+"/exportImage?"+q, timeout=70).read()); return w, h
        except OSError as e: print("retry", e)
def ortho(out, x0, x1, y0, y1, w):
    export("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer", out, x0, x1, y0, y1, w, dict(format="jpg"))
    h = round(w*(y1-y0)/(x1-x0)); subprocess.run(["magick", out, "-resize", "%dx%d!" % (w, h), "-quality", "88", out], check=True); return w, h
def overlay(src, out, x0, x1, y0, y1, w, h):
    S = w/(x1-x0); cmd = ["magick", src, "-fill", "none", "-strokewidth", "2"]
    for e in json.load(open(H+"/osm.json"))["elements"]:
        t = e.get("tags", {})
        if e["type"] != "way": continue
        col = "cyan" if "building" in t else "magenta" if t.get("highway") in ("secondary", "tertiary") else "lime" if t.get("bridge") else None
        if col: cmd += ["-stroke", col, "-draw", "polyline "+" ".join("%.1f,%.1f" % ((xy(g)[0]-x0)*S, (y1-xy(g)[1])*S) for g in e["geometry"])]
    cmd += ["-stroke", "red"]
    for k in range(math.ceil(x0/10)*10, int(x1)+1, 10): cmd += ["-draw", "line %.1f,%d %.1f,%d" % ((k-x0)*S, h, (k-x0)*S, h-(30 if k % 50 == 0 else 14))]
    for k in range(math.ceil(y0/10)*10, int(y1)+1, 10): cmd += ["-draw", "line 0,%.1f %d,%.1f" % ((y1-k)*S, 30 if k % 50 == 0 else 14, (y1-k)*S)]
    subprocess.run(cmd+[out], check=True)
def lidar(kind, out, x0, x1, y0, y1, w):
    export("https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer" % kind, out, x0, x1, y0, y1, w, dict(format="tiff", pixelType="F32", interpolation="RSP_NearestNeighbor"))
    from PIL import Image
    im = Image.open(out); return im.size, im.load()
if __name__ == "__main__":
    import sys
    b = (-65, 75, -75, 75); w, h = ortho(H+"/ortho-2025.jpg", *b, 1500); overlay(H+"/ortho-2025.jpg", H+"/ortho-2025-osm.jpg", *b, w, h)
    b = (-60, 60, -60, 60); T = os.path.join(sys.argv[1] if len(sys.argv) > 1 else H, "%s.tif")
    out = {}
    for kind in ("DTM", "DSM"):
        (W, HH), px = lidar(kind, T % kind, *b, 480)
        at = lambda x, y: px[min(W-1, int((x-b[0])/(b[1]-b[0])*W)), min(HH-1, int((b[3]-y)/(b[3]-b[2])*HH))]*FT
        xs = list(range(-57, 59, 3)); ys = list(range(57, -59, -3)); out[kind] = [[round(at(x, y), 1) for x in xs] for y in ys]
        if kind == "DTM": print("ground", [(p, round(at(*p), 2)) for p in [(-40, 55), (0, 55), (40, 55), (0, 47), (-40, -55), (0, -55), (0, -46)]])
    json.dump({"xs": xs, "ys": ys, **out}, open(H+"/lidar-grid.json", "w"))
    print("     "+"".join("%4d" % x for x in xs))
    for y, r in zip(ys, out["DSM"]): print("%4d " % y+"".join("%4.0f" % v for v in r))
