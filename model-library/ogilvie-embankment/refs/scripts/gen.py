"""Turn measure.py's LiDAR and OSM samples into the module's data and write model-library/ogilvie-embankment/ogilvie-embankment.js from
module-template.js.   python3 -I gen.py

Heights are metres above 180.6 m NAVD88 (street level at Ogilvie, as model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.js uses).
Offsets are metres to the right (east of a northbound line) of each strip's centreline, the same as measure.py's."""
import json, os, statistics as st
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "data")
ROOT = os.path.join(HERE, "..", "..", "..", "brag-output", "2026-11-24-cab-ride-hyde-rogers", "..")
G0 = 180.6
H_ = json.load(open(os.path.join(DATA, "stations.json")))
GN = json.load(open(os.path.join(DATA, "geneva.json")))
XS = H_["xs"]

def med(v):
    v = [x for x in v if x is not None]
    return st.median(v) if v else None

def smooth(vals, k=2):
    out = []
    for i in range(len(vals)):
        out.append(med(vals[max(0, i - k):i + k + 1]))
    return out

def fillgaps(vals):
    idx = [i for i, v in enumerate(vals) if v is not None]
    out = list(vals)
    for i in range(len(vals)):
        if out[i] is None:
            a = max([j for j in idx if j < i], default=None); b = min([j for j in idx if j > i], default=None)
            out[i] = vals[a] if b is None else vals[b] if a is None else vals[a] + (vals[b] - vals[a]) * (i - a) / (b - a)
    return out

def strip(S, d0, d1, ten=None, synth_until=None):
    """S: measure.py's data; the stations from d0 to d1 (inclusive). ten: (centre offset, spacing) of synthesized tracks
    south of synth_until (no OSM there)."""
    sts = [s for s in S["stations"] if d0 - 0.1 <= s["d"] <= d1 + 0.1]
    tr = []
    for s in sts:
        offs = [o for o, _ in s["tracks"]]
        if ten and s["d"] < synth_until: offs = [ten[0] - 4.5 * ten[1], ten[0] + 4.5 * ten[1]]
        tr.append((min(offs), max(offs)) if offs else None)
    Hs = []
    for s, t in zip(sts, tr):
        lo, hi = (t[0] - 1, t[1] + 1) if t else (-4, 4)
        Hs.append(med([v for o, v in zip(XS, s["dsm"]) if lo <= o <= hi and v is not None]))
    Hs = [None if h is None else h - G0 for h in smooth(Hs)]
    Hs = fillgaps(Hs)
    eL, eR, fL, fR = [], [], [], []
    for s, h in zip(sts, Hs):
        dtm = s["dtm"]; c = med([dtm[i] for i, o in enumerate(XS) if abs(o) <= 4])
        dip = c is None or c - G0 < h - 2.5
        gl, gr = med([dtm[i] for i, o in enumerate(XS) if o <= -36]), med([dtm[i] for i, o in enumerate(XS) if o >= 36])
        def edge(sign, lvl):
            idx = [i for i, o in enumerate(XS) if o * sign >= 0]; idx = idx if sign > 0 else idx[::-1]
            for i in idx:
                if dtm[i] is not None and dtm[i] - G0 < lvl: return XS[i] - sign * 1.0   # (half the 2 m sampling)
            return None
        if dip: eL.append(None); eR.append(None); fL.append(None); fR.append(None); continue
        eL.append(edge(-1, h - 1.2)); eR.append(edge(1, h - 1.2))
        fL.append(edge(-1, (gl - G0 if gl else 0) + 0.8)); fR.append(edge(1, (gr - G0 if gr else 0) + 0.8))
    eL, eR, fL, fR = [fillgaps(smooth(v)) for v in (eL, eR, fL, fR)]
    tr = fillgaps([t[0] if t else None for t in tr]), fillgaps([t[1] if t else None for t in tr])
    rows = []
    for i, s in enumerate(sts):
        l, r = min(eL[i], tr[0][i] - 3.2), max(eR[i], tr[1][i] + 3.2)
        fl, fr = min(fL[i], l), max(fR[i], r)
        if l - fl < 3: fl = l                                   # (as steep as that: a retaining wall)
        if fr - r < 3: fr = r
        fl, fr = max(fl, l - 1.6 * Hs[i]), min(fr, r + 1.6 * Hs[i])  # (no flatter than 1:1.6)
        rows.append([round(s["d"], 1), s["lon"], s["lat"], s["tan"][0], s["tan"][1], round(Hs[i], 2), round(l, 1), round(r, 1), round(fl, 1), round(fr, 1)])
    return rows, {s["d"]: (t0, t1) for s, t0, t1 in zip(sts, *tr)}

harvard, _ = strip(H_, 40, 1740, ten=(2.0, 4.4), synth_until=240)
geneva, _ = strip(GN, 60, 320)
# the streets passing under (the dips in the bare earth along each centreline; measure.py, analyse.py): d0, d1, the street's
# axis ("EW" or "NS"), its level, its name
HB = [[125, 143, "EW", -0.5, "Fulton St"], [247, 289, "EW", -0.9, "Carroll Ave"], [353, 405, "EW", -0.6, "Kinzie St"],
      [551, 625, "NS", -0.8, "Jefferson St and the Low Line"], [681, 711, "NS", 0.0, "Desplaines St"], [773, 829, "EW", -0.2, "Grand Ave"],
      [855, 889, "NS", -0.3, "Union Ave"], [953, 1009, "EW", -1.9, "Ohio St"], [1103, 1131, "NS", -0.2, "Halsted St at Erie St"],
      [1273, 1305, "NS", 0.0, "Green St"], [1343, 1367, "EW", -0.1, "Huron St"], [1405, 1429, "EW", 0.1, "Superior St"],
      [1517, 1571, "EW", 0.1, "Chicago Ave"], [1661, 1711, "EW", -0.9, "Fry St and Sangamon St"]]
GB = [[84, 112, "NS", -1.0, "Jefferson St and the Low Line"], [203, 227, "NS", 0.0, "Desplaines St"]]

# tracks: OSM's Harvard and Geneva Subdivision tracks and their crossovers, clipped to the strips; south of OSM's data
# (Lake St to Carroll Ave) ten tracks out of Ogilvie at 4.4 m, merging into OSM's six by d 240 (assumed)
osm = json.load(open(os.path.join(DATA, "osm-merged.json")))["elements"]
import math
LON0, LAT0 = H_["origin"]; KX, KZ = 111320 * math.cos(LAT0 * math.pi / 180), 111070
xy = lambda lon, lat: ((lon - LON0) * KX, (LAT0 - lat) * KZ)
def project(rows, lon, lat):
    x, z = xy(lon, lat); best = None
    for r in rows:
        cx, cz = xy(r[1], r[2]); dx, dz = x - cx, z - cz
        along, off = dx * r[3] + dz * r[4], -dx * r[4] + dz * r[3]
        if abs(along) <= 5.01 and (best is None or abs(off) < abs(best[1])): best = (r[0] + along, off, r[5])
    return best
tracks = []
for w in osm:
    t = w["tags"]
    if t.get("railway") != "rail": continue
    if not ("Harvard" in t.get("name", "") or "Geneva" in t.get("name", "") or (t.get("service") == "crossover" and not t.get("name"))): continue
    run = []
    geo = [w["geometry"][0]]                                     # (every 10 m at most, so the rails follow the bed)
    for p, q in zip(w["geometry"], w["geometry"][1:]):
        n = max(1, math.ceil(math.hypot(*(a - b for a, b in zip(xy(p["lon"], p["lat"]), xy(q["lon"], q["lat"])))) / 10))
        geo += [{"lon": p["lon"] + (q["lon"] - p["lon"]) * k / n, "lat": p["lat"] + (q["lat"] - p["lat"]) * k / n} for k in range(1, n + 1)]
    for p in geo:
        a, b = project(harvard, p["lon"], p["lat"]), project(geneva, p["lon"], p["lat"])
        c = min([q for q in (a, b) if q and abs(q[1]) < 40], key=lambda q: abs(q[1]), default=None)
        if c and (c is b or c[0] >= 240):
            run.append([round(p["lon"], 7), round(p["lat"], 7), round(c[2], 2)])
        else:
            if len(run) > 1: tracks.append(run)
            run = []
    if len(run) > 1: tracks.append(run)
six = sorted(o for o, _ in next(s for s in H_["stations"] if abs(s["d"] - 240) < 0.1)["tracks"])
for i in range(10):
    o0, o1 = 2.0 + (i - 4.5) * 4.4, six[round(i * (len(six) - 1) / 9)]
    run = []
    for r in harvard:
        if r[0] > 240: break
        f = (r[0] - 40) / 200; f = f * f * (3 - 2 * f); o = o0 + (o1 - o0) * f
        x, z = xy(r[1], r[2]); x, z = x - r[4] * o, z + r[3] * o
        run.append([round(LON0 + x / KX, 7), round(LAT0 - z / KZ, 7), r[5]])
    tracks.append(run)
out = {"harvard": harvard, "geneva": geneva, "harvardBridges": HB, "genevaBridges": GB, "tracks": tracks}
json.dump(out, open(os.path.join(DATA, "model-data.json"), "w"))
tpl = open(os.path.join(HERE, "module-template.js")).read()
js = json.dumps(out, separators=(",", ":"))
open(os.path.join(ROOT, "model-library", "ogilvie-embankment", "ogilvie-embankment.js"), "w").write(tpl.replace("/*@DATA@*/null", js))
print("harvard", len(harvard), "geneva", len(geneva), "tracks", len(tracks), "track km", round(sum(
    sum(math.hypot(*(a - b for a, b in zip(xy(*p[:2]), xy(*q[:2])))) for p, q in zip(t, t[1:])) for t in tracks) / 1000, 2))
for r in harvard[::10]: print(" H d %5.0f  H %.1f  top %6.1f..%5.1f  feet %6.1f..%5.1f" % (r[0], r[5], r[6], r[7], r[8], r[9]))
for r in geneva[::5]: print(" G d %5.0f  H %.1f  top %6.1f..%5.1f  feet %6.1f..%5.1f" % (r[0], r[5], r[6], r[7], r[8], r[9]))
