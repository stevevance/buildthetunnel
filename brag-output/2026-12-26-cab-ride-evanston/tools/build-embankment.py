# The embankment as it is, for assets/embankment.js: cross-sections of the bare earth (cache/lidar-1ft.npz, Cook County's 2022 LiDAR at 1 ft, ISGS) from
# the west side of our tracks to the east side of the CTA's, block by block between the street bridges, with the retaining walls where the ground drops
# too steeply for a bank. Run after tools/build-data.py:   uv run --no-project --with numpy python tools/build-embankment.py
import json,math,os,subprocess
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=open(ROOT+'/tools/build-data.py').read();exec(src[:src.index('def resample')].replace('lidar.npz','lidar-1ft.npz').replace("os.path.dirname(os.path.dirname(os.path.abspath(__file__)))",repr(ROOT)))
d=json.loads(subprocess.run(['node','--input-type=module','-e',f"import m from '{ROOT}/assets/data.js';process.stdout.write(JSON.stringify(m))"],capture_output=True,check=True).stdout)
W=np.array(d['w']);E=np.array(d['e']);C=np.array(d['cta'][4]);cl=lambda a:np.concatenate([[0],np.cumsum(np.hypot(np.diff(a[:,0]),np.diff(a[:,2])))]);cw,cc=cl(W),cl(C)
at=lambda A,c,D:np.array([np.interp(D,c,A[:,k]) for k in(0,1,2)])
def dirw(D):t=at(W,cw,D+4)-at(W,cw,D-4);l=math.hypot(t[0],t[2]);return t[0]/l,t[2]/l
def pt(D,s):p=at(W,cw,D);t=dirw(D);return p[0]-t[1]*s,p[2]+t[0]*s
def near(x,z):i=int(np.hypot(W[:,0]-x,W[:,2]-z).argmin());t=dirw(cw[i]);return cw[i]+(x-W[i,0])*t[0]+(z-W[i,2])*t[1],-(x-W[i,0])*t[1]+(z-W[i,2])*t[0]
Cd=np.array([near(p[0],p[2]) for p in C]);END=4876.2;SMAX=56
ok=(Cd[:,0]>1520)&(Cd[:,0]<4330)&(np.arange(len(C))>10);Cok=Cd[ok];order=np.argsort(Cok[:,0]);cs=lambda D:float(np.interp(D,Cok[order,0],Cok[order,1]));cy=lambda D:float(np.interp(D,Cok[order,0],C[ok][order,1]))
gE=lambda D:float(np.interp(D,cw[::20],[ (lambda p:near(*p)[1])((lambda q:(q[0],q[2]))(E[int(np.hypot(E[:,0]-a,E[:,2]-b).argmin())])) for a,b in W[::20][:,[0,2]]])) if False else 4.2
cspan=[[near(*at(C,cc,q)[[0,2]]) for q in s] for s in d['ctaBridges'][4]]
def skew(D):                                 # metres along our track per metre to its right, along the street
    best=None
    for r in d['roads']:
        if r['k'] in('footway','path','cycleway','pedestrian','service'):continue
        q=np.array(r['p']).reshape(-1,2)
        for a,b in zip(q,q[1:]):
            if math.dist(a,b)<1 or min(math.dist(a,pt(D,0)),math.dist(b,pt(D,0)))>90:continue
            (da,sa),(db,sb)=near(*a),near(*b)
            if (sa-1)*(sb-1)<0 and abs(sa-sb)>2:
                x=da+(db-da)*(1-sa)/(sb-sa)
                if abs(x-D)<14 and(best is None or r['w']>best[0]):best=(r['w'],(db-da)/(sb-sa))
    return best[1] if best else 0.0
S_=np.arange(-20,SMAX+.1,1.0);blocks=[];B=d['bridges'];ed=[(None,0.0)]+[(k,None) for k in range(len(B)) if B[k][0]<END]
def edge(k,side):                            # the street's edge as d(s)
    a,b=B[k];D=b if side else a;m=[c for c in cspan if abs((c[0][0]+c[1][0])/2-(a+b)/2)<40 and 1540<(a+b)/2<4260];sk=skew((a+b)/2)
    if m and not sk:c=m[0][1 if side else 0];sk=(c[0]-D)/c[1]                  # (no street found: the CTA's bridge says)
    return (D,max(-1.1,min(1.1,sk)))
fence=[(0.0,0.0)];spans=[k for k in range(len(B)) if B[k][0]<END+1]
pairs_=[];prev=(0.0,0.0)
for k in spans:pairs_.append((prev,edge(k,0)));prev=edge(k,1)
stat=[]
for (a,ka),(b,kb) in pairs_:
    mid=(a+b)/2;cta=1550<mid<4290;n=max(2,int(round((b-a)/4)));H=[];
    for i in range(n+1):
        u=i/n;Dk=lambda s:(a+ka*s)*(1-u)+(b+kb*s)*u;inn=lambda s,k:min(max(Dk(s)+k,a+ka*s+3.5),b+kb*s-3.5);D0=Dk(0)
        z=[];
        for s in S_:
            v=[lid('DTM',*pt(inn(s,k),s)) for k in(-5,-2.5,0,2.5,5)];z.append(np.nanmedian(v))
        z=np.array(z);bed=np.median(z[(S_>=-1)&(S_<=4)]);y=float(at(W,cw,D0)[1])-.42;r=z-bed
        c=cs(D0) if cta else None;yc=cy(D0)-.42 if cta else None
        if cta:
            cb=np.median(r[np.abs(S_-c)<=2]);corr=np.interp(S_,[5.5,c-2.5],[y,yc-cb])
        else:corr=np.full(len(S_),y)
        h=r+corr;hi=c+3 if cta else 5
        # out from the last track on each side the bank goes down to the film's flat ground: scaled so that its foot is at 0
        for sg,e in((-1,-3),(1,hi)):
            q=[j for j in range(len(S_)) if (S_[j]-e)*sg>0 and abs(S_[j]-e)<(17 if sg<0 else 14)];q.sort(key=lambda j:abs(S_[j]-e));top=y if sg<0 else(yc if cta else y)
            lo=np.nanpercentile(h[q],10);f=top/(top-lo) if top-lo>.6 else 1.0;done=False
            for j in q:
                h[j]=top+(h[j]-top)*f
                if h[j]<.3 or done:h[j]=0;done=True
            for j in range(len(S_)):
                if (S_[j]-e)*sg>0 and j not in q:h[j]=0
        h=np.minimum(h,np.interp(S_,[5.5,c-2.5],[y,yc]) if cta else y);h[(S_>=-3)&(S_<=7)]=np.minimum(h[(S_>=-3)&(S_<=7)],y)
        if cta:h[np.abs(S_-c)<=3]=yc
        h[(S_>-3)&(S_<7)]=y;H.append(np.maximum(h,0))
    H=np.array(H);G=H.copy()
    for i in range(len(H)):G[i]=np.median(H[max(0,i-1):i+2],0)
    H=G;X=np.tile(S_,(len(H),1));N=len(H);mark=[{} for _ in H]                         # mark: per section, wall number -> the column it stands after
    # where each section is steep: [first column, last, middle, top, bottom]
    runs=[]
    for i,h in enumerate(H):
        o=[];j=0
        while j<len(h)-1:
            if abs(h[j+1]-h[j])>.6:
                k=j;sg=np.sign(h[j+1]-h[j])
                while k<len(h)-1 and (h[k+1]-h[k])*sg>.5:k+=1
                if abs(h[k]-h[j])>.95:o.append((j,k,(S_[j]+S_[k])/2,float(h[j]),float(h[k])))
                j=k
            else:j+=1
        runs.append(o)
    # joined along the track into walls; short ones are noise, gaps are filled (trees over the wall hide it from the LiDAR)
    walls=[]
    for i in range(N):
        for r in runs[i]:
            c=[w for w in walls if i-w[-1][0]<=9 and i>w[-1][0] and abs(w[-1][1][2]-r[2])<1.2+.35*(i-w[-1][0]) and (w[-1][1][3]>w[-1][1][4])==(r[3]>r[4])]
            if c:min(c,key=lambda w:abs(w[-1][1][2]-r[2])).append((i,r))
            else:walls.append([(i,r)])
    out=[]
    for sg in(-1,1):                             # the outer walls: one per side for the whole block, if a fifth of it shows one
        q=[(i,r) for w in walls for i,r in w if (r[2]<-4 if sg<0 else r[2]>((cs((a+b)/2) if cta else 4)+3)) and (r[3]<r[4])==(sg<0) and min(r[3],r[4])<.9]
        by={}
        for i,r in q:
            if i not in by or abs(r[2])>abs(by[i][2]):by[i]=r
        if len(by)>=max(3,.2*N) and mid>1150:out.append((sg,sorted(by.items()),0,N-1))
    inner=[w for w in walls if len(w)>=6 and w[len(w)//2][1][2]>4 and cta and w[len(w)//2][1][2]<cs((a+b)/2)-1.5]
    out+=[(0,w,w[0][0],w[-1][0]) for w in inner]
    flag=np.zeros((N,len(S_)),int)
    for sg,w,i0,i1 in out:
        ii=np.array([i for i,_ in w]);sm=lambda v:np.array([np.median(v[max(0,k-3):k+4]) for k in range(len(v))]);f=lambda v:np.interp(np.arange(i0,i1+1),ii,sm(np.array(v)))
        up=w[len(w)//2][1][4]>w[len(w)//2][1][3];M=f([r[2] for _,r in w]);T=f([max(r[3],r[4]) for _,r in w]);L_=f([min(r[3],r[4]) for _,r in w]);cols=[]
        M=np.convolve(np.pad(M,2,mode='edge'),np.ones(5)/5,'valid')
        for n_,i in enumerate(range(i0,i1+1)):
            m=M[n_];j=int(np.searchsorted(S_,m)-1);t=T[n_];l=0.0 if sg else L_[n_];X[i,j]=m-.03;X[i,j+1]=m+.03;cols.append(j)
            hiS=range(j+1,len(S_)) if up else range(j,-1,-1);loS=range(j,-1,-1) if up else range(j+1,len(S_));z=H[i].copy();z[j+1 if up else j]=t;z[j if up else j+1]=l
            for q in hiS:                        # above it the bank is no lower than the wall's top
                if abs(S_[q]-m)>6 or H[i,q]>=t and abs(S_[q]-m)>1.5:break
                z[q]=max(z[q],t)
            for q in loS:
                if sg:z[q]=0
                elif abs(S_[q]-m)>3.5:break
                else:z[q]=min(z[q],l+.15)
            H[i]=z;stat.append(t-l)
        for n_ in range(len(cols)-1):
            for i_,c_ in((i0+n_,cols[n_]),(i0+n_+1,cols[n_+1])):        # where it moves to the next column, both sections' points stand on the wall
                for q in range(min(cols[n_:n_+2]),max(cols[n_:n_+2])+2):
                    if not c_<=q<=c_+1:X[i_,q]=X[i_,c_]-.01 if q<c_ else X[i_,c_+1]+.01
            for q in {cols[n_],cols[n_+1]}|set(range(min(cols[n_:n_+2]),max(cols[n_:n_+2])+1)):flag[i0+n_,q]=1
    wall=flag
    use=[j for j in range(len(S_)) if H[:,max(0,j-1):j+2].max()>0];j0,j1=use[0],use[-1]
    blocks.append(dict(a=[round(a,2),round(ka,3)],b=[round(b,2),round(kb,3)],n=n,s0=int(S_[j0]),m=j1-j0+1,h=[int(round(v*100)) for v in H[:,j0:j1+1].ravel()],x=[int(round(v*100)) for v in (X-S_)[:,j0:j1+1].ravel()],w=''.join(map(str,wall[:,j0:j1+1].ravel())),cta=int(cta)))
    print(round(a),round(b),'skew %.2f %.2f'%(ka,kb),'s %d..%d'%(S_[j0],S_[j1]),'walls',[(o[0],o[2],o[3],round(float(np.median([r[2] for _,r in o[1]])),1),round(float(np.median([abs(r[3]-r[4]) for _,r in o[1]])),1)) for o in out])
print('wall heights: median %.1f, 90%% %.1f'%(np.median(stat),np.percentile(stat,90)))
open(ROOT+'/assets/embankment-data.js','w').write('// Made by tools/build-embankment.py from Cook County 2022 LiDAR (ISGS). Sections between street bridges: a, b = [d, d per metre right] of the two streets\' edges;\n// n+1 sections of m points from s0 metres right of our track, a metre apart: h = height (cm), x = shift (cm), w = 1 where a retaining wall starts.\nexport default '+json.dumps(blocks,separators=(',',':'))+';\n')
