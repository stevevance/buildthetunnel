"""1 m grid of ISGS 2022 LiDAR (surface and bare earth) over the training center, in local metres about CENTRE.
Usage: lidar_grid.py <overpass.json> <out dir>. Needs numpy and Pillow. Reports the extent the service returned."""
import json,sys,urllib.parse,urllib.request,io,math
import numpy as np
from PIL import Image
LON0,LAT0=-87.671100,41.881020
KX=111320*math.cos(math.radians(LAT0));KZ=111070
W,E,S,N=-87.67185,-87.67005,41.88040,41.88150
out=sys.argv[2]
def grab(kind):
    base=f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{kind}_2022/ImageServer/exportImage'
    w=600;h=round(w*(N-S)/(E-W))
    q=dict(bbox=f'{W},{S},{E},{N}',bboxSR=4326,imageSR=4326,size=f'{w},{h}',format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor',f='json')
    j=json.load(urllib.request.urlopen(base+'?'+urllib.parse.urlencode(q),timeout=60))
    im=np.array(Image.open(io.BytesIO(urllib.request.urlopen(j['href'],timeout=60).read())),dtype=float)
    print(kind,j['extent'],im.shape);return im*0.3048006096,j['extent']
dsm,x=grab('DSM');dtm,_=grab('DTM')
np.savez(out+'/lidar.npz',dsm=dsm,dtm=dtm,ext=[x['xmin'],x['xmax'],x['ymin'],x['ymax']])
osm=json.load(open(sys.argv[1]))
for e in osm['elements']:
    if e['id'] in (325930649,554566682):
        print(e['id'],[(round((p['lon']-LON0)*KX,2),round((LAT0-p['lat'])*KZ,2)) for p in e['geometry']])
