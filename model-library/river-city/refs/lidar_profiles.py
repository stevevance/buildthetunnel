
import numpy as np,sys
P=sys.argv[1]
s=np.load(P+'/IL_Cook_DSM_2022.npy')-178.7; t=np.load(P+'/IL_Cook_DTM_2022.npy')-178.7
W,So,E,N=-87.6365,41.8690,-87.6325,41.8735
KX=111320*np.cos(np.radians(41.87137));KZ=111070
NY,NX=s.shape
def at(a,x,z):
    c=int(((-87.63447+x/KX)-W)/(E-W)*NX); r=int((N-(41.87137-z/KZ))/(N-So)*NY); return a[r,c]
print('Wells DTM y at x=68 / 72 by z:',[(z,round(at(t,68,z),1),round(at(t,72,z),1)) for z in range(-56,45,10)])
print('ground just south of plinth, z=40, DTM by x:',[(x,round(at(t,x,40),1)) for x in range(6,70,6)])
for x in (20,35,50,58): print('N-S DSM x=%d'%x,[(z,round(at(s,x,z),1)) for z in range(24,44,2)])
for z in (0,20): print('E-W DSM z=%d'%z,[(x,round(at(s,x,z),1)) for x in range(54,76,1)])
print('DSM every 3 m, rows z, cols x=-42..46')
print('      '+' '.join('%4d'%x for x in range(-42,48,3)))
for z in range(-54,54,3): print('%4d: '%z+' '.join('%4.0f'%at(s,x,z) for x in range(-42,48,3)))
