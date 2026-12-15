# python3 -I model-library/ohare-terminal-5/refs/gen_module.py <refs dir> <template.js> <out module.js>
# Fills template.js's /*@DATA@*/ with the Terminal 5 OSM ring (relation 20178000, Douglas-Peucker 0.6 m), the M gates
# (OSM aeroway=gate; MARS pairs within 8 m merged), the bbox and the measured curb datum, and writes the module.
import json, math, csv, sys, os, statistics as st
d, tpl, outp = sys.argv[1:4]
R = json.load(open(os.path.join(d, "rings.json")))
ring = R["t5"][0][:-1] if R["t5"][0][0] == R["t5"][0][-1] else R["t5"][0]
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dz = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dz) or 1e-9
    best, bi = -1, 0
    for i in range(1, len(pts) - 1):
        e = abs((pts[i][0] - a[0]) * dz - (pts[i][1] - a[1]) * dx) / L
        if e > best: best, bi = e, i
    if best <= tol: return [a, b]
    return dp(pts[:bi + 1], tol)[:-1] + dp(pts[bi:], tol)
# split the closed ring at its westmost and eastmost points so DP sees two open chains
i0 = min(range(len(ring)), key=lambda i: ring[i][0]); r = ring[i0:] + ring[:i0]
i1 = max(range(len(r)), key=lambda i: r[i][0])
simp = dp(r[:i1 + 1], 0.6)[:-1] + dp(r[i1:] + [r[0]], 0.6)[:-1]
area = sum(simp[i - 1][0] * simp[i][1] - simp[i][0] * simp[i - 1][1] for i in range(len(simp))) / 2
print("ring", len(ring), "->", len(simp), "points; area %.0f m2" % abs(area))
gates = sorted(R["gates"].items(), key=lambda kv: (kv[1][0], kv[1][1]))
merged = []
for ref, p in gates:
    for m in merged:
        if math.hypot(m[1] - p[0], m[2] - p[1]) < 8: m[0] += "/" + ref; break
    else: merged.append([ref, p[0], p[1]])
print("gates", len(gates), "-> positions", len(merged))
# curb datum: the departures deck in the frontage sections (DSM 3.5-6 m above the apron datum 198.19)
deck = [float(x["dsm_m"]) for x in csv.DictReader(open(os.path.join(d, "lidar-frontage.csv"))) if x["dsm_m"] not in ("", "None") and 3.5 < float(x["dsm_m"]) - 198.19 < 6]
curb = st.median(deck); print("deck n=%d median %.2f m NAVD88 (apron + %.2f)" % (len(deck), curb, curb - 198.19))
lon0, lat0 = R["lon0"], R["lat0"]; K = 111320 * math.cos(math.radians(lat0))
xs = [p[0] for p in simp]; zs = [p[1] for p in simp]; m = 30
bbox = [round(lon0 + (min(xs) - m) / K, 6), round(lat0 - (max(zs) + m) / 111070, 6), round(lon0 + (max(xs) + m) / K, 6), round(lat0 - (min(zs) - m) / 111070, 6)]
data = "const RING = [%s];\n" % ", ".join("%.1f, %.1f" % (x, z) for x, z in simp)
data += "// [ref, x, z]: OSM aeroway=gate nodes (refs M...), MARS pairs within 8 m merged into one position\nconst GATES = %s;\n" % json.dumps([[g[0], round(g[1], 1), round(g[2], 1)] for g in merged])
data += "const CURB_NAVD88 = %.2f, APRON_NAVD88 = 198.19;\n" % curb
s = open(tpl).read().replace("/*@DATA@*/", data).replace("@BBOX@", json.dumps(bbox)).replace("@CENTRE@", "[%s, %s]" % (lon0, lat0))
cf = os.path.join(d, "counts.txt")
s = s.replace("@COUNTS@", open(cf).read().strip() if os.path.exists(cf) else "(not yet counted)")
open(outp, "w").write(s)
print("bbox", bbox, "wrote", outp, s.count("\n"), "lines")
