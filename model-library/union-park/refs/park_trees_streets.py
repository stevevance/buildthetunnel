"""Union Park: trees from the 2022 LiDAR (treetops = local maxima of DSM-DTM inside the park and on its edges, outside buildings),
a labelled plan over the county's 2025 orthophoto, and City street centrelines against OpenStreetMap.
Run: uv run --with numpy,pillow,pyproj,tifffile,imagecodecs,certifi,scipy python park_trees_streets.py <data folder>"""
import sys,json,math,ssl,certifi,urllib.request,os,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lidar_buildings import *
from scipy.ndimage import maximum_filter,gaussian_filter,binary_opening
from PIL import ImageFont
inv=Transformer.from_crs(3435,4326,always_xy=True)
u=f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?bbox={ex['xmin']},{ex['ymin']},{ex['xmax']},{ex['ymax']}&bboxSR=3435&imageSR=3435&size=4000,3800&format=jpg&f=image"
try:
    if not os.path.exists(F+'/ortho.jpg'): open(F+'/ortho.jpg','wb').write(urllib.request.urlopen(u,context=ssl.create_default_context(cafile=certifi.where()),timeout=90).read())
except Exception as x: print('ortho failed',x)
n=(dsm-dtm)*FT; n[~np.isfinite(n)]=0; n[n>60]=0
park=mask(ring(E[('r',20437366)]),4)
bl=np.zeros((H,W),bool)
for (t,i),e in E.items():
    if t=='w' and 'building' in e.get('tags',{}) and 'geometry' in e: bl|=mask([[(p['lon'],p['lat']) for p in e['geometry']]],2)
c=np.where(park&~bl,n,0); c=np.where(binary_opening(c>2.5,iterations=3),c,0); g=gaussian_filter(c,3)
r=int(3.2/FT/px); pk=(maximum_filter(g,size=2*r+1)==g)&(g>3)
trees=[]
for y,x in zip(*np.nonzero(pk)):
    lon,lat=inv.transform(ex['xmin']+(x+.5)*px,ex['ymax']-(y+.5)*px)
    h=float(c[max(0,y-4):y+5,max(0,x-4):x+5].max()); trees.append([round(lon,6),round(lat,6),round(h,1)])
json.dump(dict(note='lon, lat, height m, spring 2022 LiDAR',trees=trees),open(os.path.dirname(os.path.abspath(__file__))+'/park-trees.json','w'))
hs=np.array([t[2] for t in trees]); print('trees',len(trees),'median',np.median(hs),'max',hs.max(),'over 15 m',int((hs>15).sum()))
print('OSM mapped trees in box',sum(1 for e in E.values() if e.get('tags',{}).get('natural')=='tree'))
pg=dtm[park&~bl]*FT; print('park ground NAVD88 p5/50/95',np.percentile(pg,[5,50,95]).round(2))
# Track deck, station cross-section at three places along the platforms (heights above Lake St)
for lon in(-87.6672,-87.66645,-87.6658,-87.6650,-87.6640):
    x,_=pix(lon,41.8853); x=int(x); row=[]
    for lat in np.arange(41.88520,41.88552,0.00001):
        _,y=pix(lon,lat); row.append(round(float(dsm[int(y),x]*FT-181.55),1))
    print(lon,row)
if os.path.exists(F+'/ortho.jpg'):
    im=Image.open(F+'/ortho.jpg').convert('RGB'); k=im.size[0]/W; d=ImageDraw.Draw(im); ft=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',34)
    for nme,v in json.load(open(F+'/heights.json')).items():
        if 'elev' in nme or 'canopy' in nme or nme=='Pool': continue
        e=E[(v['osm'][0],int(v['osm'][1:]))]
        for q in ring(e): d.line([(a*k,b*k) for a,b in (pix(*p) for p in q)],fill=(255,60,0),width=4)
        cx=np.mean([p[0] for q in ring(e) for p in q]); cy=np.mean([p[1] for q in ring(e) for p in q]); a,b=pix(cx,cy); d.text((a*k,b*k),nme,fill=(255,255,0),font=ft,anchor='mm',stroke_width=3,stroke_fill=(0,0,0))
    im.crop((700,200,3900,3700)).resize((1280,1400)).save(F+'/plan.jpg',quality=78)
