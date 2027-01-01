# Makes parts/data.js for northwestern-campus.js: buildings (outline, flat-roof levels or pitched roofs fitted to the LiDAR, roof colors),
# ground areas that never overlap, shore lines and trees.
#   python build-data.py        (numpy, pillow, scipy, scikit-image, shapely)
# Reads ../private/pack/ (tools/site-pack.py) and ../private/osm-campus.json, osm-shore.json (Overpass, queries.ql).
import json,math,sys,os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage.feature import peak_local_max
from skimage import measure
from shapely.geometry import Polygon,LineString,Point,box,MultiPolygon
from shapely.ops import unary_union,polygonize
from shapely import affinity
H=os.path.dirname(os.path.abspath(__file__)); P=H+'/../private/pack/'
lon0,lat0=-87.6755,42.0560; kx=111320*math.cos(math.radians(lat0)); kz=111070; Q=2952/1800; SO=5904/1800
loc=lambda p:((p['lon']-lon0)*kx,(lat0-p['lat'])*kz)
nd=np.load(P+'ndsm.npy'); inv=np.isnan(nd); nd=np.nan_to_num(nd); rgb=np.asarray(Image.open(P+'ortho.jpg').convert('RGB')).astype(float)
osm=json.load(open(H+'/../private/osm-campus.json'))['elements']; shoreE={e['id']:[loc(p) for p in e['geometry']] for e in json.load(open(H+'/../private/osm-shore.json'))['elements'] if e['type']=='way'}
tags={e['id']:e.get('tags',{}) for e in json.load(open(P+'osm.json'))['elements'] if 'tags' in e}
polys=lambda g:[] if g.is_empty else [g] if g.geom_type=='Polygon' else [q for q in getattr(g,'geoms',[]) for q in polys(q)]
R=lambda v:round(float(v),2)
flat=lambda ring:[R(v) for p in list(ring)[:-1] for v in p]
def enc(pg): return [flat(pg.exterior.coords)]+[flat(r.coords) for r in pg.interiors]
# ---- campus boundary
rel=[e for e in osm if e['type']=='relation' and e['id']==2105485][0]
CAMP=unary_union(list(polygonize(unary_union([LineString([loc(p) for p in m['geometry']]) for m in rel['members'] if m['type']=='way' and m['role']=='outer']))))
B=json.load(open(P+'buildings.json'))['buildings']
def stitch(ws):
    ws=[list(w) for w in ws]; out=[]
    while ws:
        w=ws.pop(0); go=True
        while go and w[0]!=w[-1]:
            go=False
            for i,v in enumerate(ws):
                for q in(v,v[::-1]):
                    if q[0]==w[-1]: w+=q[1:]; ws.pop(i); go=True; break
                if go: break
        out.append(w)
    return out
for b in B: b['pg']=Polygon(b['ring']).buffer(0)
for e in json.load(open(H+'/../private/osm-relations.json'))['elements']:      # buildings with courts, which the pack leaves out
    o,n=[unary_union([Polygon(r).buffer(0) for r in stitch([[loc(p) for p in m['geometry']] for m in e['members'] if m['role']==k]) if len(r)>3]) for k in('outer','inner')]
    pg=max([o.difference(n)] if o.geom_type=='Polygon' else o.difference(n).geoms,key=lambda q:q.area); B=[b for b in B if not(pg.buffer(1).contains(Point(b['pg'].representative_point())) and b['pg'].area>.5*pg.area or b['id']==330371517)]
    B.append(dict(id=e['id'],name=e['tags'].get('name'),ring=list(pg.exterior.coords),pg=pg,roof_levels_m=[],lidar_m=dict(p50=10))); tags[e['id']]=e['tags']
U=[b for b in B if CAMP.contains(Point(np.mean([p[0] for p in b['ring'][:-1]]),np.mean([p[1] for p in b['ring'][:-1]])))]
RYAN=42703498; SKIP={RYAN,123307471,768687037}      # Ryan Hall has its own model; the lot is a surface lot; the field house is drawn by hand
HAND={33908928:'hall',214618504:'deering',175187764:'library',466698283:'kellogg',42703497:'dearborn',42703716:'millar'}
BRICK={33908919,33908908,42702425,42702950,42703578,218117034,218117032,42708344,42708322,42708343,42708359,123307480,123307477,42706500,168370535,42708749,42701586,950303732,42702015,33908921,182668876,42702460,913835915,913835914,42703696,42702791,42702433,42703820}
CONC={2199802,4630782,7088849,16505176,275854338,42703541,42703540,42703542,33908935,220670539,275849764,42702830,33908912,275854486,42701585,275854464,1360690300,214630813,165094354,42706556}
GLASS={33908936,53160129,768687038,42702286,275849772,275851101}
GOTH={249758351,249758352,182668630,182668631,249758354,249758350,42703717,42702397,53160487,33908933,33908926,42701676,1360690337}
def wall(b):
    i=b['id']
    if i in BRICK: return 'brick'
    if i in CONC: return 'conc'
    if i in GLASS: return 'modern'
    if i in GOTH: return 'goth'
    k=tags.get(i,{}).get('building'); a=b['pg'].area
    if 'oror' in (b['name'] or '') or 'rat' in (b['name'] or '')[-9:]: return 'goth'
    if k in('dormitory','residential') : return 'goth' if a<560 else 'brick'
    if a<420: return 'house'
    return 'lime'
def sample(x,z):   # heights at points
    i=np.clip(((z+900)*Q).astype(int),0,2951); j=np.clip(((x+900)*Q).astype(int),0,2951); return ndS[i,j]
ndS=ndi.median_filter(nd,5)
def axis(pg):
    c=list(pg.exterior.coords); s=0;t=0
    for a,b in zip(c,c[1:]):
        l=math.hypot(b[0]-a[0],b[1]-a[1]); g=math.atan2(b[1]-a[1],b[0]-a[0])*4; s+=l*math.sin(g); t+=l*math.cos(g)
    return math.atan2(s,t)/4
def color(pg,pitched):
    x0,z0,x1,z1=pg.buffer(-1.2).bounds if not pg.buffer(-1.2).is_empty else pg.bounds
    xs,zs=np.meshgrid(np.arange(x0,x1,1.2),np.arange(z0,z1,1.2)); from shapely import contains_xy
    m=contains_xy(pg,xs,zs); i=np.clip(((zs[m]+900)*SO).astype(int),0,5903); j=np.clip(((xs[m]+900)*SO).astype(int),0,5903)
    if not len(i): return 0x9a9890
    c=np.median(rgb[i,j],0); l=c.mean()
    if pitched:
        if c[0]>c[1]+14: c=np.array([168,104,76])
        else: k=np.clip(l*0.72,78,128); c=np.array([k*0.97,k,k*1.02])
    else:
        c=c*0.5+l*0.5; c=np.array([c[0],c[0]*.5+c[1]*.5-1,c[2]])*min(1,214/max(c.max(),1))
        if l<115: c=np.array([84,86,86])
    c=np.clip(c,0,255).astype(int); return int(c[0])<<16|int(c[1])<<8|int(c[2])
def trace(mask,x0,z0,s):   # mask cells to polygons, edges squared up
    m=np.pad(mask,1); out=[]
    cells=[]
    for r in range(m.shape[0]):
        row=m[r]; d=np.flatnonzero(np.diff(row.astype(int)))
        for a,b in zip(d[::2],d[1::2]): cells.append(box(x0+a*s,z0+(r-1)*s,x0+b*s,z0+r*s))
    for pg in polys(unary_union(cells)):
        def sq(ring):
            c=list(LineString(ring.coords).simplify(1.25*s).coords)[:-1]; n=len(c)
            if n<4: return None
            E=[]
            for i in range(n):
                a,b=c[i],c[(i+1)%n]; dx,dz=abs(b[0]-a[0]),abs(b[1]-a[1]); k='h' if dz<dx*.4 else 'v' if dx<dz*.4 else 'd'
                E.append([k,(a[0]+b[0])/2 if k=='v' else (a[1]+b[1])/2,a,b,math.hypot(dx,dz)])
            M=[]
            for e in E:
                if M and M[-1][0]==e[0] and e[0]!='d': w=M[-1][4]+e[4]; M[-1][1]=(M[-1][1]*M[-1][4]+e[1]*e[4])/w; M[-1][4]=w; M[-1][3]=e[3]
                else: M.append(e)
            if len(M)>1 and M[0][0]==M[-1][0]!='d': e=M.pop(); w=M[0][4]+e[4]; M[0][1]=(M[0][1]*M[0][4]+e[1]*e[4])/w
            o=[]
            for i,e in enumerate(M):
                f=M[i-1]; p=e[2]
                x=e[1] if e[0]=='v' else f[1] if f[0]=='v' else p[0]; z=e[1] if e[0]=='h' else f[1] if f[0]=='h' else p[1]; o.append((x,z))
            return o if len(o)>3 else None
        e=sq(pg.exterior)
        if not e: continue
        g=Polygon(e,[h for h in map(sq,[q for q in pg.interiors if Polygon(q).area>14]) if h and Polygon(h).is_valid])
        if not g.is_valid: g=pg.simplify(s)
        out.append(g)
    return unary_union(out) if out else Polygon()
def rect_largest(m):   # largest rectangle of true cells: r0,c0,r1,c1
    h=np.zeros(m.shape[1],int); best=(0,)
    for r in range(m.shape[0]):
        h=np.where(m[r],h+1,0); st=[]
        for c in range(len(h)+1):
            v=h[c] if c<len(h) else 0; s=c
            while st and st[-1][1]>=v:
                s,t=st.pop(); a=t*(c-s)
                if a>best[0]: best=(a,r-t+1,s,r+1,c)
            st.append((s,v))
    return best
from shapely import contains_xy
OUTB=[];used=[];stat=[]
taken=Polygon()
for b in sorted(U,key=lambda b:b['pg'].area):
    i=b['id']
    if i==1360690300 or i==275854464: pass
    pg=b['pg']
    if i==275851101: continue                                          # same building as the South Campus garage
    if i in SKIP: continue
    g=max(polys(pg.difference(taken)) or [Polygon()],key=lambda q:q.area); taken=taken.union(pg.buffer(0.01))
    g=g.buffer(-0.05,join_style=2).buffer(0.05,join_style=2)
    if g.is_empty or g.area<30: continue
    g=max(polys(g.simplify(0.25)),key=lambda q:q.area)
    th=axis(g); cx,cz=g.centroid.coords[0]; rot=lambda q,a:affinity.rotate(q,a,origin=(cx,cz),use_radians=True)
    L=rot(g,-th); x0,z0,x1,z1=L.bounds; s=1.0; nx,nz=int((x1-x0)/s)+2,int((z1-z0)/s)+2
    X,Z=np.meshgrid(x0+(np.arange(nx)+.5)*s,z0+(np.arange(nz)+.5)*s)
    wx=cx+(X-cx)*math.cos(th)-(Z-cz)*math.sin(th); wz=cz+(X-cx)*math.sin(th)+(Z-cz)*math.cos(th)
    h=sample(wx,wz); ins=contains_xy(L,X,Z); core=contains_xy(L.buffer(-1.3),X,Z)
    if core.sum()<12: core=ins
    gy,gx=np.gradient(ndi.gaussian_filter(h,1)); gr=np.hypot(gx,gy); sl=((gr>.22)&(gr<1.7)&core).sum()/core.sum()
    w=wall(b); a=g.area
    lv=b['roof_levels_m']; topshare=max([q[1] for q in lv],default=0)
    pitched=(sl>.5 and topshare<.36) if a>420 else not(topshare>.5)
    if w=='goth' and a<560: pitched=True
    if i in(42703499,214618520,182668876,214618504,42703696,42703497,42703716,33908928): pitched=False
    if i in(275854338,768687038,275854464,1360690300,33908935,175187764,466698283,275849772): pitched=False
    rec=dict(i=i,w=w,o=enc(g))
    if i in HAND: rec['hand']=HAND[i]
    if not pitched:
        v=np.sort(h[core]); v=v[v>2.2]
        if len(v)<8: v=np.array([3.2]*8)
        # levels: split where the heights leave gaps, weighted by area
        hist,ed=np.histogram(v,np.arange(1.5,45,.5)); hs=ndi.gaussian_filter1d(hist.astype(float),1); pk=[k for k in range(1,len(hs)-1) if hs[k]>=hs[k-1] and hs[k]>hs[k+1] and hs[k]>max(4,.018*len(v))]
        pk.sort(key=lambda k:-hs[k]); K=[]
        for k in pk:
            y=ed[k]+.25
            if all(abs(y-q)>=2.1 for q in K): K.append(y)
        K=sorted(K[:6]) or [float(np.median(v))]
        lab=np.argmin(np.abs(h[...,None]-np.array(K)),-1)
        idx=ndi.distance_transform_edt(~core,return_distances=False,return_indices=True); lab=lab[tuple(idx)]
        for _ in range(2):
            lab=ndi.generic_filter(lab,lambda q:np.bincount(q.astype(int)).argmax(),5,mode='nearest')
        lev=[]
        for n in range(len(K)):
            m=lab>=n
            if n: 
                cl,c=ndi.label(m)
                for q in range(1,c+1):
                    if (cl==q)[ins|True].sum()<14: m=m&(cl!=q)
                cl,c=ndi.label(~m)
                for q in range(1,c+1):
                    if (cl==q).sum()<12: m=m|(cl==q)
            sel=(lab==n)&core; y=float(np.median(h[sel])) if sel.sum()>5 else K[n]
            if n==0: reg=g
            else:
                reg=rot(trace(m,x0,z0,s),th)
                reg=unary_union([q for q in polys(reg.intersection(g).buffer(-.35,join_style=2).buffer(.35,join_style=2)) if q.area>9])
                if reg.symmetric_difference(g).area<.04*a: reg=g
            if polys(reg): lev.append((y,reg))
        # a level equal to the whole outline replaces those under it
        st=max([k for k,(y,r) in enumerate(lev) if r is g] or [0]); lev=lev[st:]
        if len(lev)>1 and lev[0][0]<2.6: lev=lev[1:]
        rec['l']=[[R(y),color(r,False),[enc(q.simplify(.15)) for q in polys(r)]] for y,r in lev]
    else:
        un=ins.copy(); rs=[]; eaves=[]
        while len(rs)<6:
            t=rect_largest(un)
            if t[0]<22: break
            _,r0,c0,r1,c1=t; un[r0:r1,c0:c1]=False
            if min(r1-r0,c1-c0)<4: continue
            best=None
            for ax in(0,1):   # 0: ridge along x
                hw=((r1-r0) if ax==0 else (c1-c0))/2; yy=np.abs((np.arange(r0,r1)+.5)-(r0+r1)/2)/hw if ax==0 else np.abs((np.arange(c0,c1)+.5)-(c0+c1)/2)/hw
                T=np.repeat(yy[:,None],c1-c0,1) if ax==0 else np.repeat(yy[None,:],r1-r0,0); sub=h[r0:r1,c0:c1]; ok=(sub>3)&(T<.9)
                if ok.sum()<8: continue
                A=np.stack([1-T[ok],np.ones(ok.sum())],1); wgt=np.ones(len(A)); y=sub[ok]
                for _ in range(6): co=np.linalg.lstsq(A*wgt[:,None],y*wgt,rcond=None)[0]; e=np.abs(A@co-y); wgt=1/np.sqrt(np.maximum(e,.25))
                err=np.median(e)*(1 if (c1-c0 if ax==0 else r1-r0)>=2*hw*.8 else 1.35)
                if best is None or err<best[0]: best=(err,ax,co[1],co[1]+co[0],hw)
            if not best: continue
            _,ax,ev,rg,hw=best; pit=np.clip((rg-ev)/hw,.35,1.45); mid=(rg+ev)/2; ev=mid-pit*hw/2; rg=mid+pit*hw/2
            if ev<3: rg+=3-ev; ev=3.0
            if ax==0:   # reach into the wing it joins
                while c0>0 and ins[r0:r1,c0-1].mean()>.8 and rs and (c1-c0)<60: c0-=1
                while c1<nx and ins[r0:r1,c1].mean()>.8 and rs and (c1-c0)<60: c1+=1
            else:
                while r0>0 and ins[r0-1,c0:c1].mean()>.8 and rs and (r1-r0)<60: r0-=1
                while r1<nz and ins[r1,c0:c1].mean()>.8 and rs and (r1-r0)<60: r1+=1
            # hipped ends: lower than the ridge near the end
            def end(q): 
                p=h[(r0+r1)//2-1:(r0+r1)//2+1,q] if ax==0 else h[q,(c0+c1)//2-1:(c0+c1)//2+1]; return float(np.median(p))<mid
            e0=end(min(nx-1,c0+2)) if ax==0 else end(min(nz-1,r0+2)); e1=end(max(0,c1-3)) if ax==0 else end(max(0,r1-3))
            rx0,rz0,rx1,rz1=x0+c0*s,z0+r0*s,x0+c1*s,z0+r1*s
            rx0,rz0,rx1,rz1=max(rx0,x0),max(rz0,z0),min(rx1,x1),min(rz1,z1)
            mx,mz=(rx0+rx1)/2,(rz0+rz1)/2; wcx=cx+(mx-cx)*math.cos(th)-(mz-cz)*math.sin(th); wcz=cz+(mx-cx)*math.sin(th)+(mz-cz)*math.cos(th)
            an=th+(0 if ax==0 else math.pi/2); hl,hwid=((rx1-rx0)/2,(rz1-rz0)/2) if ax==0 else ((rz1-rz0)/2,(rx1-rx0)/2)
            rs.append([R(wcx),R(wcz),round(an,4),R(hl),R(hwid),R(ev),R(rg),int(e0),int(e1)]); eaves.append((ev,(rx1-rx0)*(rz1-rz0)))
        if not rs: rec['l']=[[R(max(3.2,b['lidar_m']['p50'])),color(g,False),[enc(g)]]]
        else:
            # eaves within 1.6 m of the biggest wing's are made the same
            e0=rs[0][5]
            for r in rs:
                if abs(r[5]-e0)<1.6: r[6]=R(r[6]+e0-r[5]); r[5]=e0
            rec['l']=[[R(min(r[5] for r in rs)),0x8d8d88,[enc(g)]]]; rec['p']=rs; rec['c']=color(g,True)
    stat.append((i,(b['name'] or '-')[:24],w,'P' if pitched else 'F',round(sl,2),round(a),[l[0] for l in rec['l']],len(rec.get('p',[]))))
    OUTB.append(rec)
# Kellogg's upper story, from the LiDAR, rounded
kg=Polygon([b for b in B if b['id']==466698283][0]['ring']); 
m=(ndi.median_filter(nd,7)>28.2); yy,xx=np.mgrid[0:2952,0:2952]; sub=(slice(int((-240+900)*Q),int((-80+900)*Q)),slice(int((220+900)*Q),int((350+900)*Q)))
cs=[Polygon([(c[1]/Q+220,c[0]/Q-240) for c in q]) for q in measure.find_contours(m[sub].astype(float),.5) if len(q)>40]
up=max(cs,key=lambda q:q.area).buffer(0).intersection(kg.buffer(-3)).buffer(-3).buffer(5).buffer(-2).simplify(.35); up=max(polys(up),key=lambda q:q.area)
kell=dict(base=enc(kg.buffer(1.5).buffer(-1.5).simplify(.2)),up=enc(up))
# ---- ground
loop=shoreE[23295994]; east=shoreE[35535600]; south=shoreE[220385692]; north=shoreE[711115264]
coast=south[:]+loop[1:]+east[1:]+north[1:]
LAND=Polygon(coast+[(-3000,-2400),(-3000,3700)]).buffer(0)
AREA=CAMP.buffer(1).union(box(290,-480,520,470)).union(box(60,560,372,760)).union(box(140,-770,400,-430)).union(box(-60,-110,-20,-80)).buffer(0).intersection(LAND)
AREA=unary_union([q for q in polys(AREA.intersection(box(-620,-765,520,790))) if q.area>2500]); EASTC=AREA
KW={'secondary':13,'tertiary':10.5,'residential':9,'tertiary_link':8,'unclassified':8}
WW={'service':5.2,'footway':2.3,'pedestrian':5,'cycleway':3,'path':2,'steps':2.6,'corridor':2}
pub=[];svc=[];walk=[];park=[b['pg'] for b in U if b['id']==123307471];beach=[];deck=[];pit={'tennis':[],'hockey':[],'foot':[],'ball':[]}
for e in osm:
    t=e.get('tags',{})
    if e['type']!='way' : continue
    c=[loc(p) for p in e['geometry']]
    if len(c)<2: continue
    ln=LineString(c)
    if not ln.intersects(AREA.buffer(20)): continue
    k=t.get('highway')
    if k:
        if t.get('tunnel') in('yes','building_passage') or t.get('indoor')=='yes' or k=='corridor' or t.get('layer','0')[0]=='-': continue
        if k in KW: pub.append(ln.buffer(KW[k]/2,cap_style=2,join_style=2,mitre_limit=2)); continue
        if c[0]==c[-1] and (t.get('area')=='yes' or k=='pedestrian'): q=Polygon(c).buffer(0)
        else: q=ln.simplify(.35).buffer(WW.get(k,2.3)/2,cap_style=3,join_style=2,mitre_limit=2)
        w=ln.difference(LAND)
        if w.length>2.5 and k!='steps': deck.append(w.buffer(1.9,cap_style=3))
        (svc if k=='service' else walk).append(q)
    elif t.get('amenity')=='parking' and c[0]==c[-1] and t.get('parking') not in('underground','multi-storey'): park.append(Polygon(c).buffer(0))
    elif t.get('natural')=='beach': beach.append(Polygon(c).buffer(0))
    elif t.get('leisure')=='pitch' and c[0]==c[-1]: pit[{'tennis':'tennis','field_hockey':'hockey','american_football':'foot'}.get(t.get('sport'),'ball')].append(Polygon(c).minimum_rotated_rectangle)
bl=unary_union([b['pg'] for b in U if b['id']!=123307471]); bl=bl.buffer(-.3)
RY=box((-87.674860-lon0)*kx,(lat0-42.057310)*kz,(-87.674130-lon0)*kx,(lat0-42.056605)*kz)
ryb=[Polygon(b['ring']) for b in B if b['id']==RYAN][0]; RY=RY.union(ryb).buffer(.5,join_style=2).difference(unary_union([b['pg'].buffer(-.05) for b in U if b['id']!=RYAN]))
pub=unary_union(pub); rest=AREA.difference(RY); G={}
def put(k,g,clip=.4):
    global rest
    g=g.intersection(rest); g=unary_union([q for q in polys(g.buffer(-clip/2).buffer(clip/2,join_style=2)) if q.area>1.5]).simplify(.12); g=g.intersection(rest); G[k]=g; rest=rest.difference(g)
G['ryan']=RY.intersection(AREA); put('street',pub); 
for k in('tennis','hockey','foot','ball'): pass
pa=unary_union([q.buffer(.03,join_style=2) for v in pit.values() for q in v]+[box(351,-166,424,-98)]); rest=rest.difference(pa)
tc=unary_union([q.buffer(5.2,join_style=2) for q in pit['tennis']]).buffer(2,join_style=2).buffer(-2,join_style=2)
put('asphalt',unary_union(svc+park)); put('walk',unary_union(walk)); put('court',tc); put('sand',unary_union(beach)); rest=rest.difference(bl)
G['lawn']=unary_union([q for q in polys(rest.buffer(-.05).buffer(.05)) if q.area>2]).simplify(.1).intersection(rest)
def split(q):   # cut through every hole: touching holes are triangulated wrongly
    if not q.interiors: return [q]
    c=Polygon(q.interiors[0]).centroid; a,b_,x,d=q.bounds; two=(box(a-1,b_-1,c.x,d+1),box(c.x,b_-1,x+1,d+1)) if x-a>d-b_ else (box(a-1,b_-1,x+1,c.y),box(a-1,c.y,x+1,d+1))
    return [r for h in two for g in polys(q.intersection(h)) for r in split(g)]
for k in('court','lawn','walk','asphalt','sand','street'): G[k]=[r for q in polys(G[k]) for r in split(q)]
ground={k:[enc(q) for q in (g if isinstance(g,list) else polys(g)) if q.area>.3] for k,g in G.items()}
pitches={k:[flat(q.minimum_rotated_rectangle.exterior.coords) for q in v if q.intersects(AREA)] for k,v in pit.items()}
decks=[enc(q.simplify(.1)) for q in deck if q.intersects(AREA.buffer(3))]; decks=[enc(q) for q in polys(unary_union([Polygon(list(zip(d[0][::2],d[0][1::2]))) for d in decks]))]
# ---- trees
t=ndi.gaussian_filter(nd,2.2); allb=unary_union([b['pg'].buffer(1.8) for b in B]); pk=peak_local_max(t,min_distance=5,threshold_abs=3.6)
xs,zs=pk[:,1]/Q-900,pk[:,0]/Q-900; ta=CAMP.intersection(box(-620,-765,520,790)).buffer(6).union(AREA.buffer(-1)).intersection(LAND.buffer(-1.5)); ok=contains_xy(ta,xs,zs)&~contains_xy(allb,xs,zs)&~contains_xy(unary_union([pa,RY.buffer(1),pub.buffer(.4)]),xs,zs)
cand=sorted([(float(nd[max(0,r-3):r+4,max(0,c-3):c+4].max()),x,z) for (r,c),x,z,o in zip(pk,xs,zs,ok) if o],reverse=True); T=[]; grid={}
for hh,x,z in cand:
    hh=min(hh,24); r=min(6.2,max(1.5,.3*hh+.5)); k=(int(x//12),int(z//12))
    if any(math.hypot(x-q[0],z-q[1])<.62*(r+q[3]) for a in(-1,0,1) for c in(-1,0,1) for q in grid.get((k[0]+a,k[1]+c),[])): continue
    q=[round(x,1),round(z,1),round(hh,1),round(r,1)]; grid.setdefault(k,[]).append(q); T.append(q)
print('trees',len(T))
bb=AREA.union(box(140,-757,522,782)).union(unary_union([Polygon(list(zip(b['o'][0][::2],b['o'][0][1::2]))) for b in OUTB])).buffer(16).bounds
li=Polygon([b for b in B if b['id']==175187764][0]['ring']).buffer(0); lin=[enc(q.simplify(.5)) for q in polys(li.buffer(-3.3)) if q.area>40]
D=dict(libIn=lin,area=[flat(q.exterior.simplify(1.5).coords) for q in polys(AREA)],origin=[lon0,lat0],buildings=OUTB,ground=ground,pitches=pitches,decks=decks,kellogg=kell,loop=flat(loop+[loop[-1]]),east=flat(east+[east[-1]]),trees=[v for q in T for v in q],bbox=[round(lon0+bb[0]/kx,6),round(lat0-bb[3]/kz,6),round(lon0+bb[2]/kx,6),round(lat0-bb[1]/kz,6)],alias=[275851101,768687037,330371517,165094354])
open(H+'/../parts/data.js','w').write('// Made by refs/build-data.py: OpenStreetMap outlines (ODbL), heights and trees from the 2022 Cook County LiDAR, roof colors from the 2025 county aerial.\nexport default '+json.dumps(D,separators=(',',':'))+';\n')
print('kb',os.path.getsize(H+'/../parts/data.js')//1024,'buildings',len(OUTB),'bbox',D['bbox'],{k:(len(v),sum(len(r)//2 for p in v for r in p)) for k,v in ground.items()})
if '-v' in sys.argv:
    for s in sorted(stat,key=lambda s:-s[5]): print(*s)
def mx(x,z,r=3): i,j=int((z+900)*Q),int((x+900)*Q); k=int(r*Q); q=nd[i-k:i+k+1,j-k:j+k+1]; return round(float(q.max()),1),round(float(np.median(q)),1)
print('crown tower',mx(-345.4,648.8),'millar spire',mx(-131,630),'hall tower',mx(-44,465.6),'white bldg',mx(405,-360,15),'stand',mx(390,-190,10),'forum',mx(59,325,5))
