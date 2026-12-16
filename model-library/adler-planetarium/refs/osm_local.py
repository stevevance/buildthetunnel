"""OSM rings (refs/osm.json, from osm.ql) in local metres about ADLER_PLANETARIUM_CENTRE, rounded to 0.1 m, for the module."""
import json, math, os
D = os.path.dirname(os.path.abspath(__file__))
LON0, LAT0 = -87.60680, 41.86636
K = 111320 * math.cos(math.radians(LAT0))
els = json.load(open(os.path.join(D, "osm.json")))["elements"]
for e in els:
    if e["id"] not in (24825591, 766703208, 686342956, 91526195):
        continue
    pts = [((p["lon"] - LON0) * K, (LAT0 - p["lat"]) * 111070) for p in e["geometry"]][:-1]
    print(e["id"], e["tags"].get("name", e["tags"].get("building:part", "")), len(pts))
    print("  [" + ", ".join("[%.1f, %.1f]" % p for p in pts) + "]")
