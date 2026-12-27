# Builds assets/data.js for the Howard St to Davis St cab ride: tracks, buildings, streets, parks, water, trees and platforms, in local
# metres (x east, z south) from the Rogers Park film's origin.
#   uv run --no-project --with numpy --with scipy --with pillow python tools/build-data.py
# Reads cache/*.json (OpenStreetMap, through the Chicago Cityscape CLI's Overpass client; the queries are cache/*.ql) and cache/lidar.npz
# (Cook County's 2022 LiDAR, tools/fetch-lidar.py). The film's ground is flat: heights are above the ground beside them.
# (c) OpenStreetMap contributors.
import json,math,os,collections
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=ROOT+'/cache/'
O=(-87.620063,41.863968);KX=111320*math.cos(math.radians(O[1]));KZ=111070
P=lambda g:((g['lon']-O[0])*KX,(O[1]-g['lat'])*KZ);T=lambda e:e.get('tags',{})
A=json.load(open(C+'rail-buildings.json'))['elements'];S=json.load(open(C+'streets.json'))['elements'];K=json.load(open(C+'lake.json'))['elements']
S=[e for e in S if e['type']!='relation']+json.load(open(C+'relations.json'))['elements']
def sp(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);k=0.999975;l0=math.radians(-88-20/60);p0=math.radians(36+40/60)
    M=lambda p:a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    p=math.radians(lat);l=math.radians(lon);n=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;q=(l-l0)*math.cos(p)
    x=k*n*(q+(1-t+c)*q**3/6+(5-18*t+t*t+72*c-58*ep)*q**5/120)+300000
    y=k*(M(p)-M(p0)+n*math.tan(p)*(q*q/2+(5-t+9*c+4*c*c)*q**4/24+(61-58*t+t*t)*q**6/720))
    return x*3937/1200,y*3937/1200
q=np.load(C+'lidar.npz');L=dict(DTM=q['DTM'],DSM=q['DSM'],x0=float(q['x0']),y1=float(q['y1']),R=float(q['R']))
def lid(k,x,z):
    X,Y=sp(O[0]+x/KX,O[1]-z/KZ);c=int((X-L['x0'])/L['R']);r=int((L['y1']-Y)/L['R']);G=L[k]
    return float(G[r,c])*.3048006 if 0<=r<G.shape[0] and 0<=c<G.shape[1] else float('nan')
def resample(p,step):
    d=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(np.array(p),axis=0).T))]);n=max(1,int(d[-1]/step));x=np.linspace(0,d[-1],n+1);p=np.array(p);return np.stack([np.interp(x,d,p[:,0]),np.interp(x,d,p[:,1])],1)
def smooth(a,k,times=2):
    for _ in range(times):
        w=np.ones(2*k+1)/(2*k+1);pad=np.concatenate([a[:1]*2-a[k:0:-1],a,a[-1:]*2-a[-2:-k-2:-1]]);a=np.stack([np.convolve(pad[:,i],w,'valid') for i in range(a.shape[1])],1)
    return a
def chains(E):                               # ways joined end to end
    segs=[[P(v) for v in e['geometry']] for e in E];out=[]
    while segs:
        c=segs.pop(0);go=True
        while go:
            go=False
            for i,s in enumerate(segs):
                if math.dist(c[-1],s[0])<.3:c=c+s[1:]
                elif math.dist(c[-1],s[-1])<.3:c=c+s[::-1][1:]
                elif math.dist(c[0],s[-1])<.3:c=s[:-1]+c
                elif math.dist(c[0],s[0])<.3:c=s[::-1][:-1]+c
                else:continue
                segs.pop(i);go=True;break
        out.append(c)
    return out
def south_north(c,z0,z1):                    # running north, between z0 (south) and z1
    c=c if c[0][1]>c[-1][1] else c[::-1];c=resample(c,2.0);return c[(c[:,1]<z0)&(c[:,1]>z1)]
Z0,Z1=-16120,-22900
up=[south_north(c,Z0,Z1) for c in sorted(chains([e for e in A if T(e).get('name')=='UP Kenosha Subdivision']),key=lambda c:-len(c))[:2]]
print('UP North',[(len(u),u[0].round(),u[-1].round()) for u in up])
up.sort(key=lambda u:float(np.interp(18000,-u[:,1],u[:,0])));RW,RE=up                                    # RW the west track, ours; RE the east, as OpenStreetMap has them: straight pieces with small corners, and offsets at bridges
def fair(p,wave=520,stiff=None):            # the smoothest line near p: a fit that resists changes of curvature, so nothing shorter than a railroad's own curves is left
    from scipy.sparse import diags,identity
    from scipy.sparse.linalg import spsolve
    p=resample(p,2.0);n=len(p);w=np.ones(n) if stiff is None else stiff(p);D=identity(n,format='csc')
    for _ in range(3):m=D.shape[0];D=diags([-np.ones(m-1),np.ones(m-1)],[0,1],shape=(m-1,m))@D
    A_=diags(w)+(wave/(4*math.pi))**6*(D.T@D);return np.stack([spsolve(A_.tocsc(),w*p[:,i]) for i in(0,1)],1)
def off(line,p):                             # metres to the right of line
    d=np.hypot(line[:,0]-p[0],line[:,1]-p[1]);i=min(max(int(d.argmin()),1),len(line)-2);t=line[i+1]-line[i-1];t=t/np.hypot(*t);return float(-(p[0]-line[i][0])*t[1]+(p[1]-line[i][1])*t[0]),i
W=resample(fair(RW,stiff=lambda p:np.where((p[:,1]>-17290)&(p[:,1]<-17120),12.0,1.0)),2.0)   # (held closer at Howard/Clark, where the station's model stands on OpenStreetMap's line)
g=np.array([off(W,p)[0] for p in RE]);j=np.array([off(W,p)[1] for p in RE]);k=np.argsort(j,kind='stable');g=np.interp(np.arange(len(W)),j[k],g[k]);g=smooth(g[:,None],90,2)[:,0]
t=np.gradient(W,axis=0);t/=np.hypot(t[:,0],t[:,1])[:,None];E=resample(np.stack([W[:,0]-t[:,1]*g,W[:,1]+t[:,0]*g],1),2.0)      # the east track runs beside it
dv=np.array([abs(off(W,p)[0]) for p in RW[5:-5]]);print('moved from OpenStreetMap: ours median %.2f, 95%% %.2f, most %.2f m; at Howard/Clark %.2f; tracks %.2f to %.2f m apart'%(np.median(dv),np.percentile(dv,95),dv.max(),max(abs(off(W,p)[0]) for p in RW if -17290<p[1]<-17150),g.min(),g.max()))
cta=[south_north(c,-16120,Z1) for c in chains([e for e in A if T(e).get('railway')=='subway' and T(e).get('name') in('Evanston Branch','CTA Evanston Branch','North Side Main Line',None) and not T(e).get('service')])];cta=[smooth(c,4) for c in cta if len(c)>60]
print('CTA',[(len(c),c[0].round(),c[-1].round()) for c in cta])
cum=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(W,axis=0).T))])
def near(line,p):
    d=np.hypot(line[:,0]-p[0],line[:,1]-p[1]);i=int(d.argmin());return float(d[i]),i
def height(line):                            # the bed above the ground beside it; a dip is a street under a bridge
    o=[];g=[]
    for x,z in line[::3]:
        o.append(np.nanmedian([lid('DTM',x+a,z+b) for a in(-1,0,1) for b in(-1,0,1)]))
        g.append(np.nanpercentile([lid('DTM',x+r*math.cos(a),z+r*math.sin(a)) for r in(30,45,60) for a in np.linspace(0,2*math.pi,12,endpoint=False)],35))
    o=np.array(o);g=smooth(np.array(g)[:,None],12,2)[:,0];n=len(o);m=np.array([np.nanpercentile(o[max(0,i-14):i+15],70) for i in range(n)]);ok=o>m-.8
    brk=~ok;o=np.interp(np.arange(n),np.arange(n)[ok],o[ok]);h=smooth((o-g+.2)[:,None],22,3)[:,0]
    return np.interp(np.arange(len(line)),np.arange(n)*3,np.maximum(h,.2)),np.repeat(brk,3)[:len(line)]
yW,bW=height(W);yE=np.array([yW[near(W,p)[1]] for p in E]);hc=[height(c) for c in cta]
print('ours every 200 m',[(int(cum[i]),round(float(yW[i]),1)) for i in range(0,len(W),100)]);print('CTA',[[round(float(v),1) for v in h[0][::150]] for h in hc])
way={e['id']:e for e in A if e['type']=='way'}
def spans(line,ways,raw=None):               # OSM's bridges, metres along the line (raw: OSM's own line, before it was faired)
    c=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(line,axis=0).T))]);o=[]
    for e in ways:
        if not T(e).get('bridge'):continue
        g=[near(line,P(v)) for v in e['geometry']]
        if max(near(line if raw is None else raw,P(v))[0] for v in e['geometry'])<1.6:o.append([round(float(min(c[i] for _,i in g)),1),round(float(max(c[i] for _,i in g)),1)])
    return sorted(o)
UPW=[e for e in A if T(e).get('name')=='UP Kenosha Subdivision'];SUB=[e for e in A if T(e).get('railway')=='subway']
line=lambda a,y:[[round(float(p[0]),4),round(float(v),4),round(float(p[1]),4)] for p,v in zip(a,y)]      # (to the centimeter isn't enough: at 8 times speed the camera shook)
def ring(g):
    r=[P(v) for v in g]
    if len(r)>3 and math.dist(r[0],r[-1])<.05:r=r[:-1]
    a=sum(p[0]*v[1]-v[0]*p[1] for p,v in zip(r,r[1:]+r[:1]))/2;return (r if a>0 else r[::-1]),abs(a)
def inside(p,r):
    k=False;j=len(r)-1
    for i in range(len(r)):
        if (r[i][1]>p[1])!=(r[j][1]>p[1]) and p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0]:k=not k
        j=i
    return k
def grid(r,s):
    xs=[p[0] for p in r];zs=[p[1] for p in r];return [(x,z) for x in np.arange(min(xs)+s/2,max(xs),s) for z in np.arange(min(zs)+s/2,max(zs),s) if inside((x,z),r)]
NU=[[P(v) for v in m['geometry']] for e in S if e['id']==2105485 for m in e['members'] if m.get('role')=='outer' and m.get('geometry')];NU=[[p for p in c] for c in chains([dict(geometry=m['geometry']) for e in S if e['id']==2105485 for m in e['members'] if m.get('role')=='outer' and m.get('geometry')])]
num=lambda s:float(''.join(c for c in str(s).split(';')[0] if c in '0123456789.') or 0)
rel=[dict(id=e['id'],type='way',tags=T(e),geometry=m['geometry']) for e in S+A if e['type']=='relation' and 'building' in T(e) for m in e['members'] if m.get('role')=='outer' and m.get('geometry')]
B=[];src=collections.Counter()
for e in A+rel:
    if e['type']!='way' or T(e).get('building','no')=='no':continue
    r,ar=ring(e['geometry'])
    if ar<20 or len(r)<3:continue
    c=(sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r));d,i=near(W,c);nu=any(inside(c,o) for o in NU)
    if not nu and (d>1500 or d>500 and ar<90) and not(c[1]<-20000 and c[1]>-22600 and c[0]>W[i][0] and ar>70):continue
    if not nu and not(Z1<c[1]<Z0):continue
    hs=[lid('DSM',*p) for p in (grid(r,2.4) or [c])];hs=[v for v in hs if v==v];gx=[lid('DTM',p[0]+(p[0]-c[0])*.15,p[1]+(p[1]-c[1])*.15) for p in r];gx=[v for v in gx if v==v];h=0;s='guess';t=T(e)
    if hs and gx:
        h=float(np.percentile(hs,58)-np.median(gx));s='lidar'
        if h<2.2:h=0
    if h<=0 and num(t.get('height',0)):h=num(t['height']);s='height'
    if h<=0 and num(t.get('building:levels',0)):h=num(t['building:levels'])*3.4+1;s='levels'
    if h<=0:h=3.2 if ar<62 else 9;s='guess'
    src[s]+=1;B.append(dict(id=e['id'],p=[round(v,1) for q_ in r for v in q_],h=round(h,1),y=0,d=round(d,1),s=round(float(cum[i])),k=t['building'],lv=int(num(t.get('building:levels',0))),n=t.get('name'),a=round(ar),u=int(nu)))
HW=dict(motorway=14,trunk=13,primary=13,secondary=12,tertiary=10,residential=8.4,unclassified=8.4,service=4.6,primary_link=6,secondary_link=6,pedestrian=4,footway=1.9,path=1.8,cycleway=2.6)
G=[dict(e,tags=dict(T(e),leisure='park')) for e in json.load(open(C+'cemetery.json'))['elements'] if T(e).get('landuse')=='cemetery'];print('cemeteries',[T(e).get('name') for e in G])   # drawn as parks
R=[];PK=[];TR=[]
for e in S+G:
    t=T(e)
    if e['type']=='node':
        x,z=P(e)
        if t.get('natural')=='tree':TR.append([round(x,1),round(z,1)])
        continue
    if e['id'] in(1205149,2105485):continue
    gs=[e['geometry']] if e['type']=='way' else [m['geometry'] for m in e.get('members',[]) if m.get('role')=='outer' and m.get('geometry')]
    for g in gs:
        q_=[P(v) for v in g if v];hw=t.get('highway')
        if len(q_)<2:continue
        dm=min(near(W,v)[0] for v in q_[::max(1,len(q_)//6)]);nu=any(inside(v,o) for v in q_[::max(1,len(q_)//4)] for o in NU);e2=min(v[0] for v in q_)>-5400 and -22600<q_[0][1]<-20000
        if hw in HW and t.get('area')!='yes':
            if t.get('tunnel')=='yes' or dm>(280 if hw in('footway','path','service','pedestrian','cycleway') else 1700) and not nu and not(e2 and hw not in('footway','path','service')):continue
            R.append(dict(p=[round(v,1) for a in q_ for v in a],w=HW[hw],k=hw,n=t.get('name'),o=int(t.get('oneway')=='yes'),b=int(bool(t.get('bridge'))),f=t.get('footway')))
        elif t.get('leisure') or t.get('amenity')=='parking' or t.get('natural') in('beach','water'):
            if len(q_)<4 or dm>2600:continue
            PK.append(dict(p=[round(v,1) for a in q_ for v in a],k='parking' if t.get('amenity')=='parking' else 'beach' if t.get('natural')=='beach' else 'water' if t.get('natural')=='water' else 'pitch' if t.get('leisure') in('pitch','playground') else 'park',n=t.get('name'),id=e['id']))
PF=[]
for e in A:
    if e['type']=='way' and T(e).get('railway')=='platform':
        q_=[P(v) for v in e['geometry']];m=(sum(v[0] for v in q_)/len(q_),sum(v[1] for v in q_)/len(q_));d,i=near(W,m)
        ln=[near(c,m)[0] for c in cta];PF.append(dict(id=e['id'],n=T(e).get('name'),cta=int(min(ln)<d),j=int(np.argmin(ln)),d=round(d,1),s=round(float(cum[i])),p=[round(v,1) for a in q_ for v in a]))
ids=[846602680,33806127,220385692,23295994,35535600,711115264,48363563,48363564];by={e['id']:e for e in K};sh=[]
for i in ids:
    if i not in by:continue
    g=[P(v) for v in by[i]['geometry']];sh+=(g if not sh or math.dist(sh[-1],g[0])<math.dist(sh[-1],g[-1]) else g[::-1])
stops=[('Howard/Clark',42.019245,-87.676962,'Howard St & Clark St'),('Main St',42.0333333,-87.68,'Main St & Chicago Ave'),('Davis St',42.047763,-87.684631,'Davis St & Maple Ave')];ST=[]
for n,la,lo,x in stops:
    p=P(dict(lat=la,lon=lo));d,i=near(W,p);ST.append(dict(name=n,exit=x,d=round(float(cum[i]),1),x=round(p[0],1),z=round(p[1],1)))
D=dict(origin=O,w=line(W,yW),e=line(E,yE),cta=[line(c,h[0]) for c,h in zip(cta,hc)],ctaBridges=[spans(c,SUB) for c in cta],bridges=spans(W,UPW,RW),stops=ST,buildings=B,roads=R,areas=PK,trees=TR,platforms=PF,campus=[[round(v,1) for p in c for v in p] for c in NU],shore=[round(v,1) for p in sh for v in p])
open(ROOT+'/assets/data.js','w').write('// Made by tools/build-data.py. (c) OpenStreetMap contributors; heights: Cook County LiDAR 2022.\nexport default '+json.dumps(D,separators=(',',':'))+';\n')
print('track',round(float(cum[-1])),'stops',[(s['name'],s['d']) for s in ST]);print(len(B),'buildings',dict(src),sum(b['u'] for b in B),'on campus;',len(R),'streets;',len(PK),'areas;',len(TR),'trees')
print('platforms',[(p['id'],p['n'],p['cta'],p['s'],p['d']) for p in PF]);print('bridges',D['bridges']);print('shore',len(sh),[round(v) for v in sh[0]],[round(v) for v in sh[-1]],'campus rings',[len(c) for c in NU],'size',os.path.getsize(ROOT+'/assets/data.js')//1000,'kB')
print('campus tall',sorted([(b['h'],b['n']) for b in B if b['u']],key=lambda v:-v[0])[:14])
import subprocess
from PIL import Image,ImageDraw
k=.28;ox,oz=-7200,-22950;I=Image.new('RGB',(1100,1950),(235,235,228));dr=ImageDraw.Draw(I);f=lambda p:[((p[i]-ox)*k,(p[i+1]-oz)*k) for i in range(0,len(p),2)]
for a in PK:dr.polygon(f(a['p']),fill=dict(park=(190,215,170),water=(120,170,220),beach=(230,215,160),parking=(205,205,205),pitch=(160,200,150))[a['k']])
for r in R:
    if r['k'] not in('footway','path','service'):dr.line(f(r['p']),fill=(255,255,255),width=2)
for b in B:dr.polygon(f(b['p']),fill=(150,90,160) if b['u'] else (140,140,140) if b['h']<20 else (200,80,40))
dr.line(f(D['shore']),fill=(0,60,200),width=3)
for c in D['campus']:dr.line(f(c),fill=(120,0,160),width=2)
for c in D['cta']:dr.line([((p[0]-ox)*k,(p[2]-oz)*k) for p in c],fill=(120,60,20),width=2)
dr.line([((p[0]-ox)*k,(p[2]-oz)*k) for p in D['w']],fill=(220,0,0),width=2)
for s in ST:x,y=(s['x']-ox)*k,(s['z']-oz)*k;dr.ellipse([x-6,y-6,x+6,y+6],fill=(220,0,0))
I.save('/private/tmp/claude-502/s/096196093475/scratchpad/evmap.png')
