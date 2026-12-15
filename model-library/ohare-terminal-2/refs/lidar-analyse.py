# Heights per OSM way from lidar-grid.csv: roof DSM median inside, ground DTM median 6-25 m outside; and roof
# sections across each part's long axis (median DSM above y = 0 per 5 m band).   python3 -I lidar-analyse.py <dir> [csv]
import csv, json, math, statistics as st, sys

d = sys.argv[1]; Y0 = 197.7
ways = json.load(open(f"{d}/osm-local.json"))
rows = [r for r in csv.DictReader(open(f"{d}/{sys.argv[2] if len(sys.argv) > 2 else 'lidar-grid.csv'}")) if r["dsm_m"] != "None"]
P = [(float(r["x"]), float(r["z"]), float(r["dtm_m"]) if r["dtm_m"] != "None" else None, float(r["dsm_m"])) for r in rows]

def inside(p, ring):
    x, z = p; c = False
    for i in range(len(ring)):
        (x1, z1), (x2, z2) = ring[i], ring[i - 1]
        if (z1 > z) != (z2 > z) and x < x1 + (z - z1) * (x2 - x1) / (z2 - z1): c = not c
    return c

def dist(p, ring):
    best = 1e9
    for i in range(len(ring)):
        (ax, az), (bx, bz) = ring[i - 1], ring[i]
        dx, dz = bx - ax, bz - az; L = dx * dx + dz * dz or 1
        t = max(0, min(1, ((p[0] - ax) * dx + (p[1] - az) * dz) / L))
        best = min(best, math.hypot(p[0] - ax - t * dx, p[1] - az - t * dz))
    return best

for wid in ["163500141", "163500105", "163500104", "163500106", "163500130", "1027319923"]:
    ring = ways[wid]["pts"]
    ins = [p for p in P if inside(p[:2], ring) and dist(p[:2], ring) > 2.5]
    out = [p for p in P if not inside(p[:2], ring) and 6 < dist(p[:2], ring) < 25 and p[2] is not None]
    roof = [p[3] - Y0 for p in ins]
    g = st.median([p[2] for p in out]) if out else None
    q = sorted(roof)
    print(wid, ways[wid]["tags"].get("name"), "n", len(roof), "roof med", round(st.median(roof), 1) if roof else None,
          "p10/p90", round(q[len(q) // 10], 1) if q else None, round(q[9 * len(q) // 10], 1) if q else None,
          "ground", round(g, 2) if g else None)

# sections: headhouse across its short axis (direction from its long edge), at three places along it
def section(name, o, ua, ub, s_range, n_range, step=5):
    ua = (ua[0] / math.hypot(*ua), ua[1] / math.hypot(*ua)); un = (-ua[1], ua[0])
    print(f"-- {name}: rows = along {s_range}, cols = across {n_range} step {step} (m above 197.7)")
    for s0 in range(s_range[0], s_range[1], s_range[2]):
        line = []
        for n0 in range(n_range[0], n_range[1], step):
            v = [p[3] - Y0 for p in P if s0 <= (p[0] - o[0]) * ua[0] + (p[1] - o[1]) * ua[1] < s0 + s_range[2]
                 and n0 <= (p[0] - o[0]) * un[0] + (p[1] - o[1]) * un[1] < n0 + step]
            line.append(f"{st.median(v):5.1f}" if v else "    .")
        print(f"{s0:5d}", "".join(line))

H = ways["163500141"]["pts"]
xs = sorted(H, key=lambda p: p[0])
print("headhouse west-most", xs[0], "east-most", xs[-1])
section("headhouse (from its north corner, across to the SW)", (-3.82, -202.26), (192.3, 133.2), (0, 0), (-10, 250, 15), (-25, 75))
section("Concourse F (from x -6, z 110, south)", (-6, 110), (0, 1), (0, 0), (-10, 170, 15), (-25, 25), 3)
section("Concourse E (from its hub end, west-southwest)", (-99, 44), (-157, 50), (0, 0), (-10, 170, 15), (-25, 25), 3)
section("link (from the headhouse SW, to the SW)", (42, -60), (-50, 70), (0, 0), (-10, 150, 15), (-40, 40), 5)
