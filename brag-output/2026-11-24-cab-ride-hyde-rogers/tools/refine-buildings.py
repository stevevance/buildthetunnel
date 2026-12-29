#!/usr/bin/env python3
"""What the public records, the LiDAR and the orthophoto say of every ordinary building within 100 m of our track -> assets/refined.js

    node tools/stills.mjs /tmp/x info:plain > cache/plain.json   (with PARAMS='joined&nocards&size=1280x720'; just the list: [i, metres from our track, d, side, h, outline])
    uv run --no-project --with numpy --with pillow python tools/refine-buildings.py

Heights: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 minus DTM), 2 ft: the 80th percentile inside the outline over the ground's median round it.
Roof: the median color inside the outline on Cook County's 2025 orthophoto. Stories and year: City of Chicago Building Footprints (syp8-uezg).
Class, wall and roof: Cook County Assessor (Parcel Universe nj4t-kc8j and Improvement Characteristics x54s-btds, 2024). cache/ isn't in the repo.
Keyed by the outline's first corner, in whole metres. Each: [height m, stories, year, class, wall (F frame, S stucco, M masonry), pitched roof, roof color, metres from our track].
"""
import json,io,os,sys,math,subprocess,urllib.request,urllib.parse,collections,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=R+'/cache/';O=(-87.620063,41.863968);KX=111320*math.cos(math.radians(O[1]));KZ=111070
AREA=(-4530,-6660,-3630,-5820)                                      # round Elston, Ashland, Armitage and Webster, every building within 260 m of the line
B=[b for b in json.load(open(C+'plain.json')) if b[1]<100 or AREA[0]<b[5][0]<AREA[2] and AREA[1]<b[5][1]<AREA[3]]
# State Plane Illinois East (3435), feet, from longitude and latitude (transverse Mercator, GRS80)
def sp(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=2*f-f*f;k0=0.999975;l0=math.radians(-88-20/60);p0=math.radians(36+40/60);p=math.radians(lat);l=math.radians(lon)
    M=lambda p:a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    ep=e2/(1-e2);N=a/math.sqrt(1-e2*math.sin(p)**2);T=math.tan(p)**2;Q=ep*math.cos(p)**2;A=(l-l0)*math.cos(p)
    x=k0*N*(A+(1-T+Q)*A**3/6+(5-18*T+T*T+72*Q-58*ep)*A**5/120)+300000
    y=k0*(M(p)-M(p0)+N*math.tan(p)*(A*A/2+(5-T+9*Q+4*Q*Q)*A**4/24+(61-58*T+T*T+600*Q-330*ep)*A**6/720));u=3937/1200
    return x*u,y*u
ll=lambda x,z:(O[0]+x/KX,O[1]-z/KZ)
T=1000;PX=500;tiles=set();rings=[]
for b in B:
    q=[sp(*ll(b[5][i],b[5][i+1])) for i in range(0,len(b[5]),2)];rings.append(q)
    xs=[p[0] for p in q];ys=[p[1] for p in q]
    for i in range(int((min(xs)-20)//T),int((max(xs)+20)//T)+1):
        for j in range(int((min(ys)-20)//T),int((max(ys)+20)//T)+1):tiles.add((i,j))
os.makedirs(C+'refine',exist_ok=True)
def get(k,t):
    fn=C+'refine/%s_%d_%d.npy'%(k,*t)
    if os.path.exists(fn):return np.load(fn)
    if k!='ORT' and not UP:return None
    i,j=t;p=dict(bbox=f'{i*T},{j*T},{(i+1)*T},{(j+1)*T}',bboxSR=3435,imageSR=3435,size=f'{PX},{PX}',f='image')
    if k=='ORT':u='https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?'+urllib.parse.urlencode({**p,'format':'jpg'})
    else:u=f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{k}_2022/ImageServer/exportImage?'+urllib.parse.urlencode({**p,'format':'tiff','pixelType':'F32','interpolation':'RSP_BilinearInterpolation'})
    for tr in range(4):
        try:
            raw=subprocess.run(['/usr/bin/curl','-sSf','-m','90',u],check=True,capture_output=True).stdout;im=Image.open(io.BytesIO(raw))
            A=np.array(im.convert('RGB')) if k=='ORT' else np.array(im).astype('f4')
            if k!='ORT':A[(A<-1000)|(A>1e5)]=np.nan
            np.save(fn,A);return A
        except Exception as e:err=str(e)[:80]
    print('failed',k,t,err,file=sys.stderr);return None
# the 1 ft survey of that area, made earlier (exportImage, as below), in the same tiles
if os.path.exists(C+'elston-1ft.npz'):
    Z=np.load(C+'elston-1ft.npz')
    for i,j in tiles:
        c=i*T-int(Z['x0']);r=int(Z['y1'])-(j+1)*T
        if c>=0 and r>=0 and c+T<=Z['DTM'].shape[1] and r+T<=Z['DTM'].shape[0]:
            for k in('DTM','DSM'):
                if not os.path.exists(C+'refine/%s_%d_%d.npy'%(k,i,j)):np.save(C+'refine/%s_%d_%d.npy'%(k,i,j),Z[k][r:r+T:2,c:c+T:2])
# the state's LiDAR server is sometimes down for hours: then the heights are left out (run it again later; what came is kept)
UP=subprocess.run(['/usr/bin/curl','-sf','-m','20','-o','/dev/null','https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer?f=json']).returncode==0;print('LiDAR server',UP,flush=True)
jobs=[(k,t) for t in tiles for k in('ORT','DTM','DSM')];print(len(B),'buildings',len(tiles),'tiles',flush=True)
with ThreadPoolExecutor(6) as ex:res=dict(zip(jobs,ex.map(lambda a:get(*a),jobs)))
def soda(host,ds,sel,where):
    out=[];n=0
    while True:
        u=f'https://{host}/resource/{ds}.json?'+urllib.parse.urlencode({'$select':sel,'$where':where,'$limit':50000,'$offset':n,'$order':':id'});r=json.loads(subprocess.run(['/usr/bin/curl','-sSf','-m','180','--retry','3',u],check=True,capture_output=True).stdout);out+=r;n+=50000
        if len(r)<50000:return out
fn=C+'records.json'
if not os.path.exists(fn):
    # the line in pieces, so each box is small
    boxes=collections.defaultdict(list)
    for b in B:boxes[b[2]//1500].append(b)
    cb=[];pq=[]
    for k,l in boxes.items():
        xs=[v for b in l for v in b[5][::2]];zs=[v for b in l for v in b[5][1::2]];w,n=ll(min(xs),min(zs));e,s=ll(max(xs),max(zs))
        cb+=soda('data.cityofchicago.org','syp8-uezg','the_geom,stories,no_stories,year_built',f"within_box(the_geom,{n},{w},{s},{e})")
        pq+=soda('datacatalog.cookcountyil.gov','nj4t-kc8j','pin,class,lon,lat',f"year='2024' AND lat between {s} and {n} AND lon between {w} and {e}")
    pins=sorted({p['pin'] for p in pq});ch=[]
    def chars(i):return soda('datacatalog.cookcountyil.gov','x54s-btds','pin,char_yrblt,char_ext_wall,char_roof_cnst',"year='2024' AND pin in("+','.join("'%s'"%p for p in pins[i:i+150])+')')
    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(chars,range(0,len(pins),150)):ch+=r
    json.dump(dict(cb=cb,pq=pq,ch=ch),open(fn,'w'))
D=json.load(open(fn));print(len(D['cb']),'footprints',len(D['pq']),'parcels',len(D['ch']),'improvements',flush=True)
def inside(x,z,q):
    c=False;j=len(q)-1
    for i in range(len(q)):
        a,b=q[i];e,f=q[j]
        if (b>z)!=(f>z) and x<(e-a)*(z-b)/(f-b)+a:c=not c
        j=i
    return c
grid=lambda:collections.defaultdict(list);G=grid();P=grid()
xy=lambda lo,la:((lo-O[0])*KX,(O[1]-la)*KZ)
for r in D['cb']:
    q=[xy(*p) for p in r['the_geom']['coordinates'][0][0]];xs=[p[0] for p in q];zs=[p[1] for p in q];x=(min(xs)+max(xs))/2;z=(min(zs)+max(zs))/2;G[int(x//30),int(z//30)].append((x,z,(max(xs)-min(xs))*(max(zs)-min(zs)),r))
for p in D['pq']:
    if p.get('lon'):x,z=xy(float(p['lon']),float(p['lat']));P[int(x//30),int(z//30)].append((x,z,p))
H={c['pin']:c for c in D['ch']};out=[]
for b,q in zip(B,rings):
    xs=[p[0] for p in q];ys=[p[1] for p in q];i0=int((min(xs)-20)//T);i1=int((max(xs)+20)//T);j0=int((min(ys)-20)//T);j1=int((max(ys)+20)//T)
    def mos(k):
        rows=[]
        for j in range(j1,j0-1,-1):
            r=[res.get((k,(i,j))) for i in range(i0,i1+1)];r=[a if a is not None else np.full((PX,PX)+((3,) if k=='ORT' else ()),np.nan) for a in r];rows.append(np.concatenate(r,1))
        return np.concatenate(rows,0)
    g,h,o=mos('DTM'),mos('DSM'),mos('ORT').astype('f4');s=T/PX;f=[((x-i0*T)/s,((j1+1)*T-y)/s) for x,y in q]
    m=Image.new('1',(g.shape[1],g.shape[0]));ImageDraw.Draw(m).polygon(f,fill=1);m=np.array(m)
    r0=max(0,int(min(p[1] for p in f))-8);r1=int(max(p[1] for p in f))+9;c0=max(0,int(min(p[0] for p in f))-8);c1=int(max(p[0] for p in f))+9
    m=m[r0:r1,c0:c1];g=g[r0:r1,c0:c1];h=h[r0:r1,c0:c1];o=o[r0:r1,c0:c1]
    if m.sum()<4:continue
    if not np.isfinite(g).any() or not np.isfinite(h[m]).any():gr=0;h=np.zeros_like(h)
    else:gr=np.nanpercentile(g,20)
    ht=(np.nanpercentile(h[m],60)-gr)*.3048;hi=(np.nanpercentile(h[m],90)-gr)*.3048
    if not ht>1.5:ht=0                                              # gone, or built since 2022: the film's own height stays
    rc=np.nanmedian(o[m],0);col='%02x%02x%02x'%tuple(int(v) for v in rc) if np.isfinite(rc).all() else ''
    Q=list(zip(b[5][::2],b[5][1::2]));x0=min(p[0] for p in Q);x1=max(p[0] for p in Q);z0=min(p[1] for p in Q);z1=max(p[1] for p in Q)
    cell=lambda M:[v for i in range(int(x0//30),int(x1//30)+1) for j in range(int(z0//30),int(z1//30)+1) for v in M[i,j]]
    cs=sorted((c for c in cell(G) if inside(c[0],c[1],Q)),key=lambda c:-c[2]);c=cs[0][3] if cs else {};p=next((p for x,z,p in cell(P) if inside(x,z,Q)),None);k=H.get(p['pin'],{}) if p else {}
    num=lambda v:int(float(v or 0));st=max(num(c.get('stories')),num(c.get('no_stories')));w=k.get('char_ext_wall') or ''
    out.append((f'{round(b[5][0])},{round(b[5][1])}',[round(float(ht),1),st,num(c.get('year_built')) or num(k.get('char_yrblt')),(p or {}).get('class') or '','F' if w=='Frame' else 'S' if w=='Stucco' else 'M' if w else '',1 if 'Shingle' in (k.get('char_roof_cnst') or '') else 0,col,b[1]],b,round(hi,1)))
open(R+'/assets/refined.js','w').write('// Written by tools/refine-buildings.py: the buildings within 100 m of our track, by the first corner of the outline: [height m, stories, year, Assessor class, wall, pitched roof, roof color].\n// ISGS / Cook County 2022 LiDAR and 2025 orthophoto, City of Chicago, Cook County Assessor (public).\nexport const REFINED = {\n'+',\n'.join('  "%s": %s'%(k,json.dumps(v,separators=(',',':'))) for k,v,_,_ in out)+'\n};\n')
d=[v[0]-b[4] for _,v,b,_ in out if v[0]];print(len(out),'written; height known',len(d),'median change',round(float(np.median(d)),1),'over 3 m off:',sum(abs(x)>3 for x in d),'stories',sum(v[1]>0 for _,v,_,_ in out),'class',sum(v[3]!='' for _,v,_,_ in out))
