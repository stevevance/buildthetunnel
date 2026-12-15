# Pull the Air Line, B&OCT and bridge ways out of the neighbours' saved Overpass JSON (Overpass itself was refused).
#   python3 -I model-library/st-charles-air-line/refs/osm-extract.py model-library/roosevelt-yards/refs/osm-raw.json model-library/rock-island-line/refs/osm-rail.json ...
import json, sys, re

pat = re.compile(r"St\.? ?Charles|Air Line|B&OCT|Baltimore|bascule|Chicago Terminal", re.I)
seen, out = set(), []
for f in sys.argv[1:]:
    d = json.load(open(f))
    for e in d.get("elements", []):
        if e.get("type") != "way" or e["id"] in seen or "geometry" not in e:
            continue
        t = e.get("tags", {})
        g = e["geometry"]
        lats = [p["lat"] for p in g]
        lons = [p["lon"] for p in g]
        # near 16th St: any node between 41.855 and 41.863, east of -87.640
        near = any(41.8545 < p["lat"] < 41.8635 and p["lon"] > -87.640 for p in g)
        tagtxt = " ".join(f"{k}={v}" for k, v in t.items())
        if not near or not (pat.search(tagtxt) or "railway" in t or t.get("bridge")):
            continue
        if "railway" not in t and not pat.search(tagtxt) and t.get("bridge") is None:
            continue
        seen.add(e["id"])
        out.append(e)
        keep = {k: v for k, v in t.items() if k in ("railway", "name", "operator", "bridge", "bridge:movable", "bridge:name",
                                                   "layer", "service", "usage", "embankment", "highway", "railway:track_ref", "disused", "abandoned")}
        print(e["id"], f"n={len(g)}", f"lon {min(lons):.5f}..{max(lons):.5f} lat {min(lats):.5f}..{max(lats):.5f}", keep)
json.dump({"elements": out}, open(sys.argv[0].replace("osm-extract.py", "osm-ways.json"), "w"))
