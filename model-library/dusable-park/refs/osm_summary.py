"""Summarise the Overpass JSON for the DuSable Park site: print relevant ways in local metres about the centre."""
import json, math, sys
LON0, LAT0 = -87.6131, 41.8897
KX = 111320 * math.cos(math.radians(LAT0)); KZ = 111070
d = json.load(open(sys.argv[1]))
json.dump(d, open(sys.argv[2], "w"))
for e in d["elements"]:
    t = e.get("tags", {}); g = e.get("geometry") or []
    keep = {k: v for k, v in t.items() if k in ("landuse", "leisure", "natural", "building", "highway", "name", "man_made", "bridge", "layer", "footway", "area")}
    b = e.get("bounds")
    if not b: continue
    cx = ((b["minlon"] + b["maxlon"]) / 2 - LON0) * KX; cz = (LAT0 - (b["minlat"] + b["maxlat"]) / 2) * KZ
    full = t.get("landuse") in ("construction", "grass") or t.get("leisure") or t.get("natural") or t.get("building") or "DuSable" in t.get("name", "") or t.get("man_made")
    pts = [(round((p["lon"] - LON0) * KX, 1), round((LAT0 - p["lat"]) * KZ, 1)) for p in g] if full else ""
    if cx < -150: continue
    print(e["type"], e["id"], keep, f"c=({cx:.0f},{cz:.0f})", len(g), pts)
