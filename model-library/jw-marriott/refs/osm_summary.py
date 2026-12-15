"""Summarise the Overpass JSON: buildings near 208 S LaSalle, street centrelines, trees, in local metres."""
import json, math, sys

LON0, LAT0 = -87.6325, 41.8790
K = 111320 * math.cos(math.radians(LAT0))


def xz(lon, lat):
    return (round((lon - LON0) * K, 2), round((LAT0 - lat) * 111070, 2))


d = json.load(open(sys.argv[1]))
for e in d["elements"]:
    t = e.get("tags", {})
    if e["type"] == "node":
        print("tree", e["id"], xz(e["lon"], e["lat"]))
        continue
    g = [xz(p["lon"], p["lat"]) for p in e["geometry"]]
    if "building" in t:
        xs = [p[0] for p in g]; zs = [p[1] for p in g]
        if max(xs) < -90 or min(xs) > 90 or max(zs) < -80 or min(zs) > 80:
            continue
        keys = {k: v for k, v in t.items() if k in ("name", "building", "height", "building:levels", "addr:housenumber",
                                                     "addr:street", "wikidata", "start_date", "tourism")}
        print("BLDG", e["id"], keys, len(g), "pts")
        print("   ", g)
    elif t.get("highway") in ("primary", "secondary", "tertiary", "unclassified", "residential"):
        print("road", e["id"], t.get("name"), t.get("lanes"), g[0], g[-1])
