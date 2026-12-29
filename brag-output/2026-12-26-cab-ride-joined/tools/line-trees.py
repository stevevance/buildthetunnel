# The trees beside the Union Pacific North from Clybourn to Davis St as they stood in Cook County's 2022 LiDAR (ISGS, IL_Cook_DSM_2022 and DTM):
# crowns within 100 m of the line, for both films (assets/line-trees.js in each). Star:Line, 2026-12-28: the line looked bare beside the Metra Electric's.
#   uv run --no-project --with numpy --with pillow --with scipy python tools/line-trees.py
# needs the Rogers Park film's cache/up-line.json (PARAMS='joined&size=1280x720' node tools/stills.mjs /tmp/x info:upLine).
# Each tree: [x, z, height above the street m, crown radius m, 0..1]. Where and how tall are measured; the crown's size is a rule of thumb, the kind made up.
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
px=lambda q:np.c_[(ft(q)[:,0]-i0*T)/F,(j1*T-ft(q)[:,1])/F]
im=Image.new('1',(W,H));dr=ImageDraw.Draw(im);box=(0,0,W,H)
for p in ev['b']+rp['b']:
    q=px(p)
    if len(q)>2 and q[:,0].max()>0 and q[:,0].min()<W and q[:,1].max()>0 and q[:,1].min()<H:dr.polygon([tuple(v) for v in q],fill=1)
roof=nd.binary_dilation(np.array(im),iterations=3)                       # 1.8 m round every building
im=Image.new('1',(W,H));dr=ImageDraw.Draw(im)
for w,p in ev['r']+rp['r']:
    q=px(p)
    if q[:,0].max()>0 and q[:,0].min()<W and q[:,1].max()>0 and q[:,1].min()<H:dr.line([tuple(v) for v in q],fill=1,width=max(1,int((w+1.2)/M/F)))
def lines(ls,m):
    for q in ls:q=px(q);dr.line([tuple(v) for v in q],fill=1,width=int(2*m/M/F))
lines([[(a[0],a[2]) for a in c] for c in ev['cta']],6);lines([[((lo-O[0])*KX,(O[1]-la)*KZ) for lo,la in c] for c in rp['brown']],7)
no=np.array(im)|roof
im=Image.new('1',(W,H));dr=ImageDraw.Draw(im);lines([L],REACH);strip=np.array(im);im=Image.new('1',(W,H));dr=ImageDraw.Draw(im);lines([L],9.5);strip&=~np.array(im)
have=np.isfinite(dsm)&np.isfinite(dtm);d0=np.where(have,dsm-dtm,0)*M;g=np.where(np.isfinite(dtm),dtm,np.nanmedian(dtm))
# the street's level: the low part of the bare earth round about (the embankment stands on it)
c=20;low=nd.percentile_filter(g[::c,::c],20,size=11);street=np.kron(nd.gaussian_filter(low,2),np.ones((c,c)))[:H,:W]
rough=np.sqrt(np.maximum(nd.uniform_filter(d0**2,5)-nd.uniform_filter(d0,5)**2,0));s=nd.gaussian_filter(np.minimum(d0,26),1.3)
peak=(s==nd.maximum_filter(s,footprint=np.hypot(*np.ogrid[-5:6,-5:6])<5.2))&(s>2.6)&strip&~no&(nd.median_filter(rough,5)>0.6)
ys,xs=np.nonzero(peak);xy=back(np.c_[i0*T+(xs+.5)*F,j1*T-(ys+.5)*F]);top=nd.maximum_filter(np.minimum(d0,24),5)[ys,xs]+((g-street)*M)[ys,xs].clip(0,8);bare=((g-street)*M)[ys,xs]
o=np.argsort(-top);keep=[];cell={}
from scipy.spatial import cKDTree
KT=cKDTree(L)
for i in o:
    x,z=xy[i];h=float(top[i]);r=min(5.2,max(2.0,1.0+0.3*(h-max(0,bare[i]))));dist=KT.query((x,z))[0];r=min(r,dist-6.5)
    if r<1.4 or h<4:continue
    k=(int(x//6),int(z//6))
    if any(math.hypot(a-x,b-z)<0.5*(r+e) for u in(-1,0,1) for v in(-1,0,1) for a,b,e in cell.get((k[0]+u,k[1]+v),[])):continue
    cell.setdefault(k,[]).append((x,z,r));n=math.sin(x*12.9898+z*78.233)*43758.5453
    keep.append([round(x,1),round(z,1),round(min(h,24),1),round(r,1),round(n-math.floor(n),3)])
keep.sort(key=lambda t:-t[1]);D=np.array([KT.query(t[:2])[0] for t in keep])
print(len(keep),'trees;',{m:int((D<m).sum()) for m in(15,20,30,45,100)},'within m; height quartiles',np.percentile([t[2] for t in keep],[25,50,75]),'no survey',round(float((strip&~have).sum()/strip.sum()),3))
out='// Written by brag-output/2026-12-26-cab-ride-joined/tools/line-trees.py from Cook County\'s 2022 LiDAR (ISGS).\nexport default '+json.dumps(keep,separators=(',',':'))+';\n'
for R in(RP,EV):open(R+'/assets/line-trees.js','w').write(out)
