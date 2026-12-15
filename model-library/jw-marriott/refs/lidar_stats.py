"""Zone statistics and ground profiles from lidar-grid.csv. Usage: python3 -I lidar_stats.py lidar-grid.csv"""
import csv, statistics as st, sys

rows = [{k: float(v) for k, v in r.items()} for r in csv.DictReader(open(sys.argv[1]))]
G = st.median(r["dtm_m"] for r in rows if -30 < r["w"] < 30 and -45 < r["u"] < 45)
print("grade under the building (DTM median)", round(G, 2))


def zone(name, u0, u1, w0, w1):
    h = sorted(r["dsm_m"] - G for r in rows if u0 <= r["u"] <= u1 and w0 <= r["w"] <= w1)
    q = lambda p: round(h[int(p * (len(h) - 1))], 1)
    print(f"{name:28s} n={len(h):4d} p10 {q(.1)} p25 {q(.25)} med {q(.5)} p75 {q(.75)} p90 {q(.9)} max {q(1)}")


zone("whole roof", -46, 46, -22, 22)
zone("west wing u<-25", -46, -26, -22, 22)
zone("east wing u>28", 29, 46, -22, 22)
zone("north bar", -24, 26, -22, -12)
zone("south bar", -24, 26, 10, 22)
zone("light court", -20, 24, -7, 5)
zone("north edge row w=-25", -46, 46, -25, -25)
zone("south edge row w=25", -46, 46, 25, 25)
zone("adams canopy", -12, 12, -30, -27.5)
# Column-by-column medians along u (roof profile E-W), rows w in [-22, 22]
for band, (w0, w1) in {"north bar": (-22, -12), "court rows": (-7, 5), "south bar": (10, 22)}.items():
    prof = []
    for u in sorted({r["u"] for r in rows}):
        h = [r["dsm_m"] - G for r in rows if r["u"] == u and w0 <= r["w"] <= w1]
        prof.append(f"{u:.0f}:{st.median(h):.0f}")
    print(band, " ".join(prof))
# Ground profiles: DTM across Adams (u=0, u=-35) and along w=0 (Wells and LaSalle)
for u in (0, -35, 35):
    print(f"DTM u={u}", " ".join(f"{r['w']:.0f}:{r['dtm_m'] - G:+.2f}" for r in rows if r["u"] == u and (r["w"] < -24 or r["w"] > 24)))
print("DTM w=0", " ".join(f"{r['u']:.0f}:{r['dtm_m'] - G:+.2f}" for r in rows if r["w"] == 0 and abs(r["u"]) > 47))
print("DSM w=0", " ".join(f"{r['u']:.0f}:{r['dsm_m'] - G:+.1f}" for r in rows if r["w"] == 0 and abs(r["u"]) > 47))
