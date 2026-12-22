"""Downloads the 2022 LiDAR ground (DTM) and surface (DSM) as 0.5 m grids in local metres' lon/lat extent (float32 tiff, US ft NAVD88)."""
import urllib.request,urllib.parse,json,sys
W,S,E,N=-87.6655,41.9103,-87.6558,41.9176
import math
w=round((E-W)*111320*math.cos(math.radians(41.914))*2); h=round((N-S)*111070*2)
for k in('DTM','DSM'):
    q=dict(bbox=f'{W},{S},{E},{N}',bboxSR=4326,imageSR=4326,size=f'{w},{h}',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',adjustAspectRatio='false',f='image')
    u=f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{k}_2022/ImageServer/exportImage?'+urllib.parse.urlencode(q)
    b=urllib.request.urlopen(u,timeout=120).read(); open(f'{sys.argv[1]}/{k}.tif','wb').write(b); print(k,w,h,len(b))
