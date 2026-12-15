"""Measure Metra's Ogilvie embankment (UP Harvard and Geneva Subdivisions) from Lake St to Division/Elston.

  python3 -I measure.py            -> ../data/stations.json, ../data/geneva.json, prints a summary

Stations every 10 m along a centreline drawn through OSM's tracks (osm-merged.json). At each: the OSM tracks' offsets
across the line (the bundle's edges), and a LiDAR cross-section +-44 m every 2 m (ISGS 2022 DTM and DSM); along the
centre every 2 m: DTM, DSM and Cook County's 2017 DEM, to find the streets passing under.
"""
import json, math, os, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "data")
FT = 0.3048006096
SVC = {"DTM": "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer/getSamples",
       "DSM": "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer/getSamples",
       "DEM17": "https://gis.cookcountyil.gov/imagery/rest/services/CookDEM2017/ImageServer/getSamples"}
LON0, LAT0 = -87.6450, 41.8920
KX, KZ = 111320 * math.cos(LAT0 * math.pi / 180), 111070
xy = lambda lon, lat: ((lon - LON0) * KX, (LAT0 - lat) * KZ)          # x east, z south
ll = lambda x, z: (LON0 + x / KX, LAT0 - z / KZ)


def batch(kind, chunk):
    q = urllib.parse.urlencode({"geometry": json.dumps({"points": [list(p) for p in chunk], "spatialReference": {"wkid": 4326}}),
                                "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"})
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(SVC[kind], data=q.encode()), timeout=30))
            break
        except Exception as e:
            err = e
    else:
        print(kind, "failed", err, file=sys.stderr); return [None] * len(chunk)
    if "error" in r: print(kind, r["error"], file=sys.stderr); return [None] * len(chunk)
    vals = {s["locationId"]: s.get("value") for s in r.get("samples", [])}
    out = []
    for k in range(len(chunk)):
        try: out.append(round(float(vals.get(k)) * FT, 2))
        except (TypeError, ValueError): out.append(None)
    return out


def sample(kind, pts):
    chunks = [pts[i:i + 80] for i in range(0, len(pts), 80)]
    with ThreadPoolExecutor(8) as ex: res = list(ex.map(lambda c: batch(kind, c), chunks))
    return [v for r in res for v in r]


osm = json.load(open(os.path.join(DATA, "osm-merged.json")))["elements"]
ways = [w for w in osm if w["tags"].get("railway") in ("rail", "disused", "abandoned")]
tracks = [w for w in ways if w["tags"].get("railway") == "rail" and ("Harvard" in w["tags"].get("name", "") or "Geneva" in w["tags"].get("name", "")
          or (w["tags"].get("service") == "crossover" and w["geometry"][0]["lat"] < 41.8985 and w["geometry"][0]["lon"] > -87.6530))]
segs = [(xy(a["lon"], a["lat"]), xy(b["lon"], b["lat"]), w["tags"].get("name", "x")) for w in tracks for a, b in zip(w["geometry"], w["geometry"][1:])]

# the centreline: south of Kinzie the middle of the ten tracks out of Ogilvie, then the Harvard Subdivision's middle
CL = [(-87.64088, 41.88560), (-87.64090, 41.88800), (-87.64105, 41.88860), (-87.64150, 41.88930), (-87.64215, 41.88975),
      (-87.64300, 41.89010), (-87.64400, 41.89035), (-87.64475, 41.89070), (-87.64540, 41.89120), (-87.64610, 41.89185),
      (-87.65140, 41.89710), (-87.65230, 41.89780), (-87.65300, 41.89820), (-87.66035, 41.90340)]
GEN = [(-87.64190, 41.88935), (-87.64290, 41.88975), (-87.64420, 41.88990), (-87.64600, 41.88990), (-87.64800, 41.88988)]


def stations(line, step):
    P = [xy(*p) for p in line]; out = []; d0 = 0
    for (ax, az), (bx, bz) in zip(P, P[1:]):
        L = math.hypot(bx - ax, bz - az); tx, tz = (bx - ax) / L, (bz - az) / L
        s = (step - d0 % step) % step
        while s <= L:
            out.append((d0 + s, ax + tx * s, az + tz * s, tx, tz)); s += step
        d0 += L
    return out


def bundle(x, z, tx, tz, half=30):
    """offsets (to the right, x = -tz... right of travel north is east) of OSM track segments crossing the normal at (x, z)"""
    nx, nz = -tz, tx          # right-hand normal (x east, z south, y up: right of a northbound line is east)
    offs = []
    for (ax, az), (bx, bz), name in segs:
        # solve a + u (b - a) = p + v n
        dx, dz = bx - ax, bz - az; den = dx * nz - dz * nx
        if abs(den) < 1e-9: continue
        px, pz = x - ax, z - az
        u = (px * nz - pz * nx) / den; v = (px * dz - pz * dx) / den
        if 0 <= u <= 1 and abs(v) <= half: offs.append((round(v, 2), name[:6]))
    return sorted(offs)


def section(line, step, half, xs):
    st = stations(line, step)
    pts = []
    for d, x, z, tx, tz in st:
        for o in xs: pts.append(ll(x - tz * o, z + tx * o))
    dtm, dsm = sample("DTM", pts), sample("DSM", pts)
    n = len(xs); out = []
    for i, (d, x, z, tx, tz) in enumerate(st):
        lon, lat = ll(x, z)
        out.append({"d": round(d, 1), "lon": round(lon, 7), "lat": round(lat, 7), "tan": [round(tx, 4), round(tz, 4)],
                    "tracks": bundle(x, z, tx, tz), "dtm": dtm[i * n:(i + 1) * n], "dsm": dsm[i * n:(i + 1) * n]})
    return out


XS = [o * 2 - 44 for o in range(45)]
st = section(CL, 10, 44, XS)
gen = section(GEN, 10, 44, XS)
# along the centre every 2 m
al = stations(CL, 2); pts = [ll(x, z) for _, x, z, _, _ in al]
prof = {"d": [round(a[0], 1) for a in al], "DTM": sample("DTM", pts), "DSM": sample("DSM", pts)}   # (CookDEM2017 timed out on 2026-12-08: left out)
alg = stations(GEN, 2); pg = [ll(x, z) for _, x, z, _, _ in alg]
profg = {"d": [round(a[0], 1) for a in alg], "DTM": sample("DTM", pg), "DSM": sample("DSM", pg)}
# streets crossing the lines
def crossings(line):
    P = [xy(*p) for p in line]; out = []
    for w in osm:
        nm = w["tags"].get("name")
        if not w["tags"].get("highway") or not nm or w["tags"].get("highway") in ("footway", "cycleway", "service"): continue
        g = [xy(p["lon"], p["lat"]) for p in w["geometry"]]
        d0 = 0
        for (ax, az), (bx, bz) in zip(P, P[1:]):
            L = math.hypot(bx - ax, bz - az)
            for (cx, cz), (ex, ez) in zip(g, g[1:]):
                dx, dz, fx, fz = bx - ax, bz - az, ex - cx, ez - cz; den = dx * fz - dz * fx
                if abs(den) < 1e-9: continue
                u = ((cx - ax) * fz - (cz - az) * fx) / den; v = ((cx - ax) * dz - (cz - az) * dx) / den
                if 0 <= u <= 1 and 0 <= v <= 1:
                    ang = math.degrees(math.acos(abs(dx * fx + dz * fz) / L / math.hypot(fx, fz)))
                    out.append({"name": nm, "d": round(d0 + u * L, 1), "angle": round(ang, 1), "hw": w["tags"]["highway"]})
            d0 += L
    seen = {}
    for c in sorted(out, key=lambda c: c["d"]):
        k = (c["name"], round(c["d"] / 15))
        if k not in seen: seen[k] = c
    return sorted(seen.values(), key=lambda c: c["d"])
low = [w for w in ways if w["tags"].get("railway") in ("disused", "abandoned")]
lowpts = [(p["lon"], p["lat"]) for w in low for p in w["geometry"] if 41.8885 < p["lat"] < 41.8915 and p["lon"] > -87.6460]
json.dump({"origin": [LON0, LAT0], "xs": XS, "stations": st, "profile": prof, "streets": crossings(CL)}, open(os.path.join(DATA, "stations.json"), "w"))
json.dump({"xs": XS, "stations": gen, "profile": profg, "streets": crossings(GEN), "lowline": lowpts}, open(os.path.join(DATA, "geneva.json"), "w"))
print("stations", len(st), "geneva", len(gen), "profile pts", len(pts))
print("streets (Harvard):", [(c["name"].replace("West ", "").replace("North ", ""), c["d"], c["angle"]) for c in crossings(CL)])
print("streets (Geneva):", [(c["name"], c["d"]) for c in crossings(GEN)])
print("low line pts:", lowpts[:12])
