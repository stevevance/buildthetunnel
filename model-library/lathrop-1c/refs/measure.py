"""Measures the Lathrop Phase 1C buildings. Run from the model folder: python3.11 refs/measure.py
Reads private/osm.json (Overpass building ways) and downloads the 2022 Cook County LiDAR grids (ISGS DSM and DTM)
once, as float TIFFs in lon/lat. Writes refs/measurements.json and refs/lidar-height-2022.png."""
import json, os, urllib.parse, urllib.request
import numpy as np
from PIL import Image, ImageDraw
W,S,E,N=-87.6812,41.9281,-87.6775,41.9325
LAT0=(S+N)/2; KX=111320*np.cos(np.radians(LAT0)); KY=111070
PW,PH=1028,1222     # cells square in degrees (3.6e-6): the server widens the bbox otherwise, which shifts the grid
FT=0.3048006096
def grid(kind):
    """One LiDAR grid over the site, in metres NAVD88, cached in private/."""
    f=f'private/{kind}.tif'
    if not os.path.exists(f):
        q=urllib.parse.urlencode(dict(bbox=f'{W},{S},{E},{N}',bboxSR=4326,imageSR=4326,size=f'{PW},{PH}',format='tiff',pixelType='F32',f='image'))
        open(f,'wb').write(urllib.request.urlopen(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{kind}_2022/ImageServer/exportImage?{q}',timeout=120).read())
    a=np.array(Image.open(f)).astype(float); a[(a<400)|(a>1200)]=np.nan
    return a*FT
dsm,dtm=grid('DSM'),grid('DTM')
KEEP={209884667:('S-01','2731-2759 N Leavitt / 2041-2049 W Diversey','renovate',3,71),209884866:('S-02','2750-2768 N Hoyne / 2029-2035 W Diversey','renovate',3,49),
 209883807:('S-04','2633-2667 N Hoyne','renovate',2,18),209883481:('S-05','2601-2631 N Hoyne','renovate',2,16),
 209883428:('S-06','2600-2618 N Hoyne','renovate',3,40),209883993:('S-07','2628-2662 N Hoyne','renovate',2,16),209884098:('S-08','2664-2704 N Hoyne','renovate',3,40),
 209883612:('','2620-2626 N Hoyne','demolish',None,None),209884242:('','2706-2740 N Hoyne','demolish',None,None),209884810:('','2742-2748 N Hoyne','demolish',None,None),
 209883435:('Powerhouse','2567 N Hoyne','related, not in the housing project',None,None)}
out=[]
h=np.clip((dsm-np.nanmedian(dtm))/22*255,0,255); im=Image.fromarray(np.nan_to_num(h).astype('uint8')).convert('RGB'); d=ImageDraw.Draw(im)
for e in json.load(open('private/osm.json'))['elements']:
    if e['id'] not in KEEP: continue
    c,addr,plan,st,un=KEEP[e['id']]; g=e['geometry']
    px=[((p['lon']-W)/(E-W)*PW,(N-p['lat'])/(N-S)*PH) for p in g]
    m=Image.new('L',(PW,PH)); ImageDraw.Draw(m).polygon(px,fill=1); m=np.array(m).astype(bool)
    big=Image.new('L',(PW,PH)); ImageDraw.Draw(big).line(px+px[:2],fill=1,width=16); ring=np.array(big).astype(bool)&~m
    gr=np.nanmedian(dtm[ring]); v=dsm[m]-gr; v=v[~np.isnan(v)]
    x=[(p['lon']-g[0]['lon'])*KX for p in g]; y=[(p['lat']-g[0]['lat'])*KY for p in g]
    area=abs(sum(x[i]*y[i+1]-x[i+1]*y[i] for i in range(len(x)-1)))/2
    hist,ed=np.histogram(v[v>2.5],bins=np.arange(2.5,26,.5))
    top=[(round(float(ed[i]),1),round(float(hist[i]/len(v)),2)) for i in np.argsort(-hist)[:7]]
    out.append(dict(building=c,osm_way=e['id'],osm_address=e['tags'].get('addr:housenumber'),address=addr,plan=plan,storeys=st,units=un,area_m2=round(area),
      ground_navd88_m=round(float(gr),2),height_pct_m={str(p):round(float(np.percentile(v,p)),2) for p in (10,25,50,75,90,99)},max_m=round(float(v.max()),2),
      height_bins=sorted(top),footprint_lonlat=[[p['lon'],p['lat']] for p in g]))
    d.line(px,fill=(255,200,0)); d.text((px[0][0],px[0][1]),c or 'X',fill=(0,255,255))
im.save('refs/lidar-height-2022.png')
json.dump(dict(source='OSM building ways; ISGS IL_Cook DSM/DTM 2022; heights in metres above ground next to the walls',buildings=out),open('refs/measurements.json','w'),indent=1)
for o in out: print(o['building'] or 'X',o['osm_way'],o['osm_address'],o['plan'][:8],o['area_m2'],o['ground_navd88_m'],o['height_pct_m'],o['max_m'],o['height_bins'])

# --- Raised parts: connected patches of roof in the taller levels, per kept building -------------------------------
def patches(mask,least):
    """Connected groups of cells (4-way flood fill) of at least `least` cells, as pixel lists."""
    seen=np.zeros_like(mask); res=[]
    for r,c in zip(*np.where(mask)):
        if seen[r,c]: continue
        st=[(r,c)]; seen[r,c]=True; got=[]
        while st:
            a,b=st.pop(); got.append((a,b))
            for i,j in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                if 0<=i<mask.shape[0] and 0<=j<mask.shape[1] and mask[i,j] and not seen[i,j]: seen[i,j]=True; st.append((i,j))
        if len(got)>=least: res.append(np.array(got))
    return res
CY=(N-S)/PH*KY; CX=(E-W)/PW*KX
for o in out:
    if o['plan']!='renovate': continue
    m=Image.new('L',(PW,PH)); ImageDraw.Draw(m).polygon([((x-W)/(E-W)*PW,(N-y)/(N-S)*PH) for x,y in o['footprint_lonlat']],fill=1)
    hh=np.where(np.array(m)==1,dsm-o['ground_navd88_m'],0); o['raised_parts']=[]
    main=o['height_pct_m']['50']
    for g in patches((hh>main+1.2)&(hh<main+4.2),40):
        a=len(g)*CX*CY; r0,c0=g.min(0); r1,c1=g.max(0)
        o['raised_parts'].append(dict(centre=[round(W+(g[:,1].mean()+.5)*(E-W)/PW,6),round(N-(g[:,0].mean()+.5)*(N-S)/PH,6)],
            area_m2=round(a,1),ew_m=round((c1-c0+1)*CX,1),ns_m=round((r1-r0+1)*CY,1),height_m=round(float(np.median(hh[g[:,0],g[:,1]])),2)))
# --- New building S-102, traced by eye from the City's site plan (PD 1315, Feb. 2025, exhibit 5) ------------------
# Pixels on the sheet at 110 dpi (1 in = 100 ft, so 1.086 px = 1 ft): +px is south, +py is west. Anchored on S-02's
# north wall (px 297) and its east wall on Hoyne (py 350). Good to about 1 m.
s02=[o for o in out if o['building']=='S-02'][0]['footprint_lonlat']; top=max(p[1] for p in s02); east=max(p[0] for p in s02)
PX=.3048/1.086
# Redone from an enlarged exhibit 5 and exhibits 5A-5D: the south wall between the elevator tower and the west end stands back 2.5-4 m.
new=[[-87.6797009, 41.9314024], [-87.6792795, 41.9314024], [-87.6792795, 41.9315343], [-87.6791467, 41.9315343], [-87.6791467, 41.9315165], [-87.6790839, 41.9315165], [-87.6790839, 41.9313283], [-87.6789885, 41.9313283], [-87.6789885, 41.9312497], [-87.6790609, 41.9312497], [-87.6790609, 41.9312015], [-87.6791539, 41.9312015], [-87.6791539, 41.9312376], [-87.6795838, 41.9312376], [-87.6795838, 41.9312154], [-87.6797009, 41.9312154]]
lv=dict(ground=0,level2=14+1/12,level3=23.75,level4=33+5/12,level5=43+1/12,roof_slab=52.75,label_top_of_brick_at_parapet_or_overrun=59+7/12)
json.dump(dict(source='OSM building ways; ISGS IL_Cook DSM/DTM 2022; City of Chicago PD 1315 (Feb. 6, 2025), exhibits 5 and 5A-5D; heights in metres above ground next to the walls',
  buildings=out,new_building=dict(name='S-102',address='2740 N Hoyne',storeys=5,units=59,levels_m={k:round(v*.3048,2) for k,v in lv.items()},
  footprint_traced_lonlat=new,footprint_accuracy_m=1)),open('refs/measurements.json','w'),indent=1)
d.line([((x-W)/(E-W)*PW,(N-y)/(N-S)*PH) for x,y in new+new[:1]],fill=(255,0,90),width=2); im.save('refs/lidar-height-2022.png')
for o in out:
    if 'raised_parts' in o: print(o['building'],[(q['area_m2'],q['ew_m'],q['ns_m'],q['height_m']) for q in o['raised_parts']])
print('S-102',new,lv)
