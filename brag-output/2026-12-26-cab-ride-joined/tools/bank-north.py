# The shape of the UP North's embankment from the river to Howard/Clark, measured from Cook County's 2022 LiDAR bare earth (ISGS, IL_Cook_DTM_2022):
# for the Rogers Park film (assets/bank-north.js). Steven, 2026-12-28: "I thought the embankment had more vertical walls than this": it has, on the
# west side above all (checked against Apple's Look Around, looked at only).
#   uv run --no-project --with numpy --with pillow --with scipy python tools/bank-north.py
# Needs the Rogers Park film's cache/up-line.json, as tools/line-trees.py does. Every 5 m, each side: how far out from the middle of our two tracks
# the ground has fallen by each share (FR) of the way to the street. Anything steeper than earth stands (about 0.85 to 1: railway fill is laid at 0.67) is a wall, and made upright.
import json,math,os,io,subprocess,urllib.parse,sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
from scipy import ndimage as nd
J=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));RP=J+'/../2026-11-24-cab-ride-hyde-rogers';EV=J+'/../2026-12-26-cab-ride-evanston';C=RP+'/cache/refine/'
src=open(RP+'/tools/refine-buildings.py').read();exec(src[src.index('O=(')if 0 else src.index('def sp('):src.index('ll=lambda')])
O=(-87.620063,41.863968);KX=111320*math.cos(math.radians(O[1]));KZ=111070;T=1000;PX=500;F=T/PX;M=0.3048006;REACH=100
node=lambda js:json.loads(subprocess.run(['node','--input-type=module','-e',js],capture_output=True,check=True).stdout)
ev=node(f"import d from '{EV}/assets/data.js';process.stdout.write(JSON.stringify({{w:d.w,cta:d.cta,b:d.buildings.map(b=>b.p),r:d.roads.filter(r=>!/foot|path|cycle|steps|pedes/.test(r.k)).map(r=>[r.w,r.p])}}))")
rp=node(f"const o={{b:[],r:[]}};for(const f of ['city-wide','city-corridor'])for(const m of [(await import('{RP}/assets/'+f+'.js')).default]){{o.b.push(...m.buildings.map(b=>b.p));o.r.push(...m.roads.map(r=>[r.w,r.p]))}};const t=await import('{RP}/assets/tracks.js');o.brown=[...t.BROWN_LINE,...t.BROWN_ADDISON];process.stdout.write(JSON.stringify(o))")
L=[(q[1],q[2]) for q in json.load(open(RP+'/cache/up-line.json'))['upLine']['line']];z1=L[-1][1];L+=[(q[0]+2.1,q[2]) for q in ev['w'][::4] if q[2]<z1-2]
L=np.array(L);P0=np.array(sp(O[0],O[1]))
def grid(x,z):x=np.asarray(x,float);z=np.asarray(z,float);return x,z
# local metres to State Plane feet: an affine fit good to a few cm over this strip
S=L[::40];A=np.c_[S,np.ones(len(S))];Y=np.array([sp(O[0]+x/KX,O[1]-z/KZ) for x,z in S]);A=np.r_[A,np.c_[S+[200,0],np.ones(len(S))]];Y=np.r_[Y,[sp(O[0]+(x+200)/KX,O[1]-z/KZ) for x,z in S]]
K=np.linalg.lstsq(A,Y,rcond=None)[0];print('fit, worst ft',abs(A@K-Y).max());Ki=np.linalg.inv(K[:2])
ft=lambda q:np.asarray(q,float).reshape(-1,2)@K[:2]+K[2];back=lambda q:(np.asarray(q)-K[2])@Ki
LF=ft(L);tiles=sorted({(int((x+a)//T),int((y+b)//T)) for x,y in LF for a in(-330,0,330) for b in(-330,0,330)})
def get(k,t):
    fn=C+'%s_%d_%d.npy'%(k,*t)
    if os.path.exists(fn):return np.load(fn)
    i,j=t;u=f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{k}_2022/ImageServer/exportImage?'+urllib.parse.urlencode(dict(bbox=f'{i*T},{j*T},{(i+1)*T},{(j+1)*T}',bboxSR=3435,imageSR=3435,size=f'{PX},{PX}',f='image',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation'))
    for _ in range(4):
        try:
            a=np.array(Image.open(io.BytesIO(subprocess.run(['/usr/bin/curl','-sSf','-m','90',u],check=True,capture_output=True).stdout))).astype('f4');a[(a<-1000)|(a>1e5)]=np.nan;np.save(fn,a);return a
        except Exception as e:err=str(e)[:90]
    print('failed',k,t,err);return None
with ThreadPoolExecutor(6) as ex:res=dict(zip([(k,t) for t in tiles for k in('DSM','DTM')],ex.map(lambda a:get(*a),[(k,t) for t in tiles for k in('DSM','DTM')])))
i0=min(t[0] for t in tiles);i1=max(t[0] for t in tiles)+1;j0=min(t[1] for t in tiles);j1=max(t[1] for t in tiles)+1;W,H=(i1-i0)*PX,(j1-j0)*PX;print(len(tiles),'tiles',W,H,flush=True)
dsm=np.full((H,W),np.nan,'f4');dtm=dsm.copy()
for (k,(i,j)),a in res.items():
    if a is not None:(dsm if k=='DSM' else dtm)[(j1-1-j)*PX:(j1-j)*PX,(i-i0)*PX:(i-i0+1)*PX]=a

FR=[.06,.15,.3,.45,.6,.75,.92];STEP=5
U=json.load(open(RP+'/cache/up-line.json'))['upLine']['line'];D=np.array([q[0] for q in U]);XZ=np.array([(q[1],q[2]) for q in U])
lat=np.arange(-32,32.01,.25);ds=np.arange(19000,30061,STEP);PR=[]
for d in ds:
    f=np.clip(d,D[0],D[-1]);at=lambda e:np.array([np.interp(e,D,XZ[:,0]),np.interp(e,D,XZ[:,1])]);t=at(f+8)-at(f-8);t/=np.hypot(*t);n=np.array([-t[1],t[0]])
    q=ft(at(f)+lat[:,None]*n);PR.append(nd.map_coordinates(dtm,[(j1*T-q[:,1])/F-.5,(q[:,0]-i0*T)/F-.5],order=1,cval=np.nan)*M)
PR=np.array(PR);top=np.nanmedian(PR[:,abs(lat)<3],axis=1);ref=nd.percentile_filter(np.nan_to_num(top,nan=-999),70,size=41)
good=np.isfinite(top)&(top>ref-1.2);good=nd.binary_erosion(good,iterations=1,border_value=1)   # (not over the streets: the bare earth has no bridges)
out={}
for name,s in(('l',-1),('r',1)):
    m=lat*s>=0;x=(lat*s)[m];o=np.argsort(x);x=x[o];X=np.full((len(ds),len(FR)),np.nan);H=np.full(len(ds),np.nan)
    for i in range(len(ds)):
        if not good[i]:continue
        y=(PR[i][m]-top[i])[o]
        if not np.isfinite(y).all():continue
        h=-np.percentile(y[(x>9)&(x<30)],25)
        if h<1.5:continue
        e=np.minimum.accumulate(y);H[i]=h                                       # (a bank only falls: shrubs and kerbs beyond don't count)
        for k,f in enumerate(FR):
            w=np.nonzero((e<=-f*h)&(x>3.6))[0]
            if len(w):X[i,k]=x[w[0]]
        if np.isnan(X[i]).any():X[i]=np.nan
    ok=np.isfinite(X[:,0]);print(name,ok.sum(),'of',len(ds))
    for k in range(len(FR)):X[:,k]=np.interp(ds,ds[ok],X[ok,k])
    H=np.interp(ds,ds[ok],H[ok]);X=nd.median_filter(X,size=(7,1),mode='nearest');X=nd.uniform_filter1d(X,3,axis=0,mode='nearest');H=nd.median_filter(H,9)
    walls=0
    for i in range(len(ds)):
        st=[(FR[k+1]-FR[k])*H[i]>.85*(X[i,k+1]-X[i,k]) for k in range(len(FR)-1)];k=0
        while k<len(st):
            if not st[k]:k+=1;continue
            j=k
            while j<len(st) and st[j]:j+=1
            c=X[i,k:j+1].mean();X[i,k:j+1]=c+(np.arange(j+1-k)-(j-k)/2)*.03;walls+=(FR[j]-FR[k]);k=j
        X[i]=np.maximum.accumulate(np.maximum(X[i],4.4))
    print(name,'share of the height that is wall: %.0f%%'%(100*walls/len(ds)/(FR[-1]-FR[0])))
    out[name]=[[round(float(v),2) for v in r] for r in X]
open(RP+'/assets/bank-north.js','w').write('// The UP North embankment\'s sides, from Cook County\'s 2022 LiDAR: made by brag-output/2026-12-26-cab-ride-joined/tools/bank-north.py (see there)\nexport default '+json.dumps(dict(d0=int(ds[0]),step=STEP,fr=FR,**out),separators=(',',':'))+';\n')
for a in range(19000,30000,1000):
    i=slice((a-19000)//STEP,(a-18000)//STEP);print(a,'W',np.round(np.median(np.array(out['l'])[i],0),1),'E',np.round(np.median(np.array(out['r'])[i],0),1))
