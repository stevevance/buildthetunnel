#!/usr/bin/env python3
# v2: coarse character maps of the DSM (read against the returned extent) and sections, local metres round the centre.
# python3 -I maps_v2.py south|west|north|lake|concourse
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from measure_v2 import *
def at(x, z):
    i = int((C[0] + x / KX - e["xmin"]) / dlon); j = int((e["ymax"] - (C[1] - z / KZ)) / dlat)
    return dsm[j * NX + i] - G
def code(h):
    return " " if h < 5 else "." if h < 15 else "-" if h < 24 else "o" if h < 30 else "3" if h < 33.5 else "4" if h < 35.5 else "6" if h < 38 else "#"
def amap(label, x0, x1, z0, z1, s=5):
    print(label, "x %d..%d step %d (cols); rows z. ' '<5 .<15 -<24 o<30 3<33.5 4<35.5 6<38 #>=38" % (x0, x1, s))
    for z in range(z0, z1, s): print("%4d " % z + "".join(code(at(x, z)) for x in range(x0, x1, s)))
def sec(label, a, b, step=2):
    L = math.hypot(b[0] - a[0], b[1] - a[1]); n = int(L / step)
    print(label, " ".join("%d:%.1f" % (k * step, at(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)) for k in range(n + 1)))
w = sys.argv[1] if len(sys.argv) > 1 else "south"
if w == "south": amap("SOUTH", -230, 150, 60, 460, 5)
if w == "west":
    amap("WEST", -550, -250, 0, 425, 6)
    sec("west W-E z=300", (-545, 300), (-300, 300), 2)
    sec("west N-S x=-490", (-490, 150), (-490, 230), 1)
    sec("west N-S x=-380", (-380, 160), (-380, 220), 1)
if w == "north":
    u = (51 / 182.3, 175 / 182.3); v = (u[1], -u[0])
    P = lambda a, b: (a * u[0] + b * v[0], a * u[1] + b * v[1])
    print("NORTH in the masts' frame: rows u (along the mast rows), cols v -130..70 step 5")
    for a in range(-370, 120, 8): print("%4d " % a + "".join(code(at(*P(a, b))) for b in range(-130, 70, 5)))
if w == "lake":
    amap("LAKE fly tower", 270, 365, 40, 115, 3)
if w == "concourse":
    for x in (-150, -56, 40): sec("concourse N-S x=%d" % x, (x, 40 if x > 0 else 70), (x, 140 if x < 0 else 90), 1)
