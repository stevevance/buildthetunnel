#!/usr/bin/env python3
"""South Works, the Calumet River and South Lake Shore Drive for the closing aerial: writes assets/southworks-data.js.

  php cli/overpass.php --json < cache/southworks.ql > cache/southworks.json     (from the Chicago Cityscape folder)
  python3 tools/build-southworks.py                                            (needs Pillow; run build-data.py first)

Outlines (water, tracks, rails, roads, barges' neighbours) are OpenStreetMap's. What the ground is made of, where the bushes, trailers and steel
stacks stand is measured on the Cook County 2025 aerial (kept in cache/, fetched once). World metres as in build-data.py.
"""
import json,math,os,subprocess,sys
from PIL import Image,ImageDraw,ImageFilter
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');C=os.path.join(ROOT,'cache')
K=111320*math.cos(math.radians(41.863968))
X0,X1,Z0,Z1=6050,7950,12430,15700            # the box the ground is measured in
CELL=4
def XZ(p):return ((p['lon']+87.620063)*K,(41.863968-p['lat'])*111070)
def aerial(name,x0,x1,z0,z1,k):
    """the County's 2025 orthophoto of a box, k pixels a metre"""
    f=os.path.join(C,name)
    if not os.path.exists(f):
        lon=lambda x:x/K-87.620063
        lat=lambda z:41.863968-z/111070
        h=int((z1-z0)*k);w=round((lon(x1)-lon(x0))/(lat(z0)-lat(z1))*h)
        if max(w,h)>4000:h=int(h*4000/max(w,h));w=round((lon(x1)-lon(x0))/(lat(z0)-lat(z1))*h)
        u=f'https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?f=image&format=jpg&bboxSR=4326&imageSR=4326&bbox={lon(x0)},{lat(z1)},{lon(x1)},{lat(z0)}&size={w},{h}'
        subprocess.run(['curl','-s','-m','180','-o',f,u],check=True)
    return Image.open(f).convert('RGB').resize((int((x1-x0)*k),int((z1-z0)*k)),Image.LANCZOS)
E=json.load(open(C+'/southworks.json'))['elements'];BY={(e['type'],e['id']):e for e in E}
D=json.loads(open(ROOT+'/assets/data.js').read().split('export default ',1)[1].rstrip().rstrip(';'))
prs=lambda a:[(a[i],a[i+1]) for i in range(0,len(a),2)]
r1=lambda q:[round(v,1) for p in q for v in p]
geo=lambda i:[XZ(p) for p in BY[('way',i)]['geometry']]
near=lambda q,p:min(range(len(q)),key=lambda i:math.dist(q[i],p))
def inside(x,z,q):
    c=False;j=len(q)-1
    for i in range(len(q)):
        (a,d),(e,f)=q[i],q[j]
        if (d>z)!=(f>z) and x<(e-a)*(z-d)/(f-d)+a:c=not c
        j=i
    return c

# ---- the shore, with the river let into it: down the north and west bank as far as z = CUT, across, and back up the east bank
shore=prs(D['shore']);CUT=16240
m={x['ref']:[XZ(p) for p in x['geometry'] if p] for x in BY[('relation',5765586)]['members'] if x['type']=='way'}
west=m[156338983][::-1];east=m[219725461]                                    # both now from the mouth upstream
def upto(q):
    for i,p in enumerate(q):
        if p[1]>CUT:return q[:i]
    return q
west,east=upto(west),upto(east)
a,b=near(shore,west[0]),near(shore,east[0]);print('mouth: shore points',a,b,'off by',round(math.dist(shore[a],west[0]),1),round(math.dist(shore[b],east[0]),1))
coast=shore[:a+1]+west[1:]+east[::-1][:-1]+shore[b:];riv=(a,a+len(west)+len(east)-2)
pond=geo(232209119)[:-1];cells=[]                                            # the pond, and the North Slip's two end basins
for e in E:
    t=e.get('tags',{})
    if t.get('natural')=='water' and e['type']=='way' and e['id']!=232209119:
        q=[XZ(p) for p in e['geometry']]
        if 6600<q[0][0]<6700 and 13600<q[0][1]<13750:cells.append(q[:-1])
print('coast',len(coast),'river',riv,'end basins',len(cells))

# ---- the land that gets its own ground
N0,N1=near(coast,(6369,12428)),near(coast[:a+len(west)],(6118,15520))
north=coast[N0:N1+1]+[(6100,15500),(6130,15445),(6160,15400),(6215,15305),(6290,15190),(6380,15075),(6432,15010),(6392,14990),(6392,14050),(6195,14030),(6195,13785),(6488,13770),(6488,13242),(6372,13242),(6372,13098),(6084,13098),(6084,12500),(6170,12500),(6260,12470),(6310,12440)]
e0=a+len(west);E0=e0+near(coast[e0:riv[1]],(6421,15650));E1=near(coast,(7921,15635))
land2=coast[E0:E1+1]+[(7905,15655),(6440,15655)]
s0=a+near(west,(6118,15550));s0=max(range(N1+1,a+len(west)),key=lambda i:-math.dist(coast[i],(6118,15552)));s1=a+near(west,(6338,15655));print('south of the slip',coast[s0],coast[s1])
land3=coast[s0:s1+1]+[(6335,15662),(6190,15662),(6128,15610),(6085,15575)]
lands=[north,land2,land3]

# ---- what the ground is made of: the aerial, 4 m cells, each the nearest of these
KIND={'a':(122,130,108),'b':(98,112,84),'c':(168,164,142),'d':(168,168,162),'e':(204,196,184),'f':(238,236,230),'g':(66,80,60),'h':(178,154,138),'i':(118,120,116),'j':(146,150,130)}
im=aerial('sw-aerial.jpg',X0,X1,Z0,Z1,1);W,H=im.size
soft=im.filter(ImageFilter.MedianFilter(5))
g=soft.resize((W//CELL,H//CELL),Image.BOX);gw,gh=g.size;px=g.load()
mask=Image.new('1',(gw,gh));md=ImageDraw.Draw(mask)
at=lambda q:[((x-X0)/CELL,(z-Z0)/CELL) for x,z in q]
for b_ in D['buildings']:
    q=prs(b_['p'])
    if any(X0<x<X1 and Z0<z<Z1 for x,z in q):md.polygon(at(q),fill=1,outline=1)
mp=mask.load()
grid=[[None if mp[x,y] else min(KIND,key=lambda k:sum((p-q)**2 for p,q in zip(px[x,y],KIND[k]))) for x in range(gw)] for y in range(gh)]
for _ in range(14):                                                          # under the buildings: what lies beside them
    fill=[(x,y,n) for y in range(gh) for x in range(gw) if grid[y][x] is None for n in [next((grid[y+j][x+i] for i,j in((1,0),(-1,0),(0,1),(0,-1)) if 0<=x+i<gw and 0<=y+j<gh and grid[y+j][x+i]),None)] if n]
    for x,y,n in fill:grid[y][x]=n
lawn=Image.new('1',(gw,gh));ld=ImageDraw.Draw(lawn);ld.polygon(at(geo(243739736)),fill=1);lp=lawn.load()
for y in range(gh):
    for x in range(gw):
        k=grid[y][x] or 'd'
        if lp[x,y] and k in 'abgjc':k='l'                                    # Steelworkers Park's lawn
        grid[y][x]=k
def rle(row):
    o='';i=0
    while i<len(row):
        j=i
        while j<len(row) and row[j]==row[i]:j+=1
        o+=row[i]+(str(j-i) if j-i>1 else '');i=j
    return o
ground=[rle(r) for r in grid]

# ---- bushes: dark green specks on the open land
import collections
half=im.resize((W//2,H//2),Image.BOX);blur=half.filter(ImageFilter.GaussianBlur(7));hp,bp=half.load(),blur.load()
open_=[[(6640,12560),(6950,12640),(7350,12880),(7420,13620),(6640,13620)],[(6640,14060),(7360,13985),(7440,14430),(6960,14620),(6850,14460),(6780,14420),(6640,14420)],[(6090,12640),(6320,12600),(6560,12760),(6575,13220),(6385,13225),(6385,13090),(6090,13090)],[(6200,13800),(6590,13790),(6590,14020),(6200,14020)],[(6400,14070),(6590,14070),(6590,14430),(6400,14430)],[(6500,13260),(6575,13260),(6575,13760),(6505,13760)],[(6645,13850),(7370,13850),(7360,13960),(6650,14010)],[(6640,14470),(6735,14470),(6760,14830),(6650,14950)],[(6700,14640),(6740,14640),(6740,14700),(6700,14700)],[(7560,14720),(7880,14780),(7900,15250),(7760,15150),(7620,14900)],[(7040,15330),(7330,15480),(7560,15560),(7100,15600)]]
cand=[]
for y in range(1,H//2-1):
    for x in range(1,W//2-1):
        r,g_,b_=hp[x,y];R,G,B=bp[x,y];d=(R+G+B)-(r+g_+b_)
        if d>66 and g_>=r-4 and r+g_+b_<300:cand.append((d,X0+2*x+1,Z0+2*y+1))
cand.sort(reverse=True);used=set();bush=[]
for d,x,z in cand:
    k=(int(x//4),int(z//4))
    if any((k[0]+i,k[1]+j) in used for i in(-1,0,1) for j in(-1,0,1)) or not any(inside(x,z,q) for q in open_):continue
    used.add(k);bush.append((x,z,min(1,(d-66)/140)))
print('bushes seen',len(bush));BUSH=2450
bush=sorted(sorted(bush,key=lambda b_:-(b_[2]+0.6*((b_[0]*12.9898+b_[1]*78.233)%1)))[:BUSH],key=lambda b_:(b_[1]//100,b_[0]))

# ---- trailers and stacks of steel on the east bank, fitted to the aerial one by one, along the yard's two directions
YX,YX1,YZ,YZ1=6700,7800,14600,15450
yd=aerial('sw-yard.jpg',YX,YX1,YZ,YZ1,2);yp=yd.load();YW,YH=yd.size;ys=yd.filter(ImageFilter.GaussianBlur(44)).load()   # (ys: how bright it is round about, to tell a trailer from pale gravel)
bm=Image.new('1',yd.size);bd=ImageDraw.Draw(bm)
for b_ in D['buildings']:
    q=[((x-YX)*2,(z-YZ)*2) for x,z in prs(b_['p'])]
    if any(0<x<YW and 0<z<YH for x,z in q):bd.polygon(q,fill=1,outline=1)
bq=bm.load()
def fit(test,zones,L,B,angles,need,step=3):
    M=bytearray(YW*YH)
    for y in range(YH):
        for x in range(YW):
            if not bq[x,y] and test(*yp[x,y],sum(ys[x,y])/3):M[y*YW+x]=1
    P=[(a_,[(round((i*math.cos(a_)-j*math.sin(a_))*2),round((i*math.sin(a_)+j*math.cos(a_))*2)) for i in[L*(k/8-0.5) for k in range(9)] for j in(-B*0.36,0,B*0.36)],
            [(round((i*math.cos(a_)-j*math.sin(a_))*2),round((i*math.sin(a_)+j*math.cos(a_))*2)) for i in[(L+2)*(k/(2*L)-0.5) for k in range(int(2*L)+1)] for j in[(B+0.7)*(k/8-0.5) for k in range(9)]]) for a_ in angles]
    got=[];zs=[[((x-YX)*2,(z-YZ)*2) for x,z in q] for q in zones];found=[]
    for q in zs:
        for y in range(max(20,int(min(p[1] for p in q))),min(YH-20,int(max(p[1] for p in q)))):
            for x in range(max(20,int(min(p[0] for p in q))),min(YW-20,int(max(p[0] for p in q)))):
                if M[y*YW+x] and inside(x,y,q):
                    for a_,s,_ in P:
                        n=sum(M[(y+j)*YW+x+i] for i,j in s if 0<=x+i<YW and 0<=y+j<YH)/len(s)
                        if n>=need:found.append((n,-y,x,a_))
    found.sort(key=lambda f:(-f[0],f[1],f[2]))
    clear={a_:c for a_,_,c in P};smp={a_:s for a_,s,_ in P}
    for n,y,x,a_ in found:
        y=-y
        if sum(M[(y+j)*YW+x+i] for i,j in smp[a_] if 0<=x+i<YW and 0<=y+j<YH)/len(smp[a_])<need:continue
        for i,j in clear[a_]:
            if 0<=x+i<YW and 0<=y+j<YH:M[(y+j)*YW+x+i]=0
        got.append((round(YX+x/2,1),round(YZ+y/2,1),round(a_,2)))
    return got
rad=math.radians
EAST=(YX,YZ,yp,ys,bq,YW,YH)
trailers=fit(lambda r,g_,b_,m:min(r,g_,b_)>196 and (r+g_+b_)/3-m>30,[[(7290,15190),(7620,15000),(7650,15150),(7690,15330),(7640,15440),(7340,15440)],[(7635,15110),(7700,15125),(7760,15370),(7700,15370)],[(7030,14955),(7055,14950),(7110,15045),(7075,15065)]],11.5,2.6,[rad(-28),rad(-24),rad(-20),rad(-16)],0.7)
steel=fit(lambda r,g_,b_,m:r+g_+b_<390 and r>=g_+2 and g_>=b_,[[(6780,15060),(7000,15100),(7240,14960),(7400,14940),(7420,15130),(7100,15260),(6880,15300)],[(7120,14850),(7300,14850),(7310,14990),(7130,14990)],[(6770,15120),(6830,15110),(6900,15320),(6880,15370)],[(7060,15270),(7330,15190),(7350,15430),(7100,15330)],[(7440,14700),(7560,14700),(7590,14860),(7470,14880)]],9,2.2,[rad(-25),rad(65)],0.62)
YX,YZ=6110,15080;yd=aerial('sw-westyard.jpg',YX,YX+320,YZ,YZ+560,2);yp=yd.load();YW,YH=yd.size;ys=yd.filter(ImageFilter.GaussianBlur(18)).load()   # what stands in the yard west of the basin
bm=Image.new('1',yd.size);bd=ImageDraw.Draw(bm)
for b_ in D['buildings']:
    q=[((x-YX)*2,(z-YZ)*2) for x,z in prs(b_['p'])]
    if any(0<x<YW and 0<z<YH for x,z in q):bd.polygon(q,fill=1,outline=1)
bq=bm.load()
yard=[(6240,15300),(6330,15180),(6370,15130),(6385,15150),(6360,15330),(6340,15490),(6160,15500),(6175,15425)]
stuff=fit(lambda r,g_,b_,m:m-(r+g_+b_)/3>42,[yard,[(6140,15570),(6320,15570),(6325,15650),(6200,15650)]],5,2.4,[rad(-62),rad(28)],0.6)
print('things in the west yard',len(stuff));print('trailers',len(trailers),'steel',len(steel))

# ---- South Lake Shore Drive and Harbor Ave: each roadway one line, its width and lanes, and the median between the two
ways=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('oneway')=='yes' and t.get('name') in('South Lake Shore Drive','South Harbor Avenue') and 'highway' in t:
        ways.append((geo(e['id']),int(t.get('lanes',2))))
def chain(first):
    q=[];at_=min(ways,key=lambda w:math.dist(w[0][0],first));used=[]
    while at_:
        used.append(at_);g_,n=at_;q+=[(x,z,n) for x,z in (g_ if not q else g_[1:])]
        nx=[w for w in ways if w not in used and math.dist(w[0][0],g_[-1])<1.5];u=(g_[-1][0]-g_[-2][0],g_[-1][1]-g_[-2][1])
        at_=max(nx,key=lambda w:((w[0][1][0]-w[0][0][0])*u[0]+(w[0][1][1]-w[0][0][1])*u[1])/math.dist(w[0][0],w[0][1])) if nx else None
    return q
def even(q,step=6):
    o=[];left=0
    for (x,z,_),(u,v,n) in zip(q,q[1:]):
        l=math.dist((x,z),(u,v))
        while left<l:o.append((x+(u-x)*left/l,z+(v-z)*left/l,n));left+=step
        left-=l
    return o
sb=even(chain((6273,12556)));nb=even(chain((6004,15516)))                    # southbound from 79th St; northbound from South Chicago Ave
wid=lambda n:{2:9,3:12.3,4:15.6}.get(n,9)                                   # as build-data.py draws them
def heading(q,i):
    a_,b_=q[max(0,i-1)],q[min(len(q)-1,i+1)];l=math.dist(a_[:2],b_[:2]) or 1;return (b_[0]-a_[0])/l,(b_[1]-a_[1])/l
cross=[]
for e in E:
    t=e.get('tags',{})
    if e['type']!='way' or t.get('highway') not in('residential','secondary','tertiary','primary','unclassified','service','busway','secondary_link','primary_link') or t.get('name') in('South Lake Shore Drive','South Harbor Avenue'):continue
    q=geo(e['id'])
    for p,u in zip(q,q[1:]):
        for k in range(5):cross.append((p[0]+(u[0]-p[0])*k/4,p[1]+(u[1]-p[1])*k/4))
med=[];run=[]
for i,(x,z,n) in enumerate(nb):
    ux,uz=heading(nb,i);lx,lz=uz,-ux;best=None
    for j,(u,v,k) in enumerate(sb):
        s=(u-x)*lx+(v-z)*lz;f=(u-x)*ux+(v-z)*uz
        if 5<s<45 and abs(f)<4 and (best is None or abs(f)<best[0]):best=(abs(f),j,s)
    ok=False
    if best:
        k=sb[best[1]][2];g0=wid(n)/2+0.3;g1=best[2]-wid(k)/2-0.3;mid=(g0+g1)/2;cx,cz=x+lx*mid,z+lz*mid
        ok=g1-g0>1.4 and not any(math.dist((cx,cz),c)<9+(g1-g0)/4 for c in cross)
    if ok:run.append((x+lx*g0,z+lz*g0,x+lx*g1,z+lz*g1))
    else:
        if len(run)>1:med.append(run)
        run=[]
if len(run)>1:med.append(run)
print('roadways',[(len(q)*6,[round(v) for v in q[0][:2]],[round(v) for v in q[-1][:2]]) for q in(sb,nb)],'medians',len(med),[len(q)*6 for q in med])
near_x=lambda p:any(math.dist(p,c)<13 for c in cross)
lineof=lambda q:[[round(x,1),round(z,1),n,int(near_x((x,z)))] for x,z,n in q]

# ---- dirt tracks, sidings, parking bays along the Drive, breakwaters
tracks=[r1(geo(e['id'])) for e in E if e['type']=='way' and e.get('tags',{}).get('highway')=='track' and any(inside(*p,l) for l in lands for p in geo(e['id'])[:1]+geo(e['id'])[-1:])]
rails=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('railway')=='rail' and t.get('bridge')!='yes':
        q=geo(e['id'])
        if sum(inside(*p,land2) for p in q)>len(q)*0.6:rails.append(r1(q))
bays=[]
for a_ in D['areas']:
    q=prs(a_['p']);cx=sum(p[0] for p in q)/len(q);cz=sum(p[1] for p in q)/len(q)
    if a_['k']=='parking' and 6570<cx<6630 and 12800<cz<14100:bays.append(r1(q))
brk=[r1(geo(i)[:-1]) for i in(1482388590,1482388591)]
print('tracks',len(tracks),'rails',len(rails),'bays',len(bays))
O=dict(box=[X0,Z0,CELL,gw,gh],coast=r1(coast),river=riv,holes=[r1(pond)]+[r1(q) for q in cells],lands=[r1(q) for q in lands],rock=[[near(coast,(6369,12428)),near(coast,(7473,13615))],[near(coast,(7510,14615)),E1]],
       ground=ground,bush=[v for x,z,k in bush for v in(x,z,round(k*9))],trailers=[v for t_ in trailers for v in t_],steel=[v for t_ in steel for v in t_],yard=[v for t_ in stuff for v in t_],
       sb=lineof(sb),nb=lineof(nb),medians=[[round(v,1) for p in q for v in p] for q in med],tracks=tracks,rails=rails,bays=bays,breakwater=brk)
f=ROOT+'/assets/southworks-data.js'
open(f,'w').write('// Made by tools/build-southworks.py. (c) OpenStreetMap contributors; ground, bushes, trailers and steel measured on the Cook County 2025 aerial.\nexport default '+json.dumps(O,separators=(',',':'))+';\n')
print('size',os.path.getsize(f)//1000,'kB; ground',sum(map(len,ground))//1000,'kB')
