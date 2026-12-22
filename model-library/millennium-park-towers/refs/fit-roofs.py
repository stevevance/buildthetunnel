"""Robust plane fit of 150 N Michigan's two sloped roof halves, plus roof levels and sidewalk ground, from the LiDAR grids.
Usage: python3 fit-roofs.py <refs dir>. Heights are metres above 181.2 m NAVD88."""
import csv,json,sys,random,statistics as st
R=sys.argv[1]+'/'; G=181.2; random.seed(1)
o=json.load(open(R+'osm-footprints.json'))['towers']
def inside(p,r):
    c=False;j=len(r)-1
    for i in range(len(r)):
        if (r[i][1]>p[1])!=(r[j][1]>p[1]) and p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0]: c=not c
        j=i
    return c
def rows(f): return [(r['tower'],float(r['x_m']),float(r['z_m']),float(r['dsm_m_navd88'])-G if r['dsm_m_navd88'] else None,float(r['dtm_m_navd88']) if r['dtm_m_navd88'] else None) for r in csv.DictReader(open(R+f))]
A={y:rows(f) for y,f in((2018,'lidar-grid-2018.csv'),(2022,'lidar-grid.csv'))}
def plane(P):
    best=(0,)
    for _ in range(6000):
        (x1,y1,h1),(x2,y2,h2),(x3,y3,h3)=random.sample(P,3)
        d=(x2-x1)*(y3-y1)-(x3-x1)*(y2-y1)
        if abs(d)<20: continue
        a=((h2-h1)*(y3-y1)-(h3-h1)*(y2-y1))/d; b=((x2-x1)*(h3-h1)-(x3-x1)*(h2-h1))/d; c=h1-a*x1-b*y1
        n=sum(abs(a*x+b*y+c-h)<.8 for x,y,h in P)
        if n>best[0]: best=(n,a,b,c)
    return best
for w,name in(('284816228','SW half (Randolph side)'),('284816229','NE half (Michigan side)')):
    ring=o['n150'][w]['xz_m']
    for y in A:
        P=[(x,z,h) for t,x,z,h,_ in A[y] if t=='n150' and h and h>60 and inside((x,z),ring)]
        n,a,b,c=plane(P); print(name,y,f'{n}/{len(P)} inliers h={a:.3f}x+{b:.3f}z+{c:.2f}',[(round(q[0],1),round(q[1],1),round(a*q[0]+b*q[1]+c,1)) for q in ring[:-1]])
for t in('legacy','heritage'):
    for w,v in o[t].items():
        for y in A:
            H=sorted(h for k,x,z,h,_ in A[y] if k==t and h is not None and inside((x,z),v['xz_m']))
            if H: print(t,w,v['tags'].get('height'),y,'n',len(H),'median %.1f p90 %.1f p98 %.1f max %.1f'%(st.median(H),H[int(.9*len(H))],H[int(.98*len(H))],H[-1]))
print('legacy 2018 >235:',[(round(x),round(z),round(h)) for t,x,z,h,_ in A[2018] if t=='legacy' and h and h>235])
for t,f in(('legacy',lambda x,z:x<-83.5),('heritage',lambda x,z:x<-90),('heritage-randolph',lambda x,z:z<-156),('n150-michigan',lambda x,z:x>24),('n150-randolph',lambda x,z:z>-178)):
    g=[d for k,x,z,_,d in A[2022] if k==t.split('-')[0] and d and f(x,z)]; print('ground NAVD88',t,'%.2f (%.2f-%.2f)'%(st.median(g),min(g),max(g)))
