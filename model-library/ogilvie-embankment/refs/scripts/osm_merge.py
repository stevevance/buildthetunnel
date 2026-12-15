"""Merge the rail and street ways from the OSM extracts other models saved (Overpass was unreachable from the droplet),
print what covers the Ogilvie embankment, and save model-library/ogilvie-embankment/refs/data/osm-merged.json."""
import json, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "..", "brag-output", "2026-11-24-cab-ride-hyde-rogers", "..")
srcs = sys.argv[1:]
ways = {}
for s in srcs:
    for e in json.load(open(os.path.join(ROOT, s)))["elements"]:
        if e.get("type") == "way" and e.get("geometry"):
            ways[e["id"]] = e
allpts = [p for w in ways.values() for p in w["geometry"]]
print("bbox lon", min(p["lon"] for p in allpts), max(p["lon"] for p in allpts), "lat", min(p["lat"] for p in allpts), max(p["lat"] for p in allpts))
rails = [w for w in ways.values() if w["tags"].get("railway") in ("rail",)]
for w in sorted(rails, key=lambda w: w["geometry"][0]["lat"]):
    t, g = w["tags"], w["geometry"]
    if not any(-87.665 < p["lon"] < -87.636 and 41.884 < p["lat"] < 41.905 for p in g): continue
    print(w["id"], t.get("name", "")[:28], t.get("service", ""), t.get("usage", ""), "br" if t.get("bridge") else "", t.get("layer", ""), len(g),
          "%.6f,%.6f -> %.6f,%.6f" % (g[0]["lon"], g[0]["lat"], g[-1]["lon"], g[-1]["lat"]))
streets = sorted({w["tags"].get("name") for w in ways.values() if w["tags"].get("highway") and w["tags"].get("name")})
print("streets:", ", ".join(streets))
json.dump({"elements": list(ways.values())}, open(os.path.join(HERE, "..", "data", "osm-merged.json"), "w"))
