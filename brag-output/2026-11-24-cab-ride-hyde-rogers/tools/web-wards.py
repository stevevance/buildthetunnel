#!/usr/bin/env python3
"""
Write cabride/data/wards.json: the City of Chicago's ward boundaries (2023 map, data portal dataset p293-wvbd,
analysis/data/wards2023.geojson) as seen from each of the web page's 360 views, for its "Ward boundaries" switch.

For each view (cabride/pano/<view>/meta.json, written by tools/cubemap.mjs) the boundaries are laid on the ground
(y 0, as the film's scene has it), cut to a circle around the camera, and given as the direction of each point from
the camera: [yaw, pitch] in degrees, yaw clockwise from north (as the targets in meta.json). A straight line on the
ground is a straight line in the viewer too, so the points needn't be dense; they're spaced so a line that runs off
the edge of the view or behind the camera still breaks up cleanly.

For the wards' names, each ward gets candidate points on the ground inside it, evenly spread in the view's own angles
(every `yaw_step` degrees around, every `pitch_step` down to the label circle's edge), so they're about evenly spread
on screen; the page labels each ward in sight at the candidate nearest the middle of its visible part.

Run after tools/web-panos.sh (which runs it), from the film's folder: python3 tools/web-wards.py
"""
import json
import math
import os
import re

from shapely.geometry import LineString, Point, shape
from shapely.ops import linemerge, transform, unary_union
from shapely.prepared import prep

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "..")
SRC = os.path.join(ROOT, "analysis", "data", "wards2023.geojson")
PAGE = os.path.join(ROOT, "cabride")
# how far out each view draws the boundaries (m), and labels them; beyond `near` they're drawn fainter. The label
# candidates: every yaw_step degrees around, every pitch_step degrees from pitch_from (degrees, below the horizon) to the
# label circle's edge (on the platform, not on the floor at its feet).
VIEWS = {
    "hero": {"dir": "pano/chicago-halsted-hero", "reach": 6000, "near": 3000, "label": 4500, "yaw_step": 3, "pitch_step": 2, "pitch_from": -86},
    "erie": {"dir": "pano/chicago-halsted-erie", "reach": 2500, "near": 1200, "label": 1800, "yaw_step": 4, "pitch_step": 1, "pitch_from": -80},
    "platform": {"dir": "pano/chicago-halsted-platform", "reach": 700, "near": 300, "label": 450, "yaw_step": 5, "pitch_step": 0.5, "pitch_from": -20},
}

# the film's projection of lon/lat (cab-ride.js toLonLat): metres east (x) and south (z) of city.js's origin
with open(os.path.join(HERE, "..", "assets", "city.js")) as fh:
    head = fh.read(4000)
LON0, LAT0 = map(float, re.search(r'"origin":\[([-\d.]+),([-\d.]+)\]', head).groups())
KX, KY = 111320 * math.cos(math.radians(LAT0)), 111070


def ordinal(n):
    return f"{n}{'th' if 10 <= n % 100 <= 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"


wards = []
for f in json.load(open(SRC))["features"]:
    g = transform(lambda lon, lat, z=None: ((lon - LON0) * KX, (LAT0 - lat) * KY), shape(f["geometry"]))
    wards.append((int(float(f["properties"]["ward"])), g.buffer(0).simplify(2)))
# every boundary once (a line between two wards belongs to both outlines), in as few lines as will join up
lines = linemerge(unary_union([g.boundary for _, g in wards]))

out = {"source": "City of Chicago, Boundaries - Wards (2023-), data portal dataset p293-wvbd", "views": {}}
for key, v in VIEWS.items():
    meta = json.load(open(os.path.join(PAGE, v["dir"], "meta.json")))
    cx, cz, cy = meta["at"]["x"], meta["at"]["z"], meta["at"]["y"]

    def look(x, z):
        dx, dz = x - cx, z - cz
        return [round((math.degrees(math.atan2(dx, -dz)) + 360) % 360, 2), round(math.degrees(math.atan2(-cy, math.hypot(dx, dz))), 2)]

    def dense(line):
        # points closer together near the camera, where a step sweeps a wider angle
        pts = [line.coords[0]]
        for (x0, z0), (x1, z1) in zip(line.coords, line.coords[1:]):
            n = max(1, math.ceil(math.hypot(x1 - x0, z1 - z0) / max(15, 0.04 * math.hypot(x0 - cx, z0 - cz))))
            pts += [(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n) for i in range(1, n + 1)]
        return [look(x, z) for x, z in pts]

    def parts(g):
        g = [x for x in getattr(g, "geoms", [g]) if isinstance(x, LineString) and not x.is_empty]
        if not g:
            return []
        g = linemerge(g) if len(g) > 1 else g[0]
        return list(getattr(g, "geoms", [g]))

    reach, near = Point(cx, cz).buffer(v["reach"], 128), Point(cx, cz).buffer(v["near"], 128)
    clipped = lines.intersection(reach)
    view = {"near": [], "far": [], "wards": []}
    for part in parts(clipped.intersection(near)):
        if isinstance(part, LineString) and part.length > 1:
            view["near"].append(dense(part))
    for part in parts(clipped.difference(near)):
        if isinstance(part, LineString) and part.length > 1:
            view["far"].append(dense(part))
    # the label candidates, each in the ward it falls in
    top = -math.degrees(math.atan2(cy, v["label"]))                  # the pitch of the label circle's edge
    pitches = [v["pitch_from"] + i * v["pitch_step"] for i in range(int((top - v["pitch_from"]) / v["pitch_step"]) + 1)]
    cands = {}
    near_wards = [(n, g.bounds, prep(g)) for n, g in wards if g.distance(Point(cx, cz)) < v["label"]]
    for p in pitches:
        d = cy / math.tan(math.radians(-p))
        for k in range(0, 360, v["yaw_step"]):
            x, z = cx + d * math.sin(math.radians(k)), cz - d * math.cos(math.radians(k))
            for n, (x0, z0, x1, z1), g in near_wards:
                if x0 <= x <= x1 and z0 <= z <= z1 and g.contains(Point(x, z)):
                    cands.setdefault(n, []).append([k, round(p, 1)])
                    break
    for n in sorted(cands):
        if len(cands[n]) >= 3:                                         # (not a sliver at the edge)
            view["wards"].append({"ward": n, "name": f"{ordinal(n)} Ward", "pts": cands[n]})
    out["views"][key] = view
    print(f"{key}: {len(view['near'])} near and {len(view['far'])} far lines, {sum(map(len, view['near'] + view['far']))} points;",
          f"{sum(len(w['pts']) for w in view['wards'])} label candidates for wards", [w["ward"] for w in view["wards"]])

with open(os.path.join(PAGE, "data", "wards.json"), "w") as fh:
    json.dump(out, fh, separators=(",", ":"))
print(os.path.normpath(os.path.join(PAGE, "data", "wards.json")))
