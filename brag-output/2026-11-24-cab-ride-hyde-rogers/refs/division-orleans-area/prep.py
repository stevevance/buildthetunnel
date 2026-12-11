#!/usr/bin/env python3
"""OSM ways (osm.json) -> footprints.json: buildings and parking within R m of the site centre, in site-local metres
(x east, z south, cos at the centre's latitude). python3 -I prep.py <dir>"""
import json, math, sys
D = sys.argv[1]; R = 320
C = (-87.6368, 41.9038); KS = 111320 * math.cos(C[1] * math.pi / 180)
loc = lambda lon, lat: (round((lon - C[0]) * KS, 2), round((C[1] - lat) * 111070, 2))
def area_c(r):
    a = cx = cz = 0
    for i in range(len(r) - 1):
        (x0, z0), (x1, z1) = r[i], r[i + 1]; f = x0 * z1 - x1 * z0; a += f; cx += (x0 + x1) * f; cz += (z0 + z1) * f
    return abs(a / 2), (cx / (3 * a), cz / (3 * a)) if a else r[0]
out = []
for e in json.load(open(D + "/osm.json"))["elements"]:
    t = e.get("tags", {})
    rings = []
    if e["type"] == "way" and "geometry" in e: rings = [[loc(p["lon"], p["lat"]) for p in e["geometry"]]]
    elif e["type"] == "relation":
        rings = [[loc(p["lon"], p["lat"]) for p in m["geometry"]] for m in e.get("members", []) if m.get("role") == "outer" and "geometry" in m]
    for r in rings:
        if len(r) < 4 or r[0] != r[-1]: continue
        a, c = area_c(r)
        if math.hypot(*c) > R and e["id"] != 210717496: continue
        out.append({"id": e["id"], "type": e["type"], "kind": "parking" if t.get("amenity") == "parking" else "building",
                    "name": t.get("name", ""), "b": t.get("building", ""), "addr": (t.get("addr:housenumber", "") + " " + t.get("addr:street", "")).strip(),
                    "levels": t.get("building:levels", ""), "height": t.get("height", ""), "shop": t.get("shop", t.get("amenity", "")),
                    "area": round(a), "c": [round(c[0], 1), round(c[1], 1)], "p": [v for xy in r for v in xy]})
json.dump(out, open(D + "/footprints.json", "w"))
print(len(out), "features;", sum(1 for o in out if o["kind"] == "building"), "buildings")
for o in sorted(out, key=lambda o: -o["area"]):
    if o["name"] or o["levels"] or o["area"] > 1500 or o["kind"] == "parking" or o["shop"]:
        print(o["id"], o["kind"][:4], o["b"], "|", o["name"], "|", o["addr"], "| L", o["levels"], "| A", o["area"], "| c", o["c"])
