# python3 -I model-library/ohare-terminal-3/refs/osm_rings.py <overpass json> <out rings.json> <out plot.png>
# Picks Terminal 3's ways (terminal / building / roof / jet_bridge, centroid in T3's box, minus excluded ones),
# converts to local metres about ORIGIN, writes rings.json and a plot.
import json, math, sys
ORIGIN = (-87.9000, 41.9760)
K = 111320 * math.cos(math.radians(ORIGIN[1]))
loc = lambda lon, lat: (round((lon - ORIGIN[0]) * K, 2), round((ORIGIN[1] - lat) * 111070, 2))
els = json.load(open(sys.argv[1]))["elements"]
nodes = {e["id"]: (e["lon"], e["lat"]) for e in els if e["type"] == "node" and "lon" in e}
ways = {e["id"]: e for e in els if e["type"] == "way"}
BOX = (-87.9065, 41.9718, -87.8950, 41.9800)
out = []
def add(wid, tags, kind):
    w = ways.get(wid)
    if not w: return
    pts = [nodes[n] for n in w["nodes"] if n in nodes]
    if not pts: return
    cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
    if not (BOX[0] < cx < BOX[2] and BOX[1] < cy < BOX[3]): return
    out.append({"id": wid, "kind": kind, "tags": tags, "pts": [loc(*p) for p in pts]})
for e in els:
    t = e.get("tags", {})
    if e["type"] == "way" and ("building" in t or t.get("aeroway") in ("terminal", "jet_bridge")):
        add(e["id"], t, t.get("aeroway") or t.get("building"))
    if e["type"] == "relation" and ("building" in t or t.get("aeroway") == "terminal"):
        for m in e["members"]:
            if m["type"] == "way" and m["role"] in ("outer", "inner", ""):
                add(m["ref"], dict(t, role=m["role"], rel=e["id"]), "rel:" + (t.get("name") or t.get("building")))
json.dump({"origin": ORIGIN, "ways": out}, open(sys.argv[2], "w"))
for w in out:
    xs = [p[0] for p in w["pts"]]; zs = [p[1] for p in w["pts"]]
    if w["kind"] != "jet_bridge":
        print(w["id"], w["kind"], w["tags"].get("name", ""), w["tags"].get("layer", ""), len(xs), "x", round(min(xs)), round(max(xs)), "z", round(min(zs)), round(max(zs)))
