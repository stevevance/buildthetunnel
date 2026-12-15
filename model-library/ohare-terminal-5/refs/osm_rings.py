# python3 -I model-library/ohare-terminal-5/refs/osm_rings.py <osm.json> <out dir>
# Pulls the Terminal 5 relation's outer ways (stitched), the T5 garage (to check it's excluded), OSM jet bridges and M
# gates, converts to local metres about the T5 centre, writes rings.json and osm-plot.png.
import json, sys, math, os
d = json.load(open(sys.argv[1])); out = sys.argv[2]
if not os.path.exists(os.path.join(out, "osm.json")): json.dump(d, open(os.path.join(out, "osm.json"), "w"))
nodes = {e["id"]: (e["lon"], e["lat"]) for e in d["elements"] if e["type"] == "node" and "lat" in e}
ways = {e["id"]: e for e in d["elements"] if e["type"] == "way"}
rels = {e["id"]: e for e in d["elements"] if e["type"] == "relation"}
def stitch(ids):
    segs = [list(ways[i]["nodes"]) for i in ids if i in ways]
    rings = []
    while segs:
        r = segs.pop(0)
        while r[0] != r[-1]:
            for k, s in enumerate(segs):
                if s[0] == r[-1]: r += s[1:]; segs.pop(k); break
                if s[-1] == r[-1]: r += s[::-1][1:]; segs.pop(k); break
            else: break
        rings.append(r)
    return rings
t5 = stitch([m["ref"] for m in rels[20178000]["members"] if m["role"] == "outer"])
gar = stitch([m["ref"] for m in rels[17707833]["members"] if m["role"] == "outer"])
allp = [nodes[n] for r in t5 for n in r]
lon0 = (min(p[0] for p in allp) + max(p[0] for p in allp)) / 2; lat0 = (min(p[1] for p in allp) + max(p[1] for p in allp)) / 2
kx = 111320 * math.cos(math.radians(lat0))
L = lambda p: (round((p[0] - lon0) * kx, 2), round((lat0 - p[1]) * 111070, 2))
res = {"lon0": round(lon0, 6), "lat0": round(lat0, 6), "bbox": [min(p[0] for p in allp), min(p[1] for p in allp), max(p[0] for p in allp), max(p[1] for p in allp)],
       "t5": [[L(nodes[n]) for n in r] for r in t5], "garage": [[L(nodes[n]) for n in r] for r in gar],
       "gates": {}, "bridges": {}, "others": {}}
for e in d["elements"]:
    t = e.get("tags", {})
    if e["type"] == "node" and t.get("aeroway") == "gate" and t.get("ref", "").startswith("M"): res["gates"][t["ref"]] = L((e["lon"], e["lat"]))
    if e["type"] == "way" and t.get("aeroway") == "jet_bridge" and t.get("ref", "").startswith("M"):
        res["bridges"].setdefault(t["ref"], []).append([L(nodes[n]) for n in e["nodes"] if n in nodes])
    if e["type"] == "way" and e["id"] in (1027671940, 1290331721, 1528012743, 681119431, 1027319926, 1027694184, 1253721537, 1256367483):
        res["others"][str(e["id"])] = [L(nodes[n]) for n in e["nodes"] if n in nodes]
json.dump(res, open(os.path.join(out, "rings.json"), "w"))
print("origin", res["lon0"], res["lat0"], "bbox", res["bbox"], "t5 rings", [len(r) for r in res["t5"]])
for r in res["t5"]:
    xs = [p[0] for p in r]; zs = [p[1] for p in r]; print("ring x %.0f..%.0f z %.0f..%.0f" % (min(xs), max(xs), min(zs), max(zs)))
    print(r)
try:
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    f, a = plt.subplots(figsize=(14, 8))
    for r in res["t5"]: a.plot([p[0] for p in r], [-p[1] for p in r], "b-")
    for r in res["garage"]: a.plot([p[0] for p in r], [-p[1] for p in r], "r-")
    for k, r in res["others"].items(): a.plot([p[0] for p in r], [-p[1] for p in r], "g-", lw=0.8); a.text(r[0][0], -r[0][1], k[-4:], fontsize=6, color="g")
    for k, bs in res["bridges"].items():
        for b in bs: a.plot([p[0] for p in b], [-p[1] for p in b], "k-", lw=0.6)
    for k, p in res["gates"].items(): a.plot(p[0], -p[1], "m.", ms=3); a.text(p[0], -p[1], k, fontsize=6)
    a.set_aspect("equal"); a.grid(True, lw=0.3); f.tight_layout(); f.savefig(os.path.join(out, "osm-plot.png"), dpi=90)
except Exception as ex: print("no plot", ex)
