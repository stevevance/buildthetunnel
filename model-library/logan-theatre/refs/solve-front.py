# Solves the front layout (s, y in metres) and four camera positions from marks read off four photos. Run: uv run --with numpy --with scipy python3 solve-front.py
# E = theatre-block-south-end, W = theatre-block-wing, F1/F2 = theatre-front-1/2. Heights then use y = (y_solved - 0.1) * 1.14, to match the LiDAR roof.
import numpy as np
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
P=np.array([[-85.98, 50.95], [-39.2, 11.62], [-48.33, -1.21], [-75.75, 21.56], [-77.58, 19.13], [-52.62, -1.33], [-56.31, -5.72], [-61.53, -12.09], [-68.09, -13.72], [-77.92, -5.57], [-93.2, 6.89], [-86.74, 14.93], [-92.77, 19.55], [-89.03, 23.64], [-99.98, 32.68]])
A=P[1];u=P[0]-A;u/=np.linalg.norm(u);v=np.array([-u[1],u[0]])
print(u,v,[(round(float((p-A)@u),2),round(float((p-A)@v),2)) for p in P])
# windows: id -> list of (photo, x0,x1, floor, top0,top1,bot0,bot1)
obs=[]
def w(ph,i,x0,x1,fl,t0,t1,b0,b1,small=False):
    k='s' if small else ''
    obs.extend([(ph,i+'a',f't{fl}',x0,t0),(ph,i+'b',f't{fl}',x1,t1),(ph,i+'a',f'b{fl}{k}',x0,b0),(ph,i+'b',f'b{fl}{k}',x1,b1)])
w('E','T1',113,175,3,306,298,367,360); w('E','m1',196,214,3,293,291,342,340,True)
w('E','m2',290,310,3,276,272,328,325,True); w('E','T2',337,427,3,265,250,335,327)
w('E','a1',459,492,3,239,233,319,315);w('E','a2',511,547,3,230,222,309,304);w('E','a3',585,625,3,212,206,299,294);w('E','a4',646,690,3,202,195,290,285)
w('E','T2',337,427,2,385,379,455,451);w('E','a2',511,547,2,367,362,443,440);w('E','a4',646,690,2,350,346,437,434)
w('W','T3',457,526,3,293,276,355,345);w('W','a4',415,435,3,304,300,365,361);w('W','a3',385,404,3,312,307,371,367);w('W','a2',350,368,3,323,319,380,376);w('W','a1',326,341,3,330,326,385,382)
w('W','T2',266,310,3,347,337,397,390);w('W','m2',242,252,3,354,352,391,389,True);w('W','m1',196,206,3,367,364,402,400,True);w('W','T1',153,186,3,380,371,422,416)
w('W','T4',717,829,3,215,185,292,276);w('W','a5',871,931,3,176,160,264,253)
w('W','a5',871,931,2,326,318,413,406);w('W','T4',717,829,2,353,337,428,420);w('W','T3',457,526,2,399,389,458,453)
w('F1','a6',757,800,3,253,257,330,334);w('F1','T5',832,919,3,262,271,341,346);w('F1','m5',948,968,3,279,282,330,332,True)
w('F1','a6',757,800,2,386,389,461,463);w('F1','T5',832,919,2,391,397,466,468);w('F1','m5',948,968,2,401,403,456,457,True)
w('F1','a5',285,343,2,339,344,432,435);w('F1','T4',95,235,2,322,334,418,427)
w('F2','a6',706,733,3,461,465,516,520);w('F2','T5',752,805,3,471,481,524,533);w('F2','m5',821,835,3,487,490,524,526,True)
w('F2','a6',711,739,2,559,561,616,617);w('F2','T5',758,812,2,564,569,619,623);w('F2','m5',829,842,2,573,576,614,616,True);w('F2','m6',886,900,2,581,583,622,624,True);w('F2','T6',912,953,2,585,592,633,637);w('F2','a5',388,432,2,506,511,578,583)
def pt(ph,s,y,x,yy):obs.append((ph,s,y,x,yy))
pt('E','S0','par',27,268);pt('W','S0','par',114,353)
pt('E','p1a','t3',236,285);pt('E','p1b','t3',265,280);pt('W','p1a','t3',213,361);pt('W','p1b','t3',233,357)
pt('W','lob0','t2',986,308);pt('F1','lob0','t2',393,348);pt('F1','lob1','t2',725,383);pt('F1','p3a','t2',992,406);pt('F2','p3a','t2',851,577);pt('F2','p3b','t2',876,581);pt('F2','end','t2',1008,601)
pt('F2','lob0','t2',467,515);pt('F2','lob1','t2',692,556)
pt('F2','p2a','t2',46,449);pt('F2','p2b','t2',113,461)
sn=sorted({o[1] for o in obs}-{'S0','end'});yn=sorted({o[2] for o in obs});ph=['E','W','F1','F2']
size={'E':(768,1024)};
def unpack(q):
    c=q[:28].reshape(4,7);s=dict(zip(sn,q[28:28+len(sn)]));s['S0']=0;s['end']=61.1;y=dict(zip(yn,q[28+len(sn):]));return c,s,y
def proj(c,X,p):
    W,H=size.get(p,(1024,768));R=Ro.from_euler('YXZ',c[:3]).as_matrix()
    d=R.T@(X-c[3:6]);return np.array([W/2+c[6]*1000*d[0]/d[2],H/2+c[6]*1000*d[1]/d[2]])
# world X=(x right = s (SE left->NW right), y down=-y, z into facade=d)
def res(q):
    c,s,y=unpack(q);r=[]
    for o in obs: 
        e=proj(c[ph.index(o[0])],np.array([s[o[1]],-y[o[2]],0]),o[0])-np.array(o[3:]);
        r.extend(e*(.3 if o[1]=='end' else 1))
    r.extend((c[:,4]+1.65)*3)   # eye height 1.65
    r.extend((c[:,6]-.76)*15)
    return np.array(r)
gs={'T1':4,'m1':7,'p1':9,'m2':11,'T2':13,'a1':17,'a2':19,'a3':21,'a4':23,'T3':26,'p2':32,'T4':36,'a5':40,'lob':44,'a6':49,'T5':51,'m5':54,'p3':55.5,'m6':57,'T6':58}
s0=[gs[n[:-1]]+(1.2 if n[-1] in 'b' else 7 if n=='lob1' else 0) for n in sn];ys={'par':11.2,'t3':9,'b3':7.4,'b3s':7.6,'t2':6,'b2':4.4,'b2s':4.7}
c0=[-.35,-.0,0,20,-1.65,-20,.76,  .4,0,0,46,-1.65,-20,.76, 0,0,0,42,-1.65,-18,.76, .3,0,0,36,-1.65,-20,.76]
c0=np.array(c0);best=None
for sg in (1,-1):
    c=c0.copy();c[[0,7,14,21]]=np.array([.3,-.6,.05,.35])*sg
    c[1::7]=.2
    r=least_squares(res,np.concatenate([c,s0,[ys[k] for k in yn]]),loss='soft_l1',f_scale=4,max_nfev=600)
    if best is None or r.cost<best.cost:best=r
    print(sg,r.cost)
c,s,y=unpack(best.x);print(np.round(c,3));print({k:round(float(a),2) for k,a in sorted(s.items(),key=lambda t:t[1])});print({k:round(float(a),2) for k,a in y.items()})
rr=res(best.x)[:2*len(obs)].reshape(-1,2);print('rms',np.sqrt((rr**2).mean()));
for o,e in zip(obs,rr):
    if np.abs(e).max()>6: print(o,e.round(1))
def ray(p,x,yy,D):
    W,H=size.get(p,(1024,768));k=c[ph.index(p)];R=Ro.from_euler('YXZ',k[:3]).as_matrix()
    d=R@np.array([(x-W/2)/(k[6]*1000),(yy-H/2)/(k[6]*1000),1]);t=(D-k[5])/d[2];q=k[3:6]+t*d;return round(float(q[0]),2),round(float(-q[1]),2)
for lab,p,x,yy,D in [('mullion lobby arch top','F1',565,228,0),('lobby parapet mid','F1',560,50,0),('urn L top','F1',427,0,-.3),('urn R top','F1',697,48,-.3),('wing parapet R','F1',750,170,0),('wing par far','F1',960,205,0),('lobby cornice R','F1',700,145,-.5),('pil L in','F1',460,380,-.3),('pil R in','F1',668,380,-.3),('arch win L','F1',500,270,0),('arch win R','F1',625,280,0),('arch win bot','F1',560,280,0),('arch out L','F1',484,300,0),('arch out R','F1',640,300,0),('2nd win top','F1',560,357,0),('belt R','F1',850,468,0),('shop top R','F1',850,475,0),('shopL','F1',722,480,0),('shopR','F1',985,480,0),('marq LT','F1',392,405,-.2),('marq front L top','F1',392,405,-3),('marq front R top','F1',668,388,-3),('marq front L bot','F1',392,505,-3),('marq front R bot','F1',668,497,-3),('marq R wall','F1',725,425,-.2),('marq R wallbot','F1',726,515,-.2),('sidew','F1',560,662,0),('band3 y','F1',850,240,0),('par2 stepped','F2',95,205,0),('sill p2','F2',80,545,0),('door top','F2',50,625,0),('belt F2','F2',400,590,0),('m L','F2',465,575,-3),('m R','F2',655,565,-3),('m Rw','F2',697,575,-.2),('sidewalk F2','F2',40,755,0)]: print(lab,ray(p,x,yy,D))
for D in (-1,-2,-3):
  print(D,'sign F2 L top',ray('F2',597,40,D),'N bot',ray('F2',600,432,D),'F1 N bot left',ray('F1',570,226,D),'right far',ray('F1',648,195,D))
