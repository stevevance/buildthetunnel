"""Union Park: heights of each building from the 2022 ISGS LiDAR rasters (DSM, DTM) and OpenStreetMap footprints.
Run: uv run --with numpy,pillow,pyproj,tifffile,imagecodecs python lidar_buildings.py <folder with DSM.tif DTM.tif DSM.json osm.json osm2.json>
Heights are metres above the median bare earth in a ring 2-6 m outside the footprint; ground is NAVD88 metres."""
import json,sys,os,math,numpy as np
from PIL import Image,ImageDraw
import tifffile
from pyproj import Transformer
F=sys.argv[1]; FT=0.3048006096
dsm=tifffile.imread(F+'/DSM.tif').astype(float); dtm=tifffile.imread(F+'/DTM.tif').astype(float)
ex=json.load(open(F+'/DSM.json'))['extent']; H,W=dsm.shape
px=(ex['xmax']-ex['xmin'])/W; T=Transformer.from_crs(4326,3435,always_xy=True)
def pix(lon,lat):
    x,y=T.transform(lon,lat); return ((x-ex['xmin'])/px,(ex['ymax']-y)/px)
E={}
for f in('osm.json','osm2.json'):
    for e in json.load(open(F+'/'+f))['elements']: E[(e['type'][0],e['id'])]=e
def ring(e):
    if e['type']=='way': return [[(p['lon'],p['lat']) for p in e['geometry']]]
    return [[(p['lon'],p['lat']) for p in m['geometry']] for m in e['members'] if m.get('role')=='outer' and 'geometry' in m]
def mask(rs,grow=0):
    im=Image.new('L',(W,H)); d=ImageDraw.Draw(im)
    for r in rs: d.polygon([pix(*p) for p in r],fill=255)
    a=np.array(im)>0
    if grow:
        n=int(abs(grow)/FT/px)
        b=a if grow>0 else ~a
        for _ in range(n):
            c=b.copy(); c[1:]|=b[:-1]; c[:-1]|=b[1:]; c[:,1:]|=b[:,:-1]; c[:,:-1]|=b[:,1:]; b=c
        a=b if grow>0 else ~b
    return a
def stats(e):
    rs=ring(e); m=mask(rs,-1); g=mask(rs,6)&~mask(rs,2); gr=np.median(dtm[g])
    h=(dsm[m]-gr)*FT
    hist,_=np.histogram(h,bins=np.arange(0,80,1.0)); top=sorted(range(len(hist)),key=lambda i:-hist[i])[:4]
    pl=[(round(float(np.median(h[(h>=i)&(h<i+1)])),1),round(100*hist[i]/len(h))) for i in top if hist[i]]
    return dict(ground_navd88_m=round(float(gr)*FT,2),median=round(float(np.median(h)),1),p90=round(float(np.percentile(h,90)),1),max=round(float(h.max()),1),plateaus_m_pct=pl)
if __name__=='__main__':
    ids={'First Baptist':('w',209830049),'church annex':('w',210281222),'140 N Ashland':('w',209828566),'150 N Ashland':('w',1243567408),'Rudolph school':('r',2817279),
    'Fieldhouse':('w',209830070),'Gymnasium':('w',209828809),'1545 rear':('w',209828802),'Pool':('w',193698047),'platform N':('w',193688809),'platform S':('w',193688810),'canopy N':('w',1498651125),'canopy S':('w',1498651126),'elev S':('w',1498651130),'elev N':('w',1498651134),
    '1500 Lake':('w',209828645),'1534 Lake':('w',209828747),'1538 Lake':('w',209828772),'208 Justine':('w',209829408),'1600 Lake':('w',209828843),
    'Evo':('w',209828603),'Parq':('w',209828570),'1415 Randolph':('w',209828583),'1426-40 Washington':('w',209828593),'1412 Washington FOP':('w',209828580),'1400 Washington L130':('w',209828571),'Pipefitters 597':('w',209830034),'1407 Washington':('w',399739292),
    '1519 Warren':('w',209828712),'W of 1519 Warren':('w',779960460),'1609 Warren':('w',399737822),'Salvation Army':('w',209828488),'1423 Lake':('w',209828591),'1427 Lake':('w',209828595),'1431 Lake':('w',209828598)}
    out={}
    for k,i in ids.items():
        try: out[k]=dict(osm=i[0]+str(i[1]),**stats(E[i]))
        except Exception as x: out[k]=str(x)
        print(k,out[k])
    json.dump(out,open(F+'/heights.json','w'),indent=1)
    # hillshade-like height picture
    n=np.clip((dsm-dtm)*FT,0,45); im=Image.fromarray((255*(n/45)**.5).astype('uint8')).convert('RGB'); d=ImageDraw.Draw(im)
    for k,i in ids.items():
        if i in E:
            for r in ring(E[i]): d.line([pix(*p) for p in r],fill=(255,120,0),width=2)
    im.resize((1400,int(1400*H/W))).save(F+'/ndsm.jpg',quality=80)
