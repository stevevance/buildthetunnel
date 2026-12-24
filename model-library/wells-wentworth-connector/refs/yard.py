"""The railroad junction at Clark St: rewrites the freight line and adds DATA.yard (the ground between the tracks) in wells-wentworth-connector.js.
Run after prep.py, in the model's folder, with the same command line. It takes the module as it is, so start from prep.py's output."""
import sys;src=open('refs/prep.py').read().split('# ---------- triangulate')[0];exec(src)
from scipy.interpolate import LinearNDInterpolator
js=open('wells-wentworth-connector.js').read();D=json.loads(re.search(r'(?m)^const DATA = (.*);$',js).group(1));dec=lambda k,t,o=D:np.frombuffer(base64.b64decode(o[k]),t)
RAIL=4.40;CL=4.70                                                             # top of rail over the Rock Island and over Clark St
XW,XE=203.5,229.3                                                             # the abutments' faces on Clark St
# ---------- tracks. The freight line to the Rock Island as before; then over the south span, and into the Air Line's south track by x = 289
J=np.array([(107.9,66.9,3.85),(127.9,71.3,3.97),(143.7,74.7,4.12),(154.8,77.2,4.27),(165,79.6,4.4),(172,81.2,4.4),(184.1,83.7,4.4),(190.1,84.9,4.47),(196,85.7,4.58),(204,85.7,4.7),(212,84.5,4.7),(229,81.2,4.7),(236,79.4,4.7),(262,70.4,4.7),(289.4,62.2,4.71)])
FA2=[q for q in FA if q[0]<=110]+[(171,95),(179,93.6),(190,93.3),(200,93.1),(212,91.65),(229,88.35),(240,84.9),(262,75.7),(276,70.8),(289.4,66.1),(294.4,64.55),(299,63.1)]
Fp=gaussian_filter1d(resample(FA2,1.),5,axis=0,mode='nearest');Fp=np.r_[[Fp[0]-d0*i for i in range(20,0,-1)],Fp];Fp=gaussian_filter1d(Fp,2,axis=0,mode='nearest');Fn=frame(Fp,-1);Fs=np.arange(len(Fp))+F0
old=dec('freight','<i2').reshape(-1,2)/40;print('freight moved before f=720 by',abs(old[:740]-Fp[:740]).max().round(3))
fx=lambda x:float(np.interp(x,Fp[400:,0],Fs[400:]));FW,FE,FEND2=fx(XW),fx(XE),fx(289.4);fM=fx(177)
BED0=I([[-20,.5],[200,.5],[270,.42],[390,.42],[425,.5],[460,.72],[500,1.2],[540,1.8],[580,2.3],[620,2.8],[660,3.2],[690,3.45],[715,3.6],[735,3.8],[760,3.95],[790,4.1],[fx(165),RAIL-.2],[fx(188),RAIL-.2],[fx(203),CL-.2],[2000,CL-.2]],Fs)
BED=gaussian_filter1d(BED0,8,mode='nearest');k=smooth(fx(160),fx(170),Fs)*(1-smooth(fx(184),fx(190),Fs));BED=BED*(1-k)+BED0*k
sp=smooth(FW-4,FW-.5,Fs)*(1-smooth(FE+.5,FE+4,Fs))
BL=gaussian_filter1d(I([[-20,-6.7],[380,-6.7],[545,-6.6],[575,-6.1],[610,-4.8],[640,-3.6],[665,-2.7],[690,-2.4],[900,-2.4],[fx(262),-1.9],[2000,-1.9]],Fs),5,mode='nearest');BL=BL*(1-sp)-1.9*sp
BR=gaussian_filter1d(I([[-20,2.6],[565,2.7],[600,3.4],[630,5.6],[650,6.9],[735,6.9],[760,5.6],[790,2.7],[820,2.4],[fx(240),2.4],[fx(275),1.9],[2000,1.9]],Fs),5,mode='nearest');BR=BR*(1-sp)+1.9*sp
print('f: Rock Island',round(fM,1),'span',round(FW,1),round(FE,1),'end',round(FEND2,1),'bed at',BED[int(fM)+20].round(3),BED[int(FW+5)+20].round(3))
# the Rock Island's west track and bed as rock-island-line.js draws them with `raised`
RT=np.array([(200.5,-184.9),(199.5,-163.4),(197.4,-121),(195.4,-102.1),(193.1,-81.3),(188.2,-41.5),(184.6,-10),(183.2,-25.4+30),(181.4,18),(179.6,31.2),(176.1,82.1),(174.4,103.6),(172.9,119.4),(167.5,163.6),(166.6,183.1),(167.8,254.6),(169,326.5)])
W_LL=[(-87.6306145,41.8623971),(-87.6306523,41.8619187),(-87.6306558,41.8618818),(-87.6306647,41.861694),(-87.6306907,41.8614286),(-87.6307117,41.8611536),(-87.6307343,41.8609194),(-87.6307765,41.8604609),(-87.630791,41.8603553),(-87.6307963,41.8602674),(-87.6308143,41.8601252),(-87.6308802,41.8597267),(-87.6308934,41.8595511),(-87.6308765,41.8589075),(-87.6308615,41.8582602)]
RT=np.array([L(*q) for q in W_LL]);rx=lambda z:np.interp(z,RT[:,1],RT[:,0])
rb=lambda z:np.interp(z,[-285,-260,-220,-180,-140,-100,-60,-20,30,145,210],[.14,.32,.95,1.6,2.2,2.8,3.3,3.72,4.19,4.19,4.4])
# ---------- the ground's level: 0.62 m under the nearest rails, weighted by distance; west of x = 165 it runs into the wedge as already drawn
P0=dec('pos','<i2').reshape(-1,3)/np.array([40,100,40]);ix=dec('idx','<u2').reshape(-1,3).copy();cl0=dec('cls','u1').copy();rg0=dec('rgba','u1').reshape(-1,4)
KJ=cKDTree(J[:,:2]);Jd=np.c_[np.arange(108,289,1.),np.interp(np.arange(108,289,1.),J[:,0],J[:,1]),np.interp(np.arange(108,289,1.),J[:,0],J[:,2])];KJ=cKDTree(Jd[:,:2]);KF2=cKDTree(Fp)
oldh=LinearNDInterpolator(P0[:,[0,2]][(P0[:,0]>60)&(P0[:,2]<140)&(P0[:,2]>40)],P0[:,1][(P0[:,0]>60)&(P0[:,2]<140)&(P0[:,2]>40)])
def level(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);d1,i1=KJ.query(np.c_[x,z]);d2,i2=KF2.query(np.c_[x,z]);d3=np.abs(x-rx(z)-2);w=[1/np.maximum(d,1.5)**2 for d in(d1,d2,d3)]
    h=(w[0]*(Jd[i1,2]-.62)+w[1]*(BED[i2]+.2-.62)+w[2]*(rb(z)+.21-.62))/sum(w)
    q=(x>120)&(x<168)&(z>Jd[np.clip((x-108).astype(int),0,180),1])&(z<np.interp(x,Fp[400:,0],Fp[400:,1]));o=np.nan_to_num(oldh(x,z),nan=9)
    s=smooth(141,164,x);return np.where(q&(x<164)&(o<9),(np.minimum(o,3.7)+.012)*(1-s)+h*s,h)
# ---------- outlines: the flat top's edges from the 2025 aerial and the LiDAR; its slopes; its walls
ez=np.arange(-100,XW and 79.5,4.);foot=206.8;SL=1.4
top_e=[(foot-SL*float(rb(z)-.41),z) for z in ez]
fz=lambda x:float(np.interp(x,Fp[400:,0],Fp[400:,1]));jz=lambda x:float(np.interp(x,Jd[:,0],Jd[:,1]))
ZS=141.5
top=Polygon([(rx(-104)+6.1,-104)]+top_e+[(201,79.5),(XW-.9,79.5),(XW-.9,98.5),(foot-SL*3.8,98.5),(foot-SL*3.8,ZS),(rx(ZS)+4,ZS),(rx(200)+1,200),(rx(262)+1,262),(rx(285)-3.4,285),(163.5,281),(158,262),(147.5,235),(140.5,200),(135.5,165),(131.5,135),(128,fz(128)),
   (141,fz(141)),(141,jz(141)),(110,jz(110)),(104,52),(107,43),(122,31),(146,8),(165,-20),(174,-44),(rx(-62)-3,-62),(rx(-70)-1,-70),(rx(-70)+6.1,-70)]).buffer(0)
# round the open corners a little (not the walls')
def slope(p,r):return p.buffer(r,quad_segs=6)
air_=LineString([(Q[0],Q[1]) for Q in Jd]);noslope=unary_union([box(XW-.9,79.5,400,98.5),box(100,ZS,400,400).intersection(box(rx(200)+3,ZS,400,400)),box(rx(ZS)+4,ZS,400,400),
   Polygon([(rx(z)+.5,z) for z in range(137,291,9)]+[(400,290),(400,137)]).difference(box(195,0,400,ZS)),
   Polygon([(60,66),(108,jz(108)),(141,jz(141)),(141,fz(141)),(128,fz(128)),(60,140)]),Polygon([(rx(z)+5,z) for z in range(-130,-44,5)]+[(rx(z)-1,z) for z in range(-45,-131,-5)])])
bank=slope(top,1.4*4.3).difference(top).difference(noslope).intersection(box(0,-125,foot,320))
# east of Clark: the embankment's south side, widened for the freight line
xs=np.r_[np.arange(XE+.9,287,4.),289.6];top2=Polygon([(x,jz(x)+1) for x in xs]+[(x,fz(x)+3.55) for x in xs[::-1]]).buffer(0);bank2=top2.buffer(.92*4.2).difference(top2).intersection(Polygon([(x,fz(x)+3.5) for x in xs]+[(xs[-1],120),(XE+.9,120)]))
yard=unary_union([top,bank,top2,bank2]);tops=unary_union([top,top2])
yard=yard.buffer(-.02).buffer(.02).simplify(.05);yard=unary_union([g for g in getattr(yard,'geoms',[yard]) if g.area>3])
def yh(x,z):
    h=level(x,z);d=shapely.distance(shapely.points(np.c_[x,z]),tops);e=np.asarray(x)>215;h=np.where(e,CL-.60,h);return np.maximum(h-d/np.where(e,.92,np.where(np.asarray(x)>195,1.4,1.5)),.02)
# ---------- what it is, from the aerial: gravel, with the crisp areas of gray ballast stone; grass on the slopes
O2=np.array(Image.open('private/pack-clark/ortho.jpg').convert('RGB'));cc=T.transform(-87.6305,41.8605);n2=O2.shape[0];hf=150/.3048006
gx2,gz2=np.meshgrid(np.arange(90,300,.5),np.arange(-70,300,.5));E_2,N_2=T.transform(C[0]+gx2/KX,C[1]-gz2/KZ);px=((E_2-cc[0]+hf)/(2*hf)*n2).astype(int);py=((cc[1]+hf-N_2)/(2*hf)*n2).astype(int);ok=(px>=0)&(px<n2)&(py>=0)&(py<n2)
a2=np.where(ok[...,None],O2[py.clip(0,n2-1),px.clip(0,n2-1)],150).astype(float);a2=np.stack([gaussian_filter(a2[...,k],3.2) for k in range(3)],-1);blue=gaussian_filter((a2[...,2]-a2[...,0])/np.maximum(a2.mean(2),50),2.2);lum2=a2.mean(2)
G2=lambda g,x,z:g[((np.asarray(z)+70)*2).round().astype(int).clip(0,g.shape[0]-1),((np.asarray(x)-90)*2).round().astype(int).clip(0,g.shape[1]-1)]
TB=.0;cg2=contourpy.contour_generator(gx2[0],gz2[:,0],blue);stone=[]
for c_ in cg2.lines(TB):
    if len(c_)>20 and np.allclose(c_[0],c_[-1]):
        g=Polygon(gaussian_filter1d(c_[:-1],3,axis=0,mode='wrap')).buffer(0).simplify(.2)
        if g.area>40:stone.append(g)
stone=[g.intersection(tops.buffer(-.3)) for g in stone]
rg=np.random.default_rng(9);openb=yard.exterior if yard.geom_type=='Polygon' else unary_union([g.exterior for g in yard.geoms])
openb=openb.difference(unary_union([noslope.buffer(1),box(foot-.6,-90,400,ZS+2),box(rx(-104)-6,-130,rx(-104)+8,-60),tops.buffer(1)]))
cut=[yard.boundary,tops.boundary.intersection(yard),yard.buffer(-.95).boundary.intersection(openb.buffer(1.9)).simplify(.15)]+[g.boundary for g in stone if not g.is_empty]
net=shapely.set_precision(unary_union(cut),.1).segmentize(4.);segs=[l for l in net.geoms if l.geom_type=='LineString'];idx={};pts=[];sg=[]
def pid(q):
    q=(round(q[0],2),round(q[1],2))
    if q not in idx:idx[q]=len(pts);pts.append(q)
    return idx[q]
for l in segs:
    c=[pid(q) for q in l.coords];sg+=[(a,b) for a,b in zip(c,c[1:]) if a!=b]
hx,hz=np.meshgrid(np.arange(90,300,3.4),np.arange(-120,300,2.95));hx=hx+(np.arange(hx.shape[0])%2)[:,None]*1.7;H=np.c_[hx.ravel(),hz.ravel()]+rg.normal(0,.35,(hx.size,2));H=H[shapely.contains_xy(yard,H[:,0],H[:,1])];H=H[shapely.distance(shapely.points(H),net)>1.2]
out=tr.triangulate(dict(vertices=np.r_[np.array(pts),H],segments=np.array(sorted({tuple(sorted(s)) for s in sg}))),'p');V=out['vertices'];T3=out['triangles'];cen=V[T3].mean(1);keep=shapely.contains_xy(yard,cen[:,0],cen[:,1]);T3=T3[keep];cen=cen[keep]
cls=np.where(shapely.contains_xy(tops,cen[:,0],cen[:,1]),1,0)
for g in stone:cls[(cls>0)&shapely.contains_xy(g,cen[:,0],cen[:,1])]=3
key={};nv=[];nc=[];T4=np.zeros_like(T3)
for i,(t,c) in enumerate(zip(T3,cls)):
    for j,v in enumerate(t):
        if (v,c) not in key:key[v,c]=len(nv);nv.append(v);nc.append(c)
        T4[i,j]=key[v,c]
V2=V[nv];nc=np.array(nc);x,z=V2.T;y=yh(x,z);al=np.where(y>.6,1,smooth(0,.85,shapely.distance(shapely.points(V2),openb)))
v=np.clip((G2(lum2,x,z)-95)/130,.15,.9)[:,None];c=np.choose(np.minimum(nc,2)[:,None],[np.array([116,136,64.])*(.85+.3*v),np.array([176,166,144.])*(.80+.40*v),np.array([164,167,165.])*(.82+.34*v)]);c=np.where(((nc==0)&(x>215))[:,None],np.array([138,140,86.])*(.85+.3*v),c);c=np.clip(c+rg.normal(0,4,(len(c),1)),0,228)
# ---------- the old ground: drop what the new covers
inn_=shapely.contains_xy(yard.buffer(-1.0),P0[:,0],P0[:,2]);hi=np.where(inn_,yh(P0[:,0],P0[:,2])-P0[:,1],-9);gone=(hi[ix]>.0).all(1)
low=[(P0[i,0].round(1),P0[i,2].round(1),round(float(hi[i]),2)) for i in np.unique(ix[~gone]) if inn_[i] and hi[i]<-.02];print('old ground standing over the new:',len(low),low[:12]);print('old triangles dropped',int(gone.sum()),'of',len(ix))
# also the old embankment that carried the line's end, east of x = 150 beyond the yard
print('new verts',len(V2),'tris',len(T4),np.bincount(cls),'y',y.min().round(2),y.max().round(2))
# ---------- the sliver between the freight ballast and the park (near the fieldhouse)
# the ground there stopped below the foot of the ballast, so the map showed under it: lift its edge to the ballast's foot
P1=P0.copy();q=P0[:,[0,2]];pq=shapely.points(q);eb=shapely.distance(pq,ballast.boundary);f_=Fs[KF.query(q)[1]];ftx=(P0[:,0]>-20)&(P0[:,0]<71)&(P0[:,2]>126)&(P0[:,2]<240);foot_=Bi(BED,f_)-.45
lift=ftx&(eb<.25)&(P0[:,1]<foot_+.05)&(shapely.distance(pq,bridge)>.15);print('lifted to the ballast',int(lift.sum()),[(P0[k,0].round(1),P0[k,2].round(1),P0[k,1].round(2),foot_[k].round(2)) for k in np.flatnonzero(lift)][:9]);P1[lift,1]=foot_[lift]+.12
Y=np.c_[x,y,z]
# ---------- plants on the bank along Clark St (the aerial's trees) and weeds on the slopes
TREES=[t for t in D['trees'] if not yard.contains(Point(t[0],t[1]))];print('trees kept',len(TREES),'of',len(D['trees']))
for X,Z,h in [(204.6,-88,5),(203.6,-74,6),(204,-61,5.5),(203.2,-48,6.5),(204.6,-36,6),(203.4,-22,7),(204.4,-9,6),(203.2,4,6.5),(204.2,17,7),(203,29,7.5),(204.4,41,7),(202.8,52,8.5),(204.2,62,8),(203.6,72.5,6.5),(204,103,6),(203.2,110,5.5),(203.4,128,5.5),(128.4,20,5),(136,12,4.5),(131.6,170,5)]:
    TREES.append([X,Z,round(float(yh([X],[Z])[0]),2),h])
tf=dec('tufts','<i2').reshape(-1,3);tf=[t for t in tf.tolist() if not yard.contains(Point(t[0]/40,t[2]/40))];e1=Y[T4[:,1]]-Y[T4[:,0]];e2=Y[T4[:,2]]-Y[T4[:,0]];w=np.abs(e1[:,0]*e2[:,2]-e1[:,2]*e2[:,0])*(np.where(cls==0,1,.05))
for i in rg.choice(len(T4),260,p=w/w.sum()):p=rg.dirichlet((1,1,1))@Y[T4[i]];tf.append([round(p[0]*40),round(p[1]*100),round(p[2]*40)])
f=lambda a:base64.b64encode(np.asarray(a).tobytes()).decode();i16=lambda a:f(np.round(a*(np.array([40,100,40]) if a.shape[1]==3 else 40)).astype('<i2'));cm=lambda a:f(np.round(np.asarray(a)*100).astype('<i2'))
D.update(pos=f(np.round(P1*np.array([40,100,40])).astype('<i2')),freight=i16(Fp),bed=cm(BED),bl=cm(BL),br=cm(BR),f2=round(FEND2+.7,2),span=[round(FW,2),round(FE,2)],cross=[round(fx(173.2),2),round(fx(181.4),2)],idx=f(ix[~gone].astype('<u2')),cls=f(cl0[~gone].astype('u1')),trees=TREES,tufts=f(np.array(tf).astype('<i2')),
  yard=dict(pos=i16(Y),rgba=f(np.c_[c,al*255].round().astype('u1')),idx=f(T4.astype('<u2')),cls=f(cls.astype('u1'))),
  yardRing=[round(float(q),1) for p in max(getattr(yard,'geoms',[yard]),key=lambda g:g.area).simplify(.6).exterior.coords for q in p])
open('wells-wentworth-connector.js','w').write(re.sub(r'(?m)^const DATA = .*$',lambda m:'const DATA = '+json.dumps(D,separators=(',',':'))+';',js))
E=lambda x,z:[round(float(v),2) for v in yh([x],[z])]
print('levels',{q:E(*q) for q in[(150,88),(160,86),(188,60),(196,40),(202,110),(195,130),(160,150),(150,220),(130,30),(203,90)]})
im_=Image.new('RGB',(1500,1500),(235,238,225));dr=ImageDraw.Draw(im_)
for t,cc_ in zip(T4,cls):dr.polygon([((Y[i,0]-90)*6,(Y[i,2]+120)*3.6*1) for i in t],fill=tuple(int(q) for q in c[t].mean(0)))
im_.resize((750,750)).save('private/yard.png')
