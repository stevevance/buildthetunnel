# python3 -I osm-run3.py <overpass.json> <refs dir>: lists the OSM buildings of run 3 (west side of Michigan, Congress Pkwy
# to Roosevelt Rd, the ones whose east face is on the Michigan building line) and writes footprints-run3.json
# (lon, lat x 1e6). The JSON is osm-run3.ql's output (`out tags geom`), run by the coordinator on 2026-12-13.
import json, sys
src, D = sys.argv[1], sys.argv[2]
els = json.load(open(src))["elements"]
out, rows = {"_": "OSM outer rings (lon, lat x 1e6), run 3, from osm-run3.ql on 2026-12-13"}, []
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
        front = -87.62480 < E < -87.62410 and N > 41.8675 and S < 41.8757     # east face on the Michigan building line
        big = (E - W) * 83000 * (N - S) * 111070 > 150 and t.get("building") not in ("no", "roof")
        if not (front and big): continue
        key = f"{e['type'][0]}{e['id']}" + (f"-{k}" if len(rings) > 1 else "")
        ring = [[round(p["lon"] * 1e6), round(p["lat"] * 1e6)] for p in g]
        if ring[0] == ring[-1]: ring = ring[:-1]
        out[key] = {"name": t.get("name", ""), "addr": t.get("addr:housenumber", "") + " " + t.get("addr:street", ""),
                    "levels": t.get("building:levels", ""), "height": t.get("height", ""), "building": t.get("building", ""),
                    "ring": ring}
        rows.append((-N, f"{key} {len(ring)} W{W:.6f} E{E:.6f} S{S:.6f} N{N:.6f} | {t.get('name', '')[:40]} | "
                         f"{t.get('addr:housenumber', '')} {t.get('addr:street', '')} | lv {t.get('building:levels', '')} "
                         f"h {t.get('height', '')} {t.get('building', '')}{' part' if 'building:part' in t else ''}"))
for _, r in sorted(rows): print(r)
json.dump(out, open(D + "/footprints-run3.json", "w"), indent=0)
