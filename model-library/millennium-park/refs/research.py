# python3 -I research.py <refs dir>: (1) fetches the OSM data round Millennium Park (the OSM API's map call for the
# bbox; the droplet's overspan wasn't permitted this run and the public Overpass servers returned 502 / nothing) into
# osm.xml, and writes osm-local.json: every tagged way as {id, tags, pts [[x, z], ...]} in local metres, plus tree
# nodes; (2) samples the 2022 Cook County LiDAR (ISGS DTM + DSM) on a 4 m grid over the park, the BP Bridge and the
# Nichols Bridgeway into lidar-grid.csv (x, z, dtm_m, dsm_m). Local metres about (-87.6226, 41.8826), x east, z south.
import sys, os, math, csv, json, urllib.request, importlib.util
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
D = sys.argv[1]
spec = importlib.util.spec_from_file_location("lp", os.path.expanduser("~/.claude/skills/cook-county-lidar/scripts/lidar_profile.py"))
lp = importlib.util.module_from_spec(spec); spec.loader.exec_module(lp)
lon0, lat0 = -87.6226, 41.8826; k = 111320 * math.cos(math.radians(lat0))
loc = lambda lon, lat: [round((lon - lon0) * k, 2), round((lat0 - lat) * 111070, 2)]
xmlf = os.path.join(D, "osm.xml")
if not os.path.exists(xmlf) or os.path.getsize(xmlf) < 100:
    url = "https://api.openstreetmap.org/api/0.6/map?bbox=-87.6250,41.8790,-87.6188,41.8862"
    req = urllib.request.Request(url, headers={"User-Agent": "chicago-cityscape-models/1.0"})
    open(xmlf, "wb").write(urllib.request.urlopen(req, timeout=120).read())
root = ET.parse(xmlf).getroot()
nodes, out = {}, {"ways": [], "trees": [], "nodes": []}
for n in root.iter("node"):
    nodes[n.get("id")] = (float(n.get("lon")), float(n.get("lat")))
    t = {a.get("k"): a.get("v") for a in n.iter("tag")}
    if t.get("natural") == "tree": out["trees"].append(loc(*nodes[n.get("id")]))
    elif t.get("name") or t.get("tourism"): out["nodes"].append({"id": n.get("id"), "tags": t, "pt": loc(*nodes[n.get("id")])})
for w in root.iter("way"):
    t = {a.get("k"): a.get("v") for a in w.iter("tag")}
    if not t: continue
    pts = [loc(*nodes[r.get("ref")]) for r in w.iter("nd") if r.get("ref") in nodes]
    out["ways"].append({"id": w.get("id"), "tags": t, "pts": pts})
json.dump(out, open(os.path.join(D, "osm-local.json"), "w"))
print(len(out["ways"]), "ways,", len(out["trees"]), "trees,", len(out["nodes"]), "named nodes")
grid = os.path.join(D, "lidar-grid.csv")
if not os.path.exists(grid):
    pts = [(x, z) for z in range(-240, 304, 4) for x in range(-176, 272, 4)]
    ll = [(lon0 + x / k, lat0 - z / 111070) for x, z in pts]
    chunks = [ll[i:i + 400] for i in range(0, len(ll), 400)]
    with ThreadPoolExecutor(8) as ex:
        dtm = sum(ex.map(lambda c: lp.samples("DTM", c), chunks), [])
        dsm = sum(ex.map(lambda c: lp.samples("DSM", c), chunks), [])
    with open(grid, "w", newline="") as f:
        w = csv.writer(f); w.writerow(["x", "z", "dtm_m", "dsm_m"])
        for (x, z), a, b in zip(pts, dtm, dsm): w.writerow([x, z, a, b])
    print(len(pts), "LiDAR points")
