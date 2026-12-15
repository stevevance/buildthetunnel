# Median / percentiles of the LiDAR (DSM, DTM, minus 178.7 m) in boxes of local metres from the dome.
# python3 -I sample.py <dir>  (boxes below)
import sys, math, numpy as np
d = sys.argv[1]; dsm, dtm = np.load(d + "/private/hgt.npy")
C = (-87.5829253, 41.7905495); KX = 111320 * math.cos(math.radians(C[1])); KY = 111070; lon0, lat0, px = -87.5856, 41.79245, 1e-5
def rc(x, z): return int(round((C[1] - z / KY - lat0) / -px)), int(round((C[0] + x / KX - lon0) / px))
def box(name, x0, x1, z0, z1, a=dsm):
    r0, c0 = rc(x0, z0); r1, c1 = rc(x1, z1); v = a[min(r0, r1):max(r0, r1) + 1, min(c0, c1):max(c0, c1) + 1].ravel()
    print(f"{name:28s} p10 {np.percentile(v,10):6.2f} med {np.median(v):6.2f} p90 {np.percentile(v,90):6.2f} max {v.max():6.2f}")
def line(name, pts, a=dsm):
    print(name, " ".join(f"{a[rc(x, z)]:.1f}" for x, z in pts))
B = [("corner NE block", 35, 70, -42, -22), ("corner SE block", 35, 70, 22, 42), ("corner NW", -70, -35, -42, -22), ("corner SW", -70, -35, 22, 42),
     ("EW arm ridge x50", 45, 55, -1, 2), ("EW arm eave x50", 45, 55, -14, -12), ("EW arm end x80", 78, 85, -12, 12),
     ("NS arm ridge z-40", -1, 1, -45, -35), ("NS arm eave z-40", -15, -13, -45, -35), ("N portico z-56", -12, 12, -58, -55),
     ("pav NE body", 105, 125, -100, -90), ("pav NE arm", 125, 145, -100, -65), ("pav NE dome", 132, 138, -84, -78),
     ("pav NW body", -165, -150, -95, -85), ("pav NW dome", -140, -135, -82, -76), ("corridor E", 80, 98, -45, -40), ("corridor W", -100, -80, -44, -37),
     ("rotunda E", 106, 115, -45, -36), ("rotunda W", -118, -108, -42, -33), ("E link to SC", 107, 110, -20, 10), ("SC block", 125, 165, 5, 15), ("SC dome", 150, 157, 27, 33),
     ("ground N lawn", -40, 40, -95, -80, dtm), ("ground N entr", -10, 10, -100, -64, dtm), ("ground S", -40, -20, 62, 70, dtm), ("ground E", 90, 100, 0, 20, dtm), ("ground W", -100, -90, 0, 20, dtm),
     ("N entr bldgs", -30, -16, -113, -105), ("N entr bldgs E", 13, 27, -113, -105), ("N stair dsm", -10, 10, -75, -61)]
for b in B: box(*b)
line("dome r (x=0..20 step2):", [(x, 0) for x in range(0, 22, 2)])
line("NS z -66..-50 dtm:", [(0, z) for z in range(-90, -48, 3)], dtm)
line("NS z dsm:", [(0, z) for z in range(-90, -48, 3)])
line("EW x 60..95 dsm:", [(x, 0) for x in range(60, 96, 3)])
line("NS ridge z -60..-15:", [(0, z) for z in range(-62, -14, 4)])
line("corner dome? (20,-20) row:", [(x, -20) for x in range(10, 34, 2)])
line("S face z 40..56 at x=-50:", [(-50, z) for z in range(38, 60, 2)])
line("N face z -56..-40 at x=-50:", [(-50, z) for z in range(-58, -40, 2)])
print("--- batch 2")
for b in [("conn E", 104, 111, -58, -50), ("conn W", -124, -117, -55, -46), ("pavNE NS arm ridge", 134, 137, -100, -90), ("pavNE NS arm side", 128, 130, -100, -92),
          ("pavNE EW arm ridge", 150, 165, -82, -80), ("pavNE EW arm side", 150, 165, -88, -86), ("pavNE corner", 150, 165, -100, -93), ("pavNW corner", -165, -150, -70, -60),
          ("pav portico N", 128, 143, -105, -103), ("pav bump E", 170, 173, -86, -78), ("SC dome base ring", 138, 141, 28, 33), ("NS arm wing N", -24, -18, -54, -50), ("NS arm wing S", 18, 24, 50, 54)]: box(*b)
line("x across NS arm z=30:", [(x, 30) for x in range(-22, 24, 2)])
line("x across NS arm z=-35:", [(x, -35) for x in range(-22, 24, 2)])
line("z across EW arm x=50:", [(50, z) for z in range(-20, 24, 2)])
line("z across EW arm x=-50:", [(-50, z) for z in range(-20, 24, 2)])
line("dome -x:", [(-x, 0) for x in range(0, 20, 2)]); line("dome +z:", [(0, z) for z in range(0, 20, 2)]); line("dome -z:", [(0, -z) for z in range(0, 20, 2)])
line("pavNE x at z=-81:", [(x, -81) for x in range(100, 176, 3)])
line("pavNE z at x=135:", [(135, z) for z in range(-108, -56, 3)])
line("SC x at z=31:", [(x, 31) for x in range(118, 174, 3)])
line("SC z at x=154:", [(154, z) for z in range(-4, 50, 3)])
line("E rotunda x at z=-41:", [(x, -41) for x in range(98, 122, 2)])
line("S arm x z=52:", [(x, 52) for x in range(-30, 32, 3)])
