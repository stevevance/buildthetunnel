# python3 -I model-library/ohare-terminal-5/refs/osm_summary.py model-library/ohare-terminal-5/refs/osm.json
# Lists M gates and the building / terminal ways and relations (id, tags, size, centroid) in the Terminal 5 bbox.
import json, sys, math
d = json.load(open(sys.argv[1]))
nodes = {e["id"]: (e["lon"], e["lat"]) for e in d["elements"] if e["type"] == "node" and "lat" in e}
gates = [e for e in d["elements"] if e["type"] == "node" and e.get("tags", {}).get("aeroway") == "gate"]
mg = sorted([(g["tags"].get("ref", ""), round(g["lon"], 6), round(g["lat"], 6)) for g in gates if g["tags"].get("ref", "").startswith("M")])
print("M gates", len(mg)); [print(" ", *x) for x in mg]
lat0 = 41.975; kx = 111320 * math.cos(math.radians(lat0))
for e in d["elements"]:
    if e["type"] != "way" or "tags" not in e: continue
    t = e["tags"]
    if not ("building" in t or t.get("aeroway") in ("terminal", "jet_bridge")): continue
    pts = [nodes[n] for n in e["nodes"] if n in nodes]
    if not pts: continue
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    cx, cy = sum(xs) / len(xs), sum(ys) / len(ys)
    if cx < -87.8985: continue
    w = (max(xs) - min(xs)) * kx; h = (max(ys) - min(ys)) * 111070
    print(e["id"], {k: v for k, v in t.items() if k in ("building", "aeroway", "name", "height", "building:levels", "ref", "layer", "operator")}, len(pts), "%.0fx%.0f" % (w, h), "%.5f,%.5f" % (cx, cy))
for e in d["elements"]:
    if e["type"] == "relation" and "tags" in e:
        print("REL", e["id"], {k: v for k, v in e["tags"].items() if k in ("building", "aeroway", "name", "type")}, [(m["type"], m["ref"], m["role"]) for m in e["members"]][:8])
