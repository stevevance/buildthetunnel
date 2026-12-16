# Print OSM rings of 1000M, its building:part ways and the Graphic Arts Building in local metres about a centre.
import json, math, sys
lon0, lat0 = -87.62483, 41.86990
k = 111320 * math.cos(math.radians(lat0))
d = json.load(open(sys.argv[1]))
for e in d["elements"]:
    if e["id"] not in (1013794039, 150720482, 1433561727, 1433561728, 1433561729, 1433561730, 1302109987, 1269033035): continue
    pts = [((g["lon"] - lon0) * k, (lat0 - g["lat"]) * 111070) for g in e["geometry"]]
    xs = [p[0] for p in pts]; zs = [p[1] for p in pts]
    print(e["id"], e.get("tags", {}).get("building:levels"), e.get("tags", {}).get("building:min_level"), e.get("tags", {}).get("building"),
          "x %.1f..%.1f z %.1f..%.1f n=%d" % (min(xs), max(xs), min(zs), max(zs), len(pts)))
    print("   ", " ".join("(%.1f,%.1f)" % p for p in pts))
