# Damen Green Line v2: heights of the Lake St "L" at Damen Ave from Cook County's 2022 LiDAR (ISGS DSM less DTM).
# Samples in the module's own frame (s along the line toward the Loop, t square to it, toward the south), every 3 m
# along each track and a cross-section every 6 m. Run: python3 -I model-library/damen-green-line/refs/lidar-v2.py > model-library/damen-green-line/refs/lidar-v2.txt
import json, math, statistics as st, urllib.parse, urllib.request

C = (-87.677146, 41.884973)
A = math.atan(-0.04984); UX, UZ = math.cos(A), math.sin(A)
KX, KY = 111320 * math.cos(math.radians(C[1])), 111070
FT = 0.3048006096
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"

def ll(s, t):
    x, z = s * UX - t * UZ, s * UZ + t * UX
    return (C[0] + x / KX, C[1] - z / KY)

def sample(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = [list(ll(*p)) for p in pts[i:i + 80]]
        body = urllib.parse.urlencode({"geometry": json.dumps({"points": chunk, "spatialReference": {"wkid": 4326}}),
            "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
        d = json.load(urllib.request.urlopen(SVC % kind, body, timeout=60))
        vals = {}
        for smp in d["samples"]:
            try: vals[smp["locationId"]] = float(smp["value"]) * FT
            except (ValueError, KeyError): vals[smp["locationId"]] = float("nan")
        out += [vals.get(k, float("nan")) for k in range(len(chunk))]
    return out

def both(pts): return sample("DSM", pts), sample("DTM", pts)
med = lambda v: st.median([x for x in v if x == x])
pct = lambda v, q: sorted(x for x in v if x == x)[int(q * (len([x for x in v if x == x]) - 1))]

print("Damen Green Line v2: Cook County 2022 LiDAR (ISGS IL_Cook_DSM_2022, IL_Cook_DTM_2022), sampled 2026-12-08.")
print("Metres. s along the line from the station's middle (+ toward the Loop), t square to it (+ south). NAVD88 for absolutes.")

# 1. Cross-sections every 6 m, t -12..12 every 1 m
S = list(range(-162, 163, 6)); T = list(range(-12, 13))
pts = [(s, t) for s in S for t in T]
dsm, dtm = both(pts)
rows = []
print("\n1. Cross-sections: street = DTM median at |t| 0-6 (Lake St under the structure); top = DSM median |t| <= 2.5;")
print("   top95 = DSM 95th percentile |t| <= 2.5; bent = DSM max at 4 <= |t| <= 7 above the street (cross girders, when hit)")
for i, s in enumerate(S):
    row = {t: (dsm[i * len(T) + j], dtm[i * len(T) + j]) for j, t in enumerate(T)}
    street = med([row[t][1] for t in T if abs(t) <= 6])
    top = med([row[t][0] for t in T if abs(t) <= 2.5]); top95 = pct([row[t][0] for t in T if abs(t) <= 2.5], 0.95)
    bent = max(row[t][0] for t in T if 4 <= abs(t) <= 7) - street
    rows.append((s, street, top - street, top95 - street, bent))
    print("  s %+4d street %.2f  top %.2f  top95 %.2f  bent/side %.2f" % (s, street, top - street, top95 - street, bent))

# 2. Along each track every 3 m: DSM absolute less the street (DTM on the axis, the same s)
print("\n2. Along the tracks (t = -1.9 north, +1.9 south) every 3 m: DSM less the DTM on the axis")
S2 = list(range(-165, 166, 3))
pts = [(s, t) for s in S2 for t in (-1.9, 0.0, 1.9)]
dsm2, dtm2 = both(pts)
n, so, ax = [], [], []
for i, s in enumerate(S2):
    g = dtm2[3 * i + 1]; n.append(dsm2[3 * i] - g); so.append(dsm2[3 * i + 2] - g); ax.append(g)
for lo, hi, name in ((-165, -67, "west of the platforms"), (-66, 66, "along the platforms"), (67, 165, "east (incl. Damen Ave)")):
    sel = [k for k, s in enumerate(S2) if lo <= s <= hi]
    print("  %-24s north %.2f (%.2f-%.2f)  south %.2f (%.2f-%.2f)  street NAVD88 %.2f-%.2f" % (name,
          med([n[k] for k in sel]), min(n[k] for k in sel), max(n[k] for k in sel),
          med([so[k] for k in sel]), min(so[k] for k in sel), max(so[k] for k in sel),
          min(ax[k] for k in sel), max(ax[k] for k in sel)))
print("  track top NAVD88 (DSM, both tracks) median %.2f; at the middle %.2f" % (med(dsm2[0::3] + dsm2[2::3]), (dsm2[S2.index(0) * 3] + dsm2[S2.index(0) * 3 + 2]) / 2))

# 3. Damen Ave: the street under the span, and the deep girders at t = +-7.3 over it
print("\n3. Over Damen Ave (s 18-50)")
S3 = list(range(18, 51, 2))
pts = [(s, t) for s in S3 for t in (-8.0, -7.3, -6.6, 0.0, 6.6, 7.3, 8.0)]
dsm3, dtm3 = both(pts)
for i, s in enumerate(S3):
    v = lambda a, k: a[7 * i + k]
    g = v(dtm3, 3)
    print("  s %+3d street %.2f  girder N %.2f  S %.2f  deck %.2f" % (s, g, max(v(dsm3, k) for k in (0, 1, 2)) - g,
          max(v(dsm3, k) for k in (4, 5, 6)) - g, v(dsm3, 3) - g))

# 4. The station's site in 2022: the hall, the lift tower and the north tower's spots
print("\n4. The new station's sites in 2022 (DSM less DTM; ~0 means empty: built after the flight)")
for name, (s, t) in {"hall": (-2, 30), "lift fins": (9, 19), "bridge pier": (8, 14), "north tower": (3, -16)}.items():
    a, b = both([(s, t)]); print("  %-12s %.2f  (ground NAVD88 %.2f)" % (name, a[0] - b[0], b[0]))
