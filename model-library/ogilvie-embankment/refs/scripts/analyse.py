"""Read stations.json / geneva.json (measure.py) and print the embankment per stretch and the streets passing under.
  python3 -I analyse.py [stations|geneva] [every]"""
import json, os, statistics as st, sys
HERE = os.path.dirname(os.path.abspath(__file__))
which = sys.argv[1] if len(sys.argv) > 1 else "stations"; every = int(sys.argv[2]) if len(sys.argv) > 2 else 2
D = json.load(open(os.path.join(HERE, "..", "data", which + ".json")))
XS = D["xs"]
STREETS = [("Lake", 41.88575), ("Fulton", 41.88670), ("Carroll", 41.88785), ("Kinzie", 41.88920), ("Hubbard", 41.88990), ("Grand", 41.89120),
           ("Ohio", 41.89250), ("Ontario", 41.89315), ("Erie", 41.89400), ("Huron", 41.89460), ("Superior", 41.89540), ("Chicago", 41.89660),
           ("Hobbie", 41.90150), ("Division", 41.90350), ("Oak", 41.90050), ("Locust", 41.89850), ("Chestnut", 41.89810)]
name = lambda lat: min(STREETS, key=lambda s: abs(s[1] - lat))[0]
med = lambda v: st.median([x for x in v if x is not None]) if any(x is not None for x in v) else None
G0 = 180.6
print("   d    lat      trk(n: lo..hi)     topDTM topDSM  gndL gndR | edgeL edgeR  footL footR   (m above %.1f)" % G0)
for s in D["stations"][::every]:
    dtm, dsm = s["dtm"], s["dsm"]
    c = [dtm[i] for i, o in enumerate(XS) if abs(o) <= 4]; cs = [dsm[i] for i, o in enumerate(XS) if abs(o) <= 4]
    top, tops = med(c), med(cs)
    gl, gr = med([dtm[i] for i, o in enumerate(XS) if o <= -36]), med([dtm[i] for i, o in enumerate(XS) if o >= 36])
    def edge(sign, lvl):
        idx = [i for i, o in enumerate(XS) if o * sign >= 0]; idx = idx if sign > 0 else idx[::-1]
        for i in idx:
            if dtm[i] is None or top is None: continue
            if dtm[i] < lvl: return XS[i]
        return None
    g = min(x for x in (gl, gr) if x is not None) if (gl or gr) else None
    eL, eR = edge(-1, (top or 0) - 1.2), edge(1, (top or 0) - 1.2)
    fL, fR = edge(-1, (gl or 0) + 0.8), edge(1, (gr or 0) + 0.8)
    tr = [o for o, _ in s["tracks"]]
    f = lambda v: "  -  " if v is None else "%5.1f" % (v - G0)
    print("%6.0f %.5f %2d: %6s..%6s   %s %s %s %s | %5s %5s  %5s %5s" % (s["d"], s["lat"], len(tr), min(tr) if tr else "", max(tr) if tr else "",
          f(top), f(tops), f(gl), f(gr), eL, eR, fL, fR))
# streets: dips in the DTM along the centre
P = D["profile"]; d, dtm, dsm = P["d"], P["DTM"], P["DSM"]
lat_at = lambda dd: min(D["stations"], key=lambda s: abs(s["d"] - dd))["lat"]
i = 0; print("dips (DTM along the centre more than 2.5 m below the bed 30 m either side):")
while i < len(d):
    win = [dtm[j] for j in range(max(0, i - 15), min(len(d), i + 16)) if dtm[j] is not None]
    bed = max(win) if win else None
    if dtm[i] is not None and bed is not None and bed - dtm[i] > 2.5:
        j = i
        while j < len(d) and dtm[j] is not None and bed - dtm[j] > 2.5: j += 1
        lo = min(dtm[i:j]); deck = med(dsm[i:j])
        print("  %-9s d %6.0f-%6.0f (%3.0f m)  street %.1f  bed %.1f (+%.1f)  DSM over it %.1f  depth %.1f" % (
            name(lat_at((d[i] + d[j - 1]) / 2)), d[i], d[j - 1], d[j - 1] - d[i], lo - G0, bed - G0, bed - G0, (deck or 0) - G0, bed - lo))
        i = j + 1
    else: i += 1
