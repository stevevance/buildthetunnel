from lidar_grid import *  # needs DTM.tif and DSM.tif beside it: see steelworkers-park-ore-walls.md
# low walls: robust top + edges per 20 m; tops from the 60th percentile along the centre
def ridge(nm,x0,x1,z0,sl,step=60):
    print(nm,end=': ')
    for x in range(x0,x1,step):
        xs=np.arange(x,min(x+step,x1),.5); 
        prof=[float(np.median([at(S,a,z0+sl*(a-x0)+q) for a in xs])) for q in np.arange(-2.5,2.6,.5)]
        print(x,np.round(prof,1).tolist())
ridge('D',-370,312,-52.0,-.0162,170); ridge('C',-370,312,-43,-.0147,170); ridge('E',168,320,-45,-.012,75)
ridge('D-angled',314,342,-62.0,.25,7)
# buttress teeth on B: offsets 3 m off the axis on each side, along x
xs=np.arange(-380,320,.5)
for nm,z0,sl in (('A',46,-.0155),('B',-11,-.0147)):
  for off in (-3.5,-3,3,3.5):
    v=np.array([at(S,x,z0+sl*x+off) for x in xs]); hi=v>188.5
    runs=[];i=0
    while i<len(hi):
        if hi[i]:
            j=i
            while j+1<len(hi) and hi[j+1]: j+=1
            runs.append((float(xs[i]),(j-i+1)*.5)); i=j+1
        else:i+=1
    print(nm,off,len(runs),runs[:42])
print('cross wall W', [(z,[round(float(at(S,x,z)),1) for x in np.arange(-376,-358,1)]) for z in (5,15,25,35,57)])
# crisp top edges: fraction profile, 1 ft steps, east clean stretch
for nm,z0,sl,x0,x1 in (('A',46,-.0155,180,250),('B',-11,-.0147,180,250),('A',46,-.0155,352,374),('B',-11,-.0147,350,372)):
    q=np.arange(-4,4.01,.25); print(nm,x0,[(float(a),round(float(np.median([at(S,x,z0+sl*x+a) for x in np.arange(x0,x1,.5)])),1)) for a in q])
print('ends A',[(x,[round(float(at(S,x,z)),1) for z in np.arange(34,46,1)]) for x in range(370,384,2)])
print('ends B',[(x,[round(float(at(S,x,z)),1) for z in np.arange(-24,-12,1)]) for x in range(370,384,2)])
print('DTM grid x -400..420 step 40'); 
for z in (-75,-68,-57,-48,-35,-25,0,15,30,36,54,60,75): print(z,np.round([np.nanmedian([at(D,x+a,z+b) for a in(-4,0,4) for b in(-1,0,1)]) for x in range(-400,421,40)],1).tolist())
