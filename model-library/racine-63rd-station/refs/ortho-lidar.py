# Racine/63rd: Cook County 2025 orthophoto plots with the OSM outlines, and heights from the 2022 LiDAR (ISGS DSM and DTM).
# Local metres from C: x east, y north. Run: python3 -I refs/ortho-lidar.py from the model's folder.
import json, math, os, statistics as st, subprocess, urllib.parse, urllib.request
C = (-87.65468, 41.77910); KX = 111320*math.cos(math.radians(C[1])); KY = 111070; FT = 0.3048006096
H = os.path.dirname(os.path.abspath(__file__))
def ll(x, y): return [C[0]+x/KX, C[1]+y/KY]
def xy(p): return ((p[0]-C[0])*KX, (p[1]-C[1])*KY)
def ortho(out, x0, x1, y0, y1, px):
    a, b = ll(x0, y0), ll(x1, y1); w = px; h = round(px*(y1-y0)/(x1-x0))
    q = urllib.parse.urlencode(dict(bbox="%f,%f,%f,%f" % (*a, *b), bboxSR=4326, imageSR=4326, size="%d,%d" % (w, h), format="jpg", f="image"))
    d = urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?"+q, timeout=60).read()
    open(out, "wb").write(d); return w, h
def overlay(src, out, x0, x1, y0, y1, w, h):
    osm = json.load(open(H+"/osm.json"))["elements"]; S = w/(x1-x0); cmd = ["magick", src, "-fill", "none", "-strokewidth", "2"]
    for e in osm:
        t = e.get("tags") or {}
        if e["type"] != "way": continue
        col = "cyan" if "building" in t else "yellow" if "railway" in t else "lime" if t.get("highway") in ("steps",) else "magenta" if t.get("highway") in ("tertiary", "secondary", "primary", "residential") else None
        if not col: continue
        pts = " ".join("%.1f,%.1f" % ((xy((g["lon"], g["lat"]))[0]-x0)*S, (y1-xy((g["lon"], g["lat"]))[1])*S) for g in e["geometry"])
        cmd += ["-stroke", col, "-draw", "polyline "+pts]
    # 10 m grid ticks along the bottom and left
    cmd += ["-stroke", "red"]
    for k in range(math.ceil(x0/10)*10, int(x1)+1, 10): cmd += ["-draw", "line %.1f,%d %.1f,%d" % ((k-x0)*S, h, (k-x0)*S, h-(30 if k % 50 == 0 else 14))]
    for k in range(math.ceil(y0/10)*10, int(y1)+1, 10): cmd += ["-draw", "line 0,%.1f %d,%.1f" % ((y1-k)*S, 30 if k == 0 else 14, (y1-k)*S)]
    subprocess.run(cmd+[out], check=True)
def sample(kind, pts):
    out = []
    for i in range(0, len(pts), 200):
        ch = [ll(*p) for p in pts[i:i+200]]
        body = urllib.parse.urlencode({"geometry": json.dumps({"points": ch, "spatialReference": {"wkid": 4326}}), "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
        d = json.load(urllib.request.urlopen("https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples" % kind, body, timeout=60)); v = {}
        for s in d["samples"]:
            try: v[s["locationId"]] = float(s["value"])*FT
            except ValueError: pass
        out += [v.get(k, float("nan")) for k in range(len(ch))]
    return out
if __name__ == "__main__":
    w, h = ortho(H+"/ortho-2025.jpg", -65, 45, -32, 34, 1800)
    overlay(H+"/ortho-2025.jpg", H+"/ortho-2025-osm.jpg", -65, 45, -32, 34, w, h)
    w, h = ortho(H+"/ortho-2025-wide.jpg", -190, 110, -40, 50, 1900)
    overlay(H+"/ortho-2025-wide.jpg", H+"/ortho-2025-wide-osm.jpg", -190, 110, -40, 50, w, h)
    g = [(-60, 25), (-40, 25), (15, -25), (15, 0), (15, 25), (15, 45), (30, 0)]
    print("ground DTM:", ["%s %.2f" % (p, v) for p, v in zip(g, sample("DTM", g))])
    g0 = 180.0
    ys = [y*0.75 for y in range(-32, 28)]; xs = [-150, -120, -90, -70, -55, -45, -35, -25, -18, -12, -6, 0, 3, 7, 15, 22, 30, 60]
    v = sample("DSM", [(x, y) for x in xs for y in ys])
    print("DSM NAVD88 m, rows y north, columns x east"); print("   y  "+"".join("%7d" % x for x in xs))
    for j in reversed(range(len(ys))): print("%6.2f" % ys[j]+"".join("%7.1f" % v[i*len(ys)+j] for i in range(len(xs))))
