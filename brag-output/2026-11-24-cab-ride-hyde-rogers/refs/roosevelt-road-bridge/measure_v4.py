"""v4: the viaduct's height over the yards, at each bent and each gap between bents (2022 LiDAR, ISGS DTM and DSM).
Deck top = DSM median across the deck (+-11 m off the centreline); ground under it = DTM median under the deck (+-12 m);
yard ground beside it = DTM median 19-30 m off each side. Metres above y = 0 = 180.66 m NAVD88. Writes measure-v4.csv."""
import csv, math, os, statistics as st, sys
sys.path.insert(0, os.path.expanduser("~/.claude/skills/cook-county-lidar/scripts"))
from lidar_profile import samples

C = (-87.634735, 41.867315); KX = 111320 * math.cos(math.radians(C[1])); KZ = 111070; Y0 = 180.66
CL = [(-87.63979, 41.867265), (-87.63923, 41.86727), (-87.6382, 41.867275), (-87.6352, 41.86731)]
CL = [((lon - C[0]) * KX, (C[1] - lat) * KZ) for lon, lat in CL]
def zc(x):
    for (x0, z0), (x1, z1) in zip(CL, CL[1:]):
        if x <= x1: return z0 + (z1 - z0) * (x - x0) / (x1 - x0)
    return CL[-1][1]
ll = lambda x, z: (C[0] + x / KX, C[1] - z / KZ)
BENTS = [[-253.4,-257.1],[-229.8,-226.3],[-203.5,-200.0],[-189.5,-185.6],[-175.6,-172.2],[-159.9,-156.3],[-143.5,-140.0],[-127.9,-124.4],[-113.1,-109.5],[-97.9,-94.3],[-80.7,-77.5],[-65.6,-62.4]]
mids = [(a + b) / 2 for a, b in BENTS]
stations = [("abutment", -268.0)] + [(f"bent {i+1}", m) for i, m in enumerate(mids)] + [("pier W", -39.4)]
gaps = [(f"gap {i}-{i+1}", (stations[i][1] + stations[i + 1][1]) / 2) for i in range(len(stations) - 1)]
rows = sorted(stations + gaps, key=lambda r: r[1])
DECK = [-11, -7, -3, 0, 3, 7, 11]; UNDER = [-12, -8, -4, 0, 4, 8, 12]; SIDE = [-30, -27, -24, -21, -19, 19, 21, 24, 27, 30]
out = []
for name, x in rows:
    z = zc(x)
    dsm = samples("DSM", [ll(x, z + o) for o in DECK]); dtm = samples("DTM", [ll(x, z + o) for o in UNDER])
    side = samples("DTM", [ll(x, z + o) for o in SIDE]); side_dsm = samples("DSM", [ll(x, z + o) for o in SIDE])
    good = lambda v: [a for a in v if a == a]
    deck = st.median(good(dsm)) - Y0; under = st.median(good(dtm)) - Y0
    yard = st.median(good(side)) - Y0
    out.append(dict(name=name, x=round(x, 1), deck=round(deck, 2), under_dtm=round(under, 2), yard_n=round(st.median(good(side[:5])) - Y0, 2),
                    yard_s=round(st.median(good(side[5:])) - Y0, 2), yard=round(yard, 2), deck_minus_ground=round(deck - min(under, yard), 2),
                    side_dsm_max=round(max(good(side_dsm)) - Y0, 2)))
    print(*out[-1].values(), sep="\t")
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "measure-v4.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(out[0])); w.writeheader(); w.writerows(out)
