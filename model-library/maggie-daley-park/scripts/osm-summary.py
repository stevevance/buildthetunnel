# python3 -I model-library/maggie-daley-park/scripts/osm-summary.py <osm.json>: one line per OSM way/relation (id, tags, size, centre in
# local metres about -87.6195, 41.8826), and a count of trees. For reading what OSM has in the park.
import json, math, sys
LON0, LAT0 = -87.6195, 41.8826
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111070
js = json.load(open(sys.argv[1]))
trees = 0
for e in js["elements"]:
    t = e.get("tags", {})
    if e["type"] == "node":
        trees += 1; continue
    g = e.get("geometry") or [p for m in e.get("members", []) for p in (m.get("geometry") or [])]
    g = [p for p in g if p]
    if not g: continue
    xs = [(p["lon"] - LON0) * KX for p in g]; zs = [(LAT0 - p["lat"]) * KZ for p in g]
    keep = {k: v for k, v in t.items() if not k.startswith(("tiger", "source", "wikidata", "wikipedia", "addr", "check_date", "lanes", "turn", "maxspeed", "sidewalk", "cycleway", "oneway", "ref", "old_", "alt_", "tmc", "hgv", "lit", "smoothness", "placement", "destination", "width", "parking", "note", "official", "short", "website", "opening", "phone", "operator", "bicycle", "foot", "access", "surface:", "layer", "bridge:", "name:"))}
    if keep.get("highway") in ("crossing",) : continue
    print(e["type"][0], e["id"], json.dumps(keep, separators=(",", ":"))[:160],
          f"x {min(xs):.0f}..{max(xs):.0f} z {min(zs):.0f}..{max(zs):.0f} n{len(g)}")
print("trees", trees)
