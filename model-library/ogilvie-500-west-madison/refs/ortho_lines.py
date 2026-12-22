import json,math,subprocess,os
o=os.path.dirname(os.path.abspath(__file__));exec(open(o+"/ortho.py").read().split("q=urllib")[0].replace("os.path.dirname(os.path.abspath(__file__))","o"))
C=(-87.640508,41.88382);KY=111070;KX=111320*math.cos(math.radians(C[1]))
px=lambda lon,lat:((mx(lon)-x0)/(x1-x0)*w,(y1-my(lat))/(y1-y0)*h)
film=lambda X,Z:px(C[0]+(X+1695)/KX,C[1]-(Z+2205)/KY)
P=lambda pts:"polyline "+" ".join("%.1f,%.1f"%p for p in pts)
els=json.load(open(o+"/osm-walls.json"))["elements"];big=[]
for e in els:
    g=e.get("geometry")
    if not g: continue
    xs=[(p["lon"]-C[0])*KX-1695 for p in g];zs=[-(p["lat"]-C[1])*KY-2205 for p in g]
    if max(zs)-min(zs)>90 and min(xs)>-1760 and max(xs)<-1630: big.append(e);print(e["id"],e["tags"].get("name"),{k:v for k,v in e["tags"].items() if k in("building","building:part","layer")},[round(v,1) for v in (min(xs),max(xs),min(zs),max(zs))]);print([(round(a,1),round(b,1)) for a,b in zip(xs,zs)])
cmd=["magick",o+"/ortho-2025.jpg","-fill","none"]
canal=[(-1646.2,-2080.1),(-1646.2,-2113.1),(-1645.7,-2113.1),(-1646.4,-2155.6),(-1646.9,-2155.6),(-1646.9,-2291),(-1652.9,-2404.6)]
for e in big: cmd+=["-stroke","#ff3b2f","-strokewidth","5","-draw",P([px(p["lon"],p["lat"]) for p in e["geometry"]])]
cmd+=["-stroke","#00e5ff","-strokewidth","5","-draw",P([film(*p) for p in canal])]
for X in (-1647.05,-1742.95): cmd+=["-stroke","#ffe600","-strokewidth","3","-draw",P([film(X,-2080),film(X,-2350)])]
subprocess.run(cmd+["-quality","90","/tmp/ortho-lines.jpg"],check=True)
print("rand canal px",film(-1646.9,-2275),"wash",film(-1646,-2134))
