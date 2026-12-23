"""Read the window-wall layout off the architect's elevations (kept in private/, not published).
For each face and storey it finds the mullions, the dark metal piers, the spandrel glass and the operable windows, and prints
them as feet along the wall:  P pier, S spandrel glass, G glass, O operable window.  Usage: python3 refs/facade.py"""
import json, os, sys
from statistics import median
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__))
LV = [0,16,25.667,35.333,45,54.667,64.333,74,83.667,93.333,103,117,129.5]
# file, image px of u=0, px of u=length, length ft, px row of level 1 and of the roof level (all in the 2000 px wide view)
F = {"S":("z1",2055,310,1621,149.67,1451,318), "W":("z2",2253,1693,547,143.42,1363,329),
     "E":("z3",2291,324,1450,143.42,1295,278), "N":("z4",2322,1623,463,149.75,1293,290)}
out = {}
for f,(name,w,x0,x1,L,y0,yr) in F.items():
    im = Image.open(f"{H}/../private/web/{name}.jpg").convert("L"); a = im.load(); k = w/2000
    px = lambda u: (x0+(x1-x0)*u/L)*k
    py = lambda h: (y0+(yr-y0)*h/129.5)*k
    out[f] = {}
    for lv in (2,3,7,11,12):
        lo, hi = LV[lv-1], LV[lv]
        rows = range(int(py(lo+6.6)), int(py(lo+4.0)))              # clear of the head, the floor and the sash rail
        n = int(abs(x1-x0)*k)
        cols = [median(a[min(im.width-1, round(px(i*L/n))), y] for y in rows) for i in range(n)]
        dark = [c < 130 for c in cols]; cells = []; i = 0
        while i < n:
            j = i
            while j < n and dark[j] == dark[i]: j += 1
            u0, u1 = i*L/n, j*L/n
            if dark[i]:
                if u1-u0 > 1.2: cells.append(["P",u0,u1])
            elif u1-u0 > .45:
                seg = cols[i+2:j-2] if j-i > 5 else cols[i:j]
                kind = "S" if median(seg) < 238 else "G"
                xs = sorted((int(px(u0+.35)), int(px(u1-.35))))
                low = [median(a[x, y] for x in range(xs[0], max(xs[1], xs[0]+1))) for y in range(int(py(lo+3.2)), int(py(lo+1.6)))]
                if kind == "G" and u1-u0 < 3.2 and low and min(low) < 110: kind = "O"
                cells.append([kind,u0,u1])
            i = j
        # share the mullion width between neighbours, so cells meet
        for p,q in zip(cells,cells[1:]):
            m = p[2] if p[0]=="P" else q[1] if q[0]=="P" else (p[2]+q[1])/2
            p[2] = q[1] = m
        cells[0][1] = 0; cells[-1][2] = L
        out[f][lv] = " ".join(f"{c}{u1:.1f}" for c,u0,u1 in cells)
        print(f,lv,len(cells),out[f][lv])
json.dump(out,open(f"{H}/facade.json","w"),indent=1)
