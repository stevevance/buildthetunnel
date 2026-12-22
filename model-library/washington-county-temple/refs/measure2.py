"""Second pass: the county building's girder ledge, the Temple's steps, light court and spire profile, and the court link."""
from measure import *
G=180.8; D=L['d22']-G; E=L['d18']-G
def med(x0,x1,z0,z1,A=D): 
    m=(X>=x0)&(X<=x1)&(Z>=z0)&(Z<=z1); v=A[m]; v=v if v.size else np.array([np.nan]); v=v[~np.isnan(v)]; v=v if v.size else np.array([-9.]); return [round(float(q),1) for q in np.nanpercentile(v,[10,50,90])]
print('ledge N z rows',[(round(float(z),1),med(5,40,z-.1,z+.1)) for z in np.arange(-29,-24.5,.3)])
print('ledge W x rows',[(round(float(x),1),med(x-.1,x+.1,-20,5)) for x in np.arange(-8,-2.5,.3)])
print('ledge E',[(round(float(x),1),med(x-.1,x+.1,-20,5)) for x in np.arange(47.5,51,.3)])
print('ledge S(west end)',[(round(float(z),1),med(-4,-1,z-.1,z+.1)) for z in np.arange(9,13,.3)])
print('annex x profile z=20',[(int(x),med(x-.2,x+.2,17,23)[1]) for x in range(-22,48,2)])
print('annex z profile x=20',[(int(z),med(15,25,z-.2,z+.2)[1]) for z in range(8,33)])
print('temple axis x=-34.7 along z',[(round(float(z)),med(-36,-33.5,z-.3,z+.3)[1]) for z in np.arange(-29,31,1)])
print('temple x at z=0',[(int(x),med(x-.2,x+.2,-3,3)[1]) for x in range(-48,-17)])
print('temple x at z=20',[(int(x),med(x-.2,x+.2,17,25)[1]) for x in range(-48,-17)])
for n,A in (('22',D),('18',E)):
    m=(X>-37)&(X<-32)&(Z>-19)&(Z<-14)&(A>135); w=(A[m]-134); cx,cz=(X[m]*w).sum()/w.sum(),(Z[m]*w).sum()/w.sum(); R=np.hypot(X-cx,Z-cz)
    print(n,'spire centre',round(cx,2),round(cz,2),'max',round(float(np.nanmax(A[R<3])),2),'radius:median', [(round(float(r),1),round(float(np.median(A[(R>=r-.15)&(R<r+.15)])),1)) for r in np.arange(.15,13,.6)])
for i in (145625876,124873920):
    pass
c=np.percentile(D[(X>27)&(X<36)&(Z>-9)&(Z<1)],[50,90]); print('rooftop unit',c,'west mech strip',med(-4,7,-22,5),med(-3,5,-22,-10))
