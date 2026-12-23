import numpy as np
from scipy import ndimage as nd
l=np.load('low.npy') # .5ft, row0 v=230, col0 u=-400
s=nd.gaussian_filter(np.clip(l,0,70),4)
mx=nd.maximum_filter(s,size=31)
out=[]
def inside(u,v):
    if -366<u<-49 and -56<v<187 and not (u>-119 and v>118): return True
    if -372<u<-215 and -212<v<-55: return True      # 625 + deck
    if -194<u<-49 and -112<v<-34: return True
    if 200<u<349 and 111<v<192: return True
    if 32<u<181 and 10<v<92: return True
    if -60<u<40 and -95<v<75 and (v-u<62 and v-u>-45): return True
    if u>30 and v<60 and u<347: 
        return not (s_at(u,v)>34 and v<-105 and u<190 and not(146<u)) and not ((u-161)**2+(v+130)**2<200)
    if 130<u<349 and v>52 and v<u-40: return True
    return False
def s_at(u,v): return s[int((230-v)*2),int((u+400)*2)]
ys,xs=np.where((s==mx)&(s>9)&(s<62))
for y,x in zip(ys,xs):
    u,v=x/2-400,230-y/2
    if v>209 or u<-392 or u>364: continue
    if inside(u,v): continue
    # canopy radius: distance where height falls below half
    r=2
    for q in range(2,40):
        a=np.linspace(0,2*np.pi,16,endpoint=False); yy=np.clip((y+q*np.sin(a)).astype(int),0,l.shape[0]-1); xx=np.clip((x+q*np.cos(a)).astype(int),0,l.shape[1]-1)
        if np.median(s[yy,xx])<s[y,x]*.45: r=q/2; break
    out.append((round(u),round(v),round(float(np.percentile(l[max(0,y-6):y+7,max(0,x-6):x+7],90))),round(min(r,17))))
print(len(out),out)
