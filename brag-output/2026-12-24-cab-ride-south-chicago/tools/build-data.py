# Builds assets/data.js for the South Chicago cab ride: tracks, buildings, streets, parks, water, trees, crossings and
# stations, in local metres (x east, z south) from the same origin as the Woodlawn to Rogers Park film, so the two can be
# joined later.
#
#   uv run --no-project --with numpy --with scipy python tools/build-data.py
#
# Reads cache/rail-buildings.json and cache/streets.json (OpenStreetMap through the Chicago Cityscape CLI's Overpass
# client; the queries are in cache/*.ql) and, when it's there, cache/lidar.npz (Cook County's 2022 LiDAR, tools/fetch-lidar.py).
# Without the LiDAR, heights are guesses by type and the track's profile is assumed. (c) OpenStreetMap contributors.
import json,math,os,collections,random
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);C=ROOT+'/cache/'
O=(-87.620063,41.863968);KX=111320*math.cos(math.radians(O[1]));KZ=111070
P=lambda g:((g['lon']-O[0])*KX,(O[1]-g['lat'])*KZ)
A=json.load(open(C+'rail-buildings.json'))['elements'];S=json.load(open(C+'streets.json'))['elements']
EAST=json.load(open(C+'lake.json'))['elements']        # the lake's edge, and the streets and buildings by South Works
A+=[e for e in EAST if 'building' in e.get('tags',{})];S+=[e for e in EAST if 'building' not in e.get('tags',{}) and e.get('tags')]
way={e['id']:e for e in A if e['type']=='way'}
T=lambda e:e.get('tags',{})

# ---- LiDAR ----
def sp(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);k=0.999975;l0=math.radians(-88-20/60);p0=math.radians(36+40/60)
    M=lambda p:a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    p=math.radians(lat);l=math.radians(lon);n=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;q=(l-l0)*math.cos(p)
    x=k*n*(q+(1-t+c)*q**3/6+(5-18*t+t*t+72*c-58*ep)*q**5/120)+300000
    y=k*(M(p)-M(p0)+n*math.tan(p)*(q*q/2+(5-t+9*c+4*c*c)*q**4/24+(61-58*t+t*t)*q**6/720))
    return x*3937/1200,y*3937/1200
L=None
if os.path.exists(C+'lidar.npz'):
    q=np.load(C+'lidar.npz');L=dict(DTM=q['DTM'],DSM=q['DSM'],x0=float(q['x0']),y1=float(q['y1']),R=float(q['R']))
def lid(k,x,z):
    if L is None:return float('nan')
    X,Y=sp(O[0]+x/KX,O[1]-z/KZ);c=int((X-L['x0'])/L['R']);r=int((L['y1']-Y)/L['R']);G=L[k]
    return float(G[r,c])*.3048006 if 0<=r<G.shape[0] and 0<=c<G.shape[1] else float('nan')
Y0=178.5                                    # y = 0: 63rd St under the railroad (NAVD88 metres; station-63rd.js)

# ---- tracks ----
def chain(ids,start):
    pts=[];at=start
    for i in ids:
        g=[P(q) for q in way[i]['geometry']]
        if math.dist(g[-1],at)<math.dist(g[0],at):g=g[::-1]
        pts+=g if not pts else g[1:] if math.dist(g[0],pts[-1])<.5 else g
        at=pts[-1]
    return pts
def resample(p,step):
    d=[0]
    for a,b in zip(p,p[1:]):d.append(d[-1]+math.dist(a,b))
    n=int(d[-1]/step);x=np.linspace(0,d[-1],n+1);q=np.array(p);return np.stack([np.interp(x,d,q[:,0]),np.interp(x,d,q[:,1])],1)
def smooth(a,k,times=2):
    for _ in range(times):
        w=np.ones(2*k+1)/(2*k+1);pad=np.concatenate([a[:1]*2-a[k:0:-1],a,a[-1:]*2-a[-2:-k-2:-1]]);a=np.stack([np.convolve(pad[:,i],w,'valid') for i in range(a.shape[1])],1)
    return a
# southbound: OSM's track from 63rd's western island, under the main line, along 71st St and Exchange Ave to 93rd
SB_IDS=[1467886293,1467886302,1467886301,902484047,1531319003,1531319004,1531509812,1531509813,902484046,1531509868,1531509867,233768594,57359941,57359939,1422761394,822860375]
a0=P(dict(lat=41.7828,lon=-87.5900))
sb=chain(SB_IDS,a0);sb=smooth(resample(sb,2.0),6)
rails=[e for e in A if e['type']=='way' and T(e).get('railway')=='rail']
nb=chain([1422761393,57359932,57359934,34583903],P(dict(lat=41.7265,lon=-87.5478)))[::-1]
nb=smooth(resample(nb,2.0),6)
cum=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(sb,axis=0).T))])
def near(line,p):
    d=np.hypot(line[:,0]-p[0],line[:,1]-p[1]);i=int(d.argmin());return float(d[i]),i
stops=[('63rd',41.78024,-87.59047,'63rd St'),('67th',41.77325,-87.59203,'67th St'),('Stony Island',41.76606,-87.58691,'71st St & Stony Island Ave'),('Bryn Mawr',41.76611,-87.57666,'71st St & Jeffery Blvd'),('South Shore',41.7651,-87.56562,'71st St & Yates Blvd'),('Windsor Park',41.75861,-87.55944,'75th St & Exchange Ave'),('79th (Cheltenham)',41.75223,-87.55253,'79th St & Exchange Ave'),('83rd',41.74534,-87.5515,'83rd St'),('87th',41.73779,-87.54833,'87th St'),('93rd/South Chicago',41.72664,-87.54777,'93rd St & Baltimore Ave')]
stn=[]
for n,la,lo,x in stops:
    p=P(dict(lat=la,lon=lo));d,i=near(sb,p);stn.append(dict(name=n,exit=x,d=round(float(cum[i]),1),x=round(p[0],1),z=round(p[1],1)))
# the rail's height
def bed(line):
    if L is None:
        c=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(line,axis=0).T))]);off=stn[1]['d'];e=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1));return .2+5.35*(1-e((c-off-40)/230))
    out=[]
    for x,z in line:
        v=[lid('DTM',x+dx,z+dz) for dx in(-1.2,0,1.2) for dz in(-1.2,0,1.2)];g=[lid('DTM',x+r*math.cos(a),z+r*math.sin(a)) for r in(38,50,62) for a in np.linspace(0,2*math.pi,12,endpoint=False)]
        out.append(np.nanmedian(v)+.2-np.nanmedian(g))      # above the ground beside it: the film's ground is flat
    return np.array(out)
sby,nby=bed(sb),bed(nb)
json.dump(dict(sb=[round(float(v),2) for v in sby[::10]],d=[round(float(v)) for v in cum[::10]]),open(C+'profile-raw.json','w'))
FLAT=1232                                   # from here on the line is at street level: the film's ground is flat there
def rise(d):                                 # our two tracks in their trench and tunnel, which the LiDAR can't see into: from its last clear reading to street level at the east portal, at an even grade (assumed)
    return float(np.interp(d,[868,884,1062,FLAT],[5.25,4.95,.3,.2]))
def fair(line,y):                            # bridges read as the street below: take the upper envelope, then smooth; no steeper than 2.5%
    n=len(y);y=np.where(np.isfinite(y),y,np.nanmedian(y))
    up=np.array([np.percentile(y[max(0,i-12):i+13],70) for i in range(n)]);cc=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(line,axis=0).T))])
    return np.maximum(smooth(up[:,None],14,3)[:,0],.2)
sby,nby=fair(sb,sby),fair(nb,nby)
if L is None:                                # assumed: level with ours beside it, but up on the main line's fill where it leaves it
    nby=np.array([max(float(sby[near(sb,p)[1]]),5.55*max(0,min(1,(1085-float(cum[near(sb,p)[1]]))/110)) if near(sb,p)[0]>3 else 0) for p in nb])
    nby=np.maximum(smooth(nby[:,None],20,3)[:,0],.2)

def top(q):                                  # raised track: the bank's own height along it, across the street bridges too
    ln=sum(math.dist(a,b) for a,b in zip(q,q[1:]));n0=0
    if len(q)>1 and ln<160:                  # a short piece, often the bridge alone: look 60 m past both its ends too
        q=[tuple(map(float,v)) for v in q];u=lambda a,b:((b[0]-a[0])/math.dist(a,b),(b[1]-a[1])/math.dist(a,b));a,b=u(q[1],q[0]),u(q[-2],q[-1]);n0=10
        r=top_([(q[0][0]+a[0]*6*k,q[0][1]+a[1]*6*k) for k in range(n0,0,-1)]+q+[(q[-1][0]+b[0]*6*k,q[-1][1]+b[1]*6*k) for k in range(1,n0+1)],6.0);return r[n0:-n0]
    return top_(q,None)
def top_(q,st_):
    out=[];st=st_ or (math.dist(q[0],q[1]) if len(q)>1 else 2)
    for v in q:
        w,i=near(sb,v);x,z=v
        if 872<cum[i]<1050 and w<14:         # beside the trench: read the bank a little farther out, as below
            a,b=sb[max(i-2,0)],sb[i+2];tx,tz=(b-a)/np.hypot(*(b-a));s=-(x-sb[i][0])*tz+(z-sb[i][1])*tx;g=near(nb,sb[i])[0]
            if -g-7<s<7:s=9 if s>-g/2 else -g-9;x,z=sb[i][0]-tz*s,sb[i][1]+tx*s
        out.append(np.nanmedian([lid('DTM',x+a,z+b) for a in(-1.2,0,1.2) for b in(-1.2,0,1.2)])-Y0+.2)
    h=np.array(out);h=np.where(np.isfinite(h),h,5.55);n=len(h);k=max(2,int(60/st))
    m=np.array([np.percentile(h[max(0,i-k):i+k+1],65) for i in range(n)]);ok=h>m-1.2      # a dip is a street under a bridge
    if ok.sum()>1:h=np.interp(np.arange(n),np.arange(n)[ok],h[ok])
    k=max(1,int(8/st));return smooth(h[:,None],min(k,max(1,(n-2)//2)),2)[:,0] if n>5 else h
BR=[]                                       # where the southbound track is on a bridge
BANK=None
if L is not None:
    d63=lambda d,h:h if d>=300 else 5.55 if d<=236 else 5.55+(h-5.55)*(d-236)/64
    t=top(sb[:480]);sby=np.array([d63(cum[i],t[i]) if cum[i]<868 else rise(cum[i]) for i in range(len(sb))]);sby=smooth(sby[:,None],7,2)[:,0]
    nby=np.array([sby[near(sb,p)[1]] for p in nb])
    # the railroad bank itself, in rows across the line: heights (dm) at 4 m steps out from each side of our two tracks, and over them
    def bank(x,z):
        h=lid('DTM',x,z)-Y0;w=max(0,min(1,(h-1.5)/1.1));return round(max(0,(h-.08)*w)*10) if h==h else 0
    rows=[]
    for d in range(236,1257,4):
        i=int(round(d/(cum[1])));a,b=sb[max(i-2,0)],sb[i+2];tx,tz=(b-a)/np.hypot(*(b-a));at=lambda s:(sb[i][0]-tz*s,sb[i][1]+tx*s)
        g,j=near(nb,sb[i]);g=min(max(g,3.8),6) if d>846 else 3.8
        s0=lambda s:s if not 872<d<1050 or not -g-7<s<7 else (9 if s>0 else -g-9)      # beside the trench: read the bank a little farther out
        rows.append(dict(g=round(g,2),l=[bank(*at(s0(-g-2.6-4*k))) for k in range(19)],r=[bank(*at(s0(2.6+4*k))) for k in range(20)],c=bank(*at(-g/2))))
    for key in('l','r'):                     # even tops for the trench's walls
        for k in range(3):
            v=[r[key][k] for r in rows]
            for i in range((872-236)//4,(1052-236)//4):rows[i][key][k]=round(float(np.mean(v[i-5:i+6])))
    ev=lambda k,row,rs,i:round((rs[max(i-1,0)][k][row]+2*rs[i][k][row]+rs[min(i+1,len(rs)-1)][k][row])/4)      # a little smoother along the line
    for key in('l','r'):
        S_=[[ev(key,k,rows,i) for k in range(len(rows[i][key]))] for i in range(len(rows))]
        for i,v in enumerate(S_):rows[i][key]=v
    br=[(a,b) for a,b in BR if b<1250]       # the streets under it: square-cut openings between abutments, not slopes
    src_=[{k:(list(v) if isinstance(v,list) else v) for k,v in r.items()} for r in rows]
    for i,r in enumerate(rows):
        d=236+4*i
        for a,b in br:
            if a<=d<=b:r['l']=[0]*19;r['r']=[0]*20;r['c']=0
            elif a-13<d<a or b<d<b+13:
                j=max(0,min(len(rows)-1,int(((a-15 if d<a else b+15)-236)//4)));
                if not any(p<=236+4*j<=q_ for p,q_ in br):
                    for k in('l','r','c'):r[k]=src_[j][k]
    # and on south, where the main line leaves ours: rows across its own middle track
    M=resample([P(q) for q in way[117727622]['geometry']],6.0)
    if M[0][1]>M[-1][1]:M=M[::-1]
    z0=sb[int(1246/cum[1])][1];south=[]
    for i in range(2,len(M)-2):
        if M[i][1]<z0:continue
        t_=(M[i+2]-M[i-2]);tx,tz=t_/np.hypot(*t_);south.append(dict(x=round(M[i][0],1),z=round(M[i][1],1),t=[round(float(tx),4),round(float(tz),4)],h=[bank(M[i][0]-tz*s,M[i][1]+tx*s) for s in range(-52,57,4)]))
        if len(south)>260:break
    BANK=dict(d0=236,rows=rows,south=south);print('bank',len(rows),'rows,',len(south),'south; at 900/1040/1100/1200:',[(rows[(d-236)//4]['l'][:3],rows[(d-236)//4]['c'],rows[(d-236)//4]['r'][:3]) for d in(900,1040,1100,1200)])

# ---- buildings ----
rnd=random.Random(71)
def ring(g):
    r=[P(q) for q in g]
    if len(r)>3 and math.dist(r[0],r[-1])<.05:r=r[:-1]
    a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))/2
    return (r if a>0 else r[::-1]),abs(a)
def ingrid(r,step):
    xs=[p[0] for p in r];zs=[p[1] for p in r];o=[]
    x=min(xs)+step/2
    while x<max(xs):
        z=min(zs)+step/2
        while z<max(zs):
            k=False;j=len(r)-1
            for i in range(len(r)):
                if (r[i][1]>z)!=(r[j][1]>z) and x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0]:k=not k
                j=i
            if k:o.append((x,z))
            z+=step
        x+=step
    return o
CITY=collections.defaultdict(list)           # story counts from the City's building footprints (1998-2003: older than some buildings)
if os.path.exists(C+'city-footprints.json'):
    for f in json.load(open(C+'city-footprints.json')):
        n=int(float(f.get('stories') or 0))
        if n<1 or not f.get('the_geom'):continue
        g=f['the_geom']['coordinates'][0][0];q=[P(dict(lon=v[0],lat=v[1])) for v in g];c=(sum(v[0] for v in q)/len(q),sum(v[1] for v in q)/len(q));CITY[(int(c[0]//20),int(c[1]//20))].append((c,n,ring([dict(lon=v[0],lat=v[1]) for v in g])[1]))
def stories(c,ar):
    b=None
    for i in range(-1,2):
        for j in range(-1,2):
            for q,n,a in CITY[(int(c[0]//20)+i,int(c[1]//20)+j)]:
                d=math.dist(q,c)
                if d<max(4,math.sqrt(ar)*.3) and .4<a/ar<2.5 and (b is None or d<b[0]):b=(d,n)
    return b[1] if b else 0
num=lambda s:float(''.join(c for c in str(s).split(';')[0] if c in '0123456789.') or 0)
B=[];n_l=0
for e in A:
    if e['type']!='way' or 'building' not in T(e) or T(e)['building']=='no':continue
    r,ar=ring(e['geometry'])
    if ar<14 or len(r)<3:continue
    c=(sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r));d,i=near(sb,c)
    if (d>900 or (d>450 and ar<120)) and not(P(dict(lat=0,lon=-87.548))[0]<c[0] and d<2200 and ar>70):continue
    t=T(e);h=0;src='guess'
    if L is not None:
        pts=ingrid(r,2.2) or [c]
        hs=[lid('DSM',*p) for p in pts];hs=[v for v in hs if v==v]
        gx=[lid('DTM',p[0]+(p[0]-c[0])*.15,p[1]+(p[1]-c[1])*.15) for p in r];gx=[v for v in gx if v==v]
        if hs and gx:
            h=float(np.percentile(hs,55)-np.median(gx))
            if h>2.2:src='lidar'
            else:h=0
    lv=num(t.get('building:levels',0))
    if h<=0 and t.get('height'):h=num(t['height']);src='osm'
    if h<=0 and lv:h=lv*3.3+1.2;src='levels'
    if h<=0:
        n=stories(c,ar)
        if n:h=n*3.3+1.3 if n>1 or ar<260 else 5.4;src='city'
    if h<=0:h=3.2 if ar<62 or t['building'] in('garage','garages','shed') else 5.2 if ar>1500 else 6.8 if ar<190 else 9.8
    n_l+=src=='lidar';gy=0.0
    if L is not None and gx:gy=float(np.median(gx))-Y0
    dd=min(near(sb,p)[0] for p in r)
    B.append(dict(id=e['id'],p=[round(v,1) for q in r for v in q],h=round(h,1),y=round(gy,1),d=round(dd,1),s=round(float(cum[i])),k=t['building'],lv=int(lv),n=t.get('name'),src=src,a=round(ar)))

# ---- streets, parks, parking, trees ----
W=dict(motorway=14,trunk=13,primary=13,secondary=11,tertiary=10,residential=8.4,unclassified=8.4,service=4.6,motorway_link=6,trunk_link=6,primary_link=6,secondary_link=6,busway=6,pedestrian=4,footway=1.9,path=1.8,cycleway=2.6)
R=[];PK=[];TR=[];SIG=[]
for e in S:
    t=T(e)
    if e['type']=='node':
        x,z=P(e);d,i=near(sb,(x,z))
        if d>500:continue
        if t.get('natural')=='tree':TR.append([round(x,1),round(z,1)])
        elif t.get('highway')=='traffic_signals':SIG.append([round(x,1),round(z,1)])
        continue
    gs=[e['geometry']] if e['type']=='way' else [m['geometry'] for m in e.get('members',[]) if m.get('role')=='outer' and m.get('geometry')]
    for g in gs:
        q=[P(v) for v in g if v];hw=t.get('highway')
        if not q:continue
        dm=min(near(sb,v)[0] for v in q[::max(1,len(q)//6)])
        if hw and hw in W and t.get('area')!='yes':
            if dm>(260 if hw in('footway','path','service','pedestrian') else 1100) or t.get('tunnel')=='yes':continue
            w=W[hw];one=t.get('oneway')=='yes'
            if t.get('lanes') and hw not in('service','residential'):w=num(t['lanes'])*3.3+(2.4 if one else 4.2)
            elif one and hw in('secondary','tertiary','primary'):w=9.4
            elif one and hw=='residential':w=7.2
            R.append(dict(p=[round(v,1) for a in q for v in a],w=round(w,1),k=hw,n=t.get('name'),o=int(one),b=int(t.get('bridge')=='yes'),f=t.get('footway')))
        elif t.get('leisure') or t.get('amenity')=='parking' or t.get('natural') in('beach','water'):
            if dm>1600 or len(q)<4:continue
            PK.append(dict(p=[round(v,1) for a in q for v in a],k='parking' if t.get('amenity')=='parking' else 'beach' if t.get('natural')=='beach' else 'water' if t.get('natural')=='water' else 'pitch' if t.get('leisure') in('pitch','playground') else 'park',n=t.get('name'),rel=int(e['type']!='way')))
# crossings: where the train meets a street, merged from OSM's nodes
cr=[]
for e in A:
    if e['type']=='node' and T(e).get('railway')=='level_crossing':
        d,i=near(sb,P(e))
        if d<14:cr.append(float(cum[i]))
cr.sort();X=[]
for v in cr:
    if X and v-X[-1][-1]<14:X[-1].append(v)
    else:X.append([v])
X=[round(sum(v)/len(v),1) for v in X]
# the other tracks (main line, CN), and platforms
OT=[]
for e in rails:
    if e['id'] in SB_IDS or e['id'] in(1422761393,57359932,57359934,34583903):continue
    q=[P(v) for v in e['geometry']]
    if min(near(sb,v)[0] for v in q)<90:
        q=[tuple(v) for v in resample(q,6.0)] if L is not None and len(q)>1 else q;hh=[round(float(d63(cum[near(sb,v)[1]],h)),2) for v,h in zip(q,top(q))] if L is not None else None
        OT.append(dict(h=hh,p=[round(v,1) for a in q for v in a],e=int(T(e).get('electrified') not in(None,'no')),b=int(T(e).get('bridge')=='yes'),m=int(T(e).get('usage')=='main')))
PF=[]
for e in list(A)+list(S):
    t=T(e)
    if e['type']=='way' and (t.get('railway')=='platform' or t.get('public_transport')=='platform' and t.get('train')=='yes') and len(e['geometry'])>3:
        q=[P(v) for v in e['geometry']];d,i=near(sb,(sum(v[0] for v in q)/len(q),sum(v[1] for v in q)/len(q)))
        if d<30 and not any(k['id']==e['id'] for k in PF):PF.append(dict(id=e['id'],s=round(float(cum[i])),p=[round(v,1) for a in q for v in a]))
for i in SB_IDS:
    if T(way[i]).get('bridge')=='yes':
        v=sorted(float(cum[near(sb,P(q))[1]]) for q in way[i]['geometry']);BR.append([round(v[0]),round(v[-1])])
shore=[]                                    # the lake's edge: Lake Michigan's outer ways here, joined north to south
seg=[]
for e in S:
    pass
for e in EAST:
    if e['type']=='way' and not any(k in T(e) for k in('building','highway','leisure')):
        g=[q for q in e['geometry'] if 41.69<q['lat']<41.81 and -87.61<q['lon']<-87.49]
        if len(g)>1:seg.append([P(q) for q in g])
if seg:
    seg.sort(key=len,reverse=True);k=max(range(len(seg)),key=lambda i:len(seg[i]));shore=seg.pop(k)
    while seg:
        b=min(((math.dist(shore[a],s[c]),i,a,c) for i,s in enumerate(seg) for a in(0,-1) for c in(0,-1)),key=lambda v:v[0])
        if b[0]>30:break
        s=seg.pop(b[1]);s=s if b[3]==0 else s[::-1]
        shore=shore+s if b[2]==-1 else s[::-1]+shore
    if shore[0][1]>shore[-1][1]:shore=shore[::-1]
def faired(p,wave=170):                     # the smoothest line near p (as in the Evanston ride's build-data.py): OpenStreetMap's is straight pieces with small corners, which jerked the cab to one side and back
    from scipy.sparse import diags,identity
    from scipy.sparse.linalg import spsolve
    n=len(p);D_=identity(n,format='csc')
    for _ in range(3):m=D_.shape[0];D_=diags([-np.ones(m-1),np.ones(m-1)],[0,1],shape=(m-1,m))@D_
    w=np.ones(n);w[:8]=w[-8:]=50;A_=diags(w)+(wave/(4*math.pi))**6*(D_.T@D_);q=np.stack([spsolve(A_.tocsc(),w*p[:,i]) for i in(0,1)],1)
    e=np.hypot(*(q-p).T);c=lambda v:np.concatenate([[0],np.cumsum(np.hypot(*np.diff(v,axis=0).T))]);print('faired: moved median %.2f, most %.2f m at %d; positions along it shift by at most %.2f m'%(np.median(e),e.max(),2*int(e.argmax()),abs(c(q)-c(p)).max()));return q
line=lambda a,y:[[round(float(p[0]),4),round(float(v),4),round(float(p[1]),4)] for p,v in zip(a,y)]      # (rounding to the centimeter shook the camera too)
D=dict(bank=BANK,origin=O,y0=Y0,lidar=L is not None,sb=line(faired(sb),smooth(sby[:,None],8,2)[:,0]),nb=line(nb,nby),stops=stn,buildings=B,roads=R,areas=PK,trees=TR,signals=SIG,crossings=X,tracks=OT,platforms=PF,bridges=BR,shore=[round(v,1) for q in shore for v in q])
open(ROOT+'/assets/data.js','w').write('// Made by tools/build-data.py. (c) OpenStreetMap contributors; heights: Cook County LiDAR 2022.\nexport default '+json.dumps(D,separators=(',',':'))+';\n')
print('track',round(float(cum[-1])),'m; stops',[(s['name'],s['d']) for s in stn])
print(len(B),'buildings',n_l,'with LiDAR heights;',len(R),'streets;',len(PK),'areas;',len(TR),'trees;',len(X),'crossings',X,';',len(PF),'platforms',[(k['id'],k['s']) for k in PF],len(OT),'other tracks')
print('rail heights every 200 m',[(round(float(cum[i])),round(float(sby[i]),1)) for i in range(0,len(sb),100)])
print('heights from',collections.Counter(b['src'] for b in B));print('bridges',BR,'shore',len(shore),shore[:1],shore[-1:])
print('size',os.path.getsize(ROOT+'/assets/data.js')//1000,'kB')
