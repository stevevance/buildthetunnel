"""Download the ISGS elevation surfaces as float TIFFs over the two buildings and draw them.
Grid: UTM 16N (EPSG:26916), 0.3 m cells; values are NAVD88 US survey feet, converted to metres."""
import urllib.request, urllib.parse, numpy as np, os
from PIL import Image
# Bounding box in UTM metres, west/south/east/north, set from the OSM ways plus a margin
BBOX=(447650,4636925,447790,4637010); CELL=0.3
W=round((BBOX[2]-BBOX[0])/CELL); H=round((BBOX[3]-BBOX[1])/CELL)
def grid(svc):
    f=svc+'.tif'
    if not os.path.exists(f):
        q=urllib.parse.urlencode(dict(bbox=','.join(map(str,BBOX)),bboxSR=26916,imageSR=26916,size=f'{W},{H}',format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor',f='image'))
        r=urllib.request.Request(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/exportImage?{q}',headers={'User-Agent':'ModelResearch/1.0'})
        open(f,'wb').write(urllib.request.urlopen(r,timeout=90).read())
    a=np.array(Image.open(f)).astype(float); a[(a<400)|(a>3000)]=np.nan
    return a*0.3048006096
if __name__=='__main__':
    for s in ['IL_Cook_DTM_2022','IL_Cook_DSM_2022','IL_Cook_DEM_2018','IL_Cook_DSM_2018']:
        try:
            a=grid(s); print(s,a.shape,np.nanmin(a),np.nanmax(a),np.nanpercentile(a,[5,50,95]))
        except Exception as e: print(s,e)
