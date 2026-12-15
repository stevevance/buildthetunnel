# python3 model-library/ohare-terminal-3/refs/osm_summary.py <overpass json> : list terminal/building ways and G/H/K/L gates
import json, sys
from collections import Counter
d = json.load(open(sys.argv[1]))["elements"]
print(Counter(e["type"] for e in d))
for e in d:
    if e["type"] in ("way", "relation") and "tags" in e:
        t = e["tags"]
        keep = {k: v for k, v in t.items() if k in ("aeroway", "building", "name", "ref", "height", "building:levels", "min_height", "layer")}
        print(e["type"], e["id"], len(e.get("nodes", e.get("members", []))), keep)
g = [(e["tags"].get("ref"), round(e["lon"], 5), round(e["lat"], 5)) for e in d
     if e["type"] == "node" and e.get("tags", {}).get("aeroway") == "gate"]
print(sorted(x for x in g if x[0] and x[0][0] in "GHKLEF"))
