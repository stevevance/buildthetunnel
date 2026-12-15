import json, math, sys
S=sys.argv[1]; d=json.load(open(S+"/osm.json"))
O=(-87.668152,41.917096); KX=111320*math.cos(math.radians(O[1])); KZ=111070
ways=[]
for e in d["elements"]:
    t=e.get("tags",{})
    if t.get("railway")=="rail" and "Harvard" in t.get("name","") and t.get("usage")=="main":
        ways.append([(p["lon"],p["lat"]) for p in e["geometry"]])
# chain
k=lambda p:(round(p[0],7),round(p[1],7))
chains=[]
used=[False]*len(ways)
for i,w in enumerate(ways):
    if used[i]: continue
    used[i]=True; c=list(w); grow=True
    while grow:
        grow=False
        for j,v in enumerate(ways):
            if used[j]: continue
            if k(v[0])==k(c[-1]): c+=v[1:]
            elif k(v[-1])==k(c[-1]): c+=v[::-1][1:]
            elif k(v[-1])==k(c[0]): c=v[:-1]+c
            elif k(v[0])==k(c[0]): c=v[::-1][:-1]+c
            else: continue
            used[j]=True; grow=True
    chains.append(c)
loc=lambda p:((p[0]-O[0])*KX,(p[1]-O[1])*KZ)
L=lambda c:sum(math.dist(loc(c[i]),loc(c[i+1])) for i in range(len(c)-1))
out=[]
for c in sorted(chains,key=L,reverse=True)[:6]:
    if loc(c[0])[1]<loc(c[-1])[1]: c=c[::-1]   # start in the north-west
    a,b=loc(c[0]),loc(c[-1])
    print(round(L(c)),[round(v) for v in a],[round(v) for v in b],len(c))
    out.append(c)
json.dump(out,open(S+"/upnw-chains.json","w"))
