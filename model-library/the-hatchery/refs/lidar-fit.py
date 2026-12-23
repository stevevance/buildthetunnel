# Straight lines through the LiDAR roof edges (1 m samples): x or z = a + k*t, local metres round -87.70521, 41.88397
import json,math,statistics as st
o={**json.load(open("lidar-grid.json"))["DSM"],**json.load(open("lidar-east.json"))["DSM"]}
h=lambda x,z:(o.get(f"{x},{z}") or 182.88)-182.88
KX=111320*math.cos(math.radians(41.88397));KY=111070
def area(p):return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:])))/2
for e in json.load(open("osm.json"))["elements"]:
    if e["id"] in(209382932,524259805):
        p=[(round((g["lon"]+87.70521)*KX,1),round((41.88397-g["lat"])*KY,1)) for g in e["geometry"]];print(e["id"],round(area(p)),p)
print("z\\x  "+" ".join(f"{x:4d}" for x in range(56,125,4)))
for z in range(-26,36,3): print(f"{z:4d} "+" ".join(f"{h(x,z):4.1f}" for x in range(56,125,4)))
def fit(name,mode,rng,a,b,thr):
    P=[]
    for t in rng:
        for q in (range(a,b) if a<b else range(a,b,-1)):
            if (h(q,t) if mode=="x" else h(t,q))>thr: P.append((t,q-(.5 if a<b else -.5)));break
    if len(P)<2: print(name,"none");return
    m=st.median(p[1] for p in P);P=[p for p in P if abs(p[1]-m)<4]
    n=len(P);mt=sum(p[0] for p in P)/n;mq=sum(p[1] for p in P)/n
    k=sum((p[0]-mt)*(p[1]-mq) for p in P)/sum((p[0]-mt)**2 for p in P)
    print(f"{name:20s} {mode}= {mq-k*mt:7.2f} + {k:7.4f}*t  n={n} maxres={max(abs(p[1]-(mq+k*(p[0]-mt))) for p in P):.2f}")
R=range
for a in [("A west","x",R(-26,-8),-72,-50,4.4),("A north","z",R(-61,-28),-34,-15,4.5),("A east","x",R(-22,-15),-20,-40,4.4),("A south","z",R(-62,-45),4,-15,4.4),
 ("B north","z",R(-25,-15),-22,-5,3.7),("C west","x",R(-22,-15),-20,0,4.5),("C north","z",R(-10,58),-27,-10,4.5),("spine front west","x",R(-3,26),-52,-30,6.5),
 ("spine north","z",R(-36,55),-14,6,6.7),("front south","z",R(-42,-38),34,15,6.5),("D south","z",R(-36,-20),34,15,4.4),("lobby leg south","z",R(-17,-7),34,10,6.5),
 ("spine south E","z",R(0,56),12,-6,6.9),("spine south D","z",R(-36,-20),12,-6,6.7),("lobby leg west","x",R(6,19),-30,-10,6.7),("lobby leg east","x",R(6,13),6,-20,6.7),
 ("spine east","x",R(-1,4),70,50,6.7),("E south","z",R(-4,55),36,15,4.4),("E east","x",R(20,27),64,45,4.3),("front leg east","x",R(6,25),-36,-46,6.5)]: fit(*a)
