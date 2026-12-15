# python3 -I model-library/auburn-park/refs/gen-data.py: turns the LiDAR profile along the Rock Island (lidar-ri-centre.csv) and
# the OSM ways (osm.json) into the constants pasted into model-library/auburn-park/auburn-park.js: the track frame (bearing, centre),
# the bed profile every 10 m, the Belt Railway / Norfolk Southern tracks under the bridge, and the street lines.
import csv, json, math, os, statistics
D = os.path.dirname(os.path.abspath(__file__))
rows = [tuple(map(float, r)) for r in list(csv.reader(open(os.path.join(D, "lidar-ri-centre.csv"))))[1:]]
C_ALONG = 553.0                      # platform centre along the profile line (ASSUMED platform 480-626 m)
LON0, LAT0 = -87.63929, 41.75080      # model centre (on the track centreline at C_ALONG)
K = 111320 * math.cos(math.radians(LAT0))
loc = lambda lon, lat: ((lon - LON0) * K, (LAT0 - lat) * 111070)
# bearing: least squares of x on north over the straight 300-800 m stretch
pts = [loc(r[1], r[2]) for r in rows if 300 <= r[0] <= 800]
n = [-p[1] for p in pts]; x = [p[0] for p in pts]
mn, mx = statistics.mean(n), statistics.mean(x)
b = sum((a - mn) * (c - mx) for a, c in zip(n, x)) / sum((a - mn) ** 2 for a in n)
B = math.atan(b)
sB, cB = math.sin(B), math.cos(B)
st = lambda X, Z: (X * sB - Z * cB, X * cB + Z * sB)   # (s along, north +; t across, east +)
resid = max(abs(st(*p)[1]) for p in pts)
# bed: top of the deck or fill (DSM), median over +-8 m, trains (>0.6 m above the median of DTM where solid) removed
GROUND = 180.4
bed = []
for s in range(-330, 331, 10):
    a = s + C_ALONG
    w = [r for r in rows if abs(r[0] - a) <= 8]
    v = sorted(min(r[4], r[3] + 0.6) if r[3] > 186 else r[4] for r in w)
    bed.append(round(statistics.median(v) - GROUND, 2))
osm = json.load(open(os.path.join(D, "osm.json")))
ways = {e["id"]: e for e in osm["elements"] if e["type"] == "way"}
def line(i, lat0=41.7494, lat1=41.7530):
    return [[round(c, 2) for c in loc(g["lon"], g["lat"])] for g in ways[i]["geometry"] if lat0 <= g["lat"] <= lat1]
brc = {i: line(i) for i in (57680198, 340721459, 885986053, 996157141, 996157143, 57708109)}
ri = {i: [[round(c, 2) for c in st(*loc(g["lon"], g["lat"]))] for g in ways[i]["geometry"]] for i in (57782139, 57782143)}
z79 = round(loc(-87.6393, 41.75070)[1], 2)
xLowe = round(loc(-87.6404, 41.7505)[0], 2)
print(json.dumps({"bearingDeg": round(math.degrees(B), 3), "fitResidual": round(resid, 2), "bed": bed,
  "z79": z79, "xLowe": xLowe, "brc": brc, "riBridgeWays_st": ri}, separators=(",", ":")))
