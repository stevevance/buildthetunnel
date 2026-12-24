#!/usr/bin/env python3
"""Roof color per building: the median of each channel inside its outline on cook2025-osm-model-overlay.jpg (1640 ft square, its centre
8.7 m north of Howard's centreline; the outlines and labels drawn on it are skipped by their saturation). Writes roofs.json.
    sips -s format bmp cook2025-osm-model-overlay.jpg --out map.bmp
    python3 -I roof_colors.py map.bmp footprints-with-old-x.js > roofs.json      (its /1.005 undoes the width error of 2026-12-06)
"""import struct,json,sys,re
d=open(sys.argv[1],'rb').read();off=struct.unpack('<I',d[10:14])[0];w,h=struct.unpack('<ii',d[18:26]);bpp=struct.unpack('<H',d[28:30])[0]//8
row=(w*bpp+3)//4*4
def px(x,y):
    yy=(abs(h)-1-y) if h>0 else y
    i=off+yy*row+x*bpp;return d[i+2],d[i+1],d[i]
B=json.loads(re.search(r'BUILDINGS = (\[.*\]);',open(sys.argv[2]).read(),re.S).group(1))
s=w/499.872
def ins(p,x,z):
    c=False;n=len(p)//2
    for i in range(n):
        x1,z1,x2,z2=p[2*i],p[2*i+1],p[2*((i+1)%n)],p[2*((i+1)%n)+1]
        if (z1>z)!=(z2>z) and x<x1+(z-z1)*(x2-x1)/(z2-z1):c=not c
    return c
out=[]
for k,b in enumerate(B):
    p=[v if i%2 else v for i,v in enumerate(b[3])];xs=p[0::2];zs=p[1::2];v=[]
    x=min(xs)
    while x<max(xs):
        z=min(zs)
        while z<max(zs):
            X=int(w/2+x/1.005*s);Y=int(abs(h)/2+(z+8.7)*s)
            if ins(p,x,z) and 0<=X<w and 0<=Y<abs(h):
                r,g,bb=px(X,Y)
                if max(r,g,bb)-min(r,g,bb)<70: v.append((r+g+bb,r,g,bb))
            z+=.5
        x+=.5
    med=lambda c:sorted(q[c] for q in v)[len(v)//2]
    out.append(None if len(v)<8 else '%02x%02x%02x'%(med(1),med(2),med(3)))
print(json.dumps(out))