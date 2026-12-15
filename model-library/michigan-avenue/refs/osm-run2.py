# python3 -I osm-run2.py <overpass.json> <refs dir>: lists the OSM buildings of run 2 (west side Monroe-Congress facing
# Michigan; the Art Institute block east of Michigan, Monroe-Jackson) and writes footprints-run2.json (lon, lat x 1e6).
import json, sys
src, D = sys.argv[1], sys.argv[2]
els = json.load(open(src))["elements"]
out, keep = {"_": "OSM outer rings (lon, lat x 1e6), run 2, from osm-run2.ql on 2026-12-13"}, []
for e in els:
    if e["type"] == "way":
        rings = [e["geometry"]]
    else:
        rings = [m["geometry"] for m in e.get("members", []) if m.get("role") == "outer" and "geometry" in m]
    if not rings: continue
    t = e.get("tags", {})
    for k, g in enumerate(rings):
        lons = [p["lon"] for p in g]; lats = [p["lat"] for p in g]
        E, W, S, N = max(lons), min(lons), min(lats), max(lats)
        west = -87.6262 < W and E < -87.6243 and E > -87.62490 and N > 41.8758 and S < 41.8806   # fronts Michigan, west side
        ai = W > -87.6243 and E < -87.6204 and S > 41.8776 and N < 41.8810                       # Art Institute block
        big = (E - W) * 83000 * (N - S) * 111070 > 150 and t.get("building") not in ("no", "roof")
        if not ((west or ai) and big) or "Lion" in t.get("name", ""): continue
        key = f"{e['type'][0]}{e['id']}" + (f"-{k}" if len(rings) > 1 else "")
        ring = [[round(p["lon"] * 1e6), round(p["lat"] * 1e6)] for p in g]
        if ring[0] == ring[-1]: ring = ring[:-1]
        out[key] = {"name": t.get("name", ""), "addr": t.get("addr:housenumber", "") + " " + t.get("addr:street", ""),
                    "levels": t.get("building:levels", ""), "height": t.get("height", ""), "building": t.get("building", ""),
                    "ring": ring}
        print(key, len(ring), f"W{W:.6f} E{E:.6f} S{S:.6f} N{N:.6f}", "|", t.get("name", ""), "|",
              t.get("addr:housenumber", ""), t.get("addr:street", ""), "| lv", t.get("building:levels", ""),
              "h", t.get("height", ""), t.get("building", ""), "part" if "building:part" in t else "")
json.dump(out, open(D + "/footprints-run2.json", "w"), indent=0)
