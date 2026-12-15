#!/usr/bin/env python3
"""Write the OSM rings into model-library/randolph-east/randolph-east.js (between // RINGS-BEGIN and // RINGS-END) as local metres about
RANDOLPH_EAST_CENTRE, and save the OSM ways used as model-library/randolph-east/refs/osm-buildings.json. Usage, from the project:
  python3 -I model-library/randolph-east/refs/generate.py <overpass json from osm.ql>"""
import json, math, re, sys

C0, C1 = -87.6195, 41.8852
KX, KZ = 111320 * math.cos(math.radians(C1)), 111070
WAYS = {
    "pru1Base": 685493612, "pru1Annex": 685493610, "pru1Tower": 685493609, "pru1Mast": 685493614, "pru2": 64388666,
    "aon": 64388609, "aonTop": 284775635,
    "bcbsBase": 95486960, "bcbsA": 284779635, "bcbsB": 284779637,
    "p340Garage": 1165302175, "p340Wing": 284789058, "p340": 95486949,
    "buckPodium": 1178497724, "buck": 95486940, "buckTop": 284790189,
    "odeGarage": 144697863, "odeBase": 95486950, "ode": 1178488621,
    "nhtPod1": 764398444, "nhtPod2": 764398445, "nhtPod3": 1178483418, "nht": 95486955, "nhtTop": 284811480,
    "hp": 95486952, "hpTower": 284797357,
}
els = {e["id"]: e for e in json.load(open(sys.argv[1]))["elements"] if e["type"] == "way"}
lines, keep = [], []
for k, wid in WAYS.items():
    e = els[wid]; keep.append(e)
    g = e["geometry"][:-1] if e["geometry"][0] == e["geometry"][-1] else e["geometry"]
    flat = []
    for p in g: flat += [round((p["lon"] - C0) * KX, 2), round((C1 - p["lat"]) * KZ, 2)]
    lines.append(f"  {k}: [{', '.join(f'{v:g}' for v in flat)}], // way {wid} {e['tags'].get('name', '')}".rstrip())
block = "// RINGS-BEGIN\nconst R = {\n" + "\n".join(lines) + "\n};\n// RINGS-END"
path = "model-library/randolph-east/randolph-east.js"
src = open(path).read()
src = re.sub(r"// RINGS-BEGIN.*?// RINGS-END", lambda m: block, src, flags=re.S)
open(path, "w").write(src)
json.dump({"source": "OpenStreetMap contributors, ODbL; Overpass via overspan, model-library/randolph-east/refs/osm.ql",
           "elements": keep}, open("model-library/randolph-east/refs/osm-buildings.json", "w"), indent=0)
print(len(WAYS), "rings written")
