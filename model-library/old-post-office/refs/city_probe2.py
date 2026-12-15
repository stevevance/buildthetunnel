#!/usr/bin/env python3
# python3 -I city_probe2.py <project root>: the city layer's roads (w, ends) and the film's route near the post office.
import json, math, sys, os
ROOT = sys.argv[1]
d = json.load(open(os.path.join(ROOT, "model-library/old-post-office/refs/city-near.json")))["city-wide.js"]
for r in d["roads"]:
    p = r["p"]; print("R w%.1f n%d" % (r["w"], len(p) // 2), p[:4], "...", p[-4:])
s = open(os.path.join(ROOT, "assets/city.js")).read()
c = json.loads(s[s.index("export default ") + 15:s.rindex(";")])
LON0, LAT0, FILM = -87.6392, 41.8752, (-87.620063, 41.863968)
KX = 111320 * math.cos(math.radians(FILM[1])); ox, oz = (LON0 - FILM[0]) * KX, (FILM[1] - LAT0) * 111070
print("origin", c["origin"], "route[0]", c["route"][:1])
rt = c["route"]
for q in rt:
    x, z = (q[0] - ox, q[1] - oz) if isinstance(q[0], (int, float)) and abs(q[0]) > 1000 or True else q
    if abs(x) < 400 and abs(z) < 400: print(" route", [round(v, 1) for v in (x, z)], q[2:] if len(q) > 2 else "")
print("stations", json.dumps(c["stations"])[:400])
