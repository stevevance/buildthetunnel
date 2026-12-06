#!/usr/bin/env python3
# OSM around McCormick Place (buildings, building parts, railways, platforms, bridges) via the public Overpass API
# (overspan needs sudo, which this agent can't run): osm.json, and a summary of the named and big ones.
import json, os, urllib.request, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
f = os.path.join(HERE, "osm.json")
if not os.path.exists(f):
    q = open(os.path.join(HERE, "osm.ql")).read()
    req = urllib.request.Request("https://overpass-api.de/api/interpreter", data=urllib.parse.urlencode({"data": q}).encode(),
                                 headers={"User-Agent": "model-builder/1.0"})
    open(f, "wb").write(urllib.request.urlopen(req, timeout=120).read())
els = json.load(open(f))["elements"]
for e in els:
    t = e.get("tags", {})
    g = e.get("geometry") or []
    if not g and e["type"] == "relation":
        g = [p for m in e.get("members", []) for p in (m.get("geometry") or [])]
    if not g: continue
    lon = sum(p["lon"] for p in g) / len(g); lat = sum(p["lat"] for p in g) / len(g)
    kind = t.get("railway") or t.get("public_transport") or ("part" if "building:part" in t else "bldg")
    if kind in ("bldg", "part") and not t.get("name") and len(g) < 12: continue
    keys = {k: v for k, v in t.items() if k in ("name", "height", "min_height", "building:levels", "building", "building:part", "layer", "bridge", "tunnel", "covered", "roof:shape", "service", "usage", "start_date")}
    print(e["type"], e["id"], kind, "%.6f,%.6f" % (lon, lat), len(g), json.dumps(keys))
