#!/usr/bin/env python3
"""Print WATER_REF and LAND_REF for model-library/lake-shore-drive-bridge/lake-shore-drive-bridge.js: the water round the river mouth and the land
between it, in REF metres (x east, z south about REF), clipped to BOX, for the model's preview water (v3).

Water is OpenStreetMap's: the Chicago River multipolygon (relation 13730103: ways 1253684270, 23565757, 1188399967,
which also takes in the inlet round DuSable Park and the channel under the drive to Ogden Slip), DuSable Harbor
(relation 2271425), Ogden Slip (way 401242573) and Lake Michigan (relation 1205149's member ways in the box; the lake
faces are picked by the test points in LAKE_AT). Land is the box less the water. Each ring is oriented counter-clockwise
in (x, z) with holes clockwise, so the water (or land) is always on the left of an edge; simplified to SIMPLIFY m.

    python3 model-library/lake-shore-drive-bridge/refs/water-ref.py        # caches the Overpass answer in model-library/lake-shore-drive-bridge/private/

Map data (c) OpenStreetMap contributors, ODbL.
"""
import json, math, os, subprocess
from shapely.geometry import LineString, Polygon, MultiPolygon, Point, box
from shapely.geometry.polygon import orient
from shapely.ops import polygonize, unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "private", "water-osm.json")
REF = (-87.6141, 41.8885)
KX, KY = 111320 * math.cos(math.radians(REF[1])), 111070
BOX = (-420, -380, 520, 400)                   # x0, z0, x1, z1 (REF metres)
LAKE_AT = [(510, -200), (510, 300)]            # points in the lake: south of Navy Pier; Monroe Harbor
SIMPLIFY = 0.3
QUERY = """[out:json][timeout:90];
(rel(13730103);rel(2271425);)->.r;
(way(r.r);way(401242573););
out geom;
rel(1205149);
way(r)(41.8845,-87.6200,41.8920,-87.6045);
out geom;
"""

if not os.path.exists(CACHE):
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    cli = os.path.expanduser("~/Sites/Chicago Cityscape/cli/overpass.php")
    out = subprocess.run(["php", cli, "--json"], input=QUERY, capture_output=True, text=True, check=True).stdout
    open(CACHE, "w").write(out)
els = {e["id"]: e for e in json.load(open(CACHE))["elements"]}
P = lambda lon, lat: ((lon - REF[0]) * KX, (REF[1] - lat) * KY)
L = lambda i: LineString([P(p["lon"], p["lat"]) for p in els[i]["geometry"]])
B = box(*BOX)

river = unary_union(list(polygonize(unary_union([L(1253684270), L(23565757), L(1188399967)]))))
harbor = unary_union(list(polygonize(unary_union([L(198108075), L(1296163338), L(1296114846)]))))
slip = Polygon([P(p["lon"], p["lat"]) for p in els[401242573]["geometry"]])
river_ways = {1253684270, 23565757, 1188399967, 198108075, 1296163338, 1296114846, 401242573}
lake_lines = [L(i).intersection(B) for i, e in els.items() if e["type"] == "way" and i not in river_ways and not e.get("tags")
              or (e["type"] == "way" and e.get("tags", {}).get("source") == "Bing")]
faces = list(polygonize(unary_union(lake_lines + [B.boundary])))
lake = unary_union([f for f in faces if any(f.contains(Point(*p)) for p in LAKE_AT)])
water = unary_union([river, harbor, slip, lake]).intersection(B).simplify(SIMPLIFY)
land = B.difference(water)

def rings(geom):
    parts = list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom]
    out = []
    for p in parts:
        if p.area < 20: continue
        p = orient(p, 1.0)
        r = lambda c: [[round(x, 1), round(z, 1)] for x, z in list(c.coords)[:-1]]
        out.append({"outer": r(p.exterior), "holes": [r(i) for i in p.interiors]})
    return out

W, Ld = rings(water), rings(land)
n = lambda rs: sum(len(r["outer"]) + sum(len(h) for h in r["holes"]) for r in rs)
print(f"// water: {len(W)} parts, {n(W)} points; land: {len(Ld)} parts, {n(Ld)} points; box {BOX}")
print("const WATER_BOX = " + json.dumps(list(BOX)) + ";")
print("const WATER_REF = " + json.dumps(W, separators=(",", ":")) + ";")
print("const LAND_REF = " + json.dumps(Ld, separators=(",", ":")) + ";")
