"""2022 ISGS LiDAR over the former Cook County Hospital, on a 0.25 m local grid, with OSM's outlines on top.
x east, z south of ORIGIN, metres, heights above Y0. Fetches the two service tiles into a scratch folder.
Run: uv run --with numpy,matplotlib,tifffile python survey.py <scratch folder>"""
import json,os,sys,urllib.request,urllib.parse
import numpy as np
O=(-87.67270,41.87384); KX=111320*np.cos(np.radians(O[1])); KZ=111070; Y0=180.8
def loc(lo,la): return ((lo-O[0])*KX,(O[1]-la)*KZ)
def grids(d):
  import tifffile
  g={}
  for s in('DSM','DTM'):
    f=os.path.join(d,s+'.tif')
    if not os.path.exists(f):
      q=dict(bbox='%f,%f,%f,%f'%(O[0]-95/KX,O[1]-45/KZ,O[0]+95/KX,O[1]+35/KZ),bboxSR=4326,imageSR=4326,size='760,320',format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor',adjustAspectRatio='false',f='image') # without adjustAspectRatio=false the server pads the tile and walls land metres off
      urllib.request.urlretrieve('https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/exportImage?'%s+urllib.parse.urlencode(q),f)
    a=tifffile.imread(f).astype(float)*.3048006096; a[a<100]=np.nan; g[s]=a
  return np.arange(-95+.125,95,.25),np.arange(-35+.125,45,.25),g
def osm():
  return {e['id']:[loc(p['lon'],p['lat']) for p in e['geometry']] for e in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'osm.json')))['elements'] if e['id'] in(1504318156,1504318157,209825217,1504318158)}
if __name__=='__main__':
  import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
  xs,zs,g=grids(sys.argv[1]); H=g['DSM']-Y0
  o=osm()
  for k,v in o.items(): print(k,[(round(float(a),1),round(float(b),1)) for a,b in v])
  fig,ax=plt.subplots(figsize=(19,8.6)); m=ax.pcolormesh(xs,zs,H,cmap='nipy_spectral',vmin=0,vmax=48); fig.colorbar(m,shrink=.7,pad=.01)
  for v in o.values(): ax.plot(*zip(*v),'w-',lw=1)
  for x in range(-86,88,6):
    for z in range(-14,20,4):
      i,j=np.searchsorted(zs,z),np.searchsorted(xs,x); ax.text(x,z,'%.1f'%np.nanmedian(H[i-1:i+2,j-1:j+2]),fontsize=6,color='w',ha='center',va='center',bbox=dict(fc='k',ec='none',alpha=.45,pad=.4))
  ax.set_aspect('equal'); ax.invert_yaxis(); ax.set_xticks(range(-90,95,10)); ax.set_title('2022 LiDAR (ISGS), metres above %.1f m NAVD88; white: OpenStreetMap'%Y0); fig.tight_layout(); fig.savefig('lidar-heights.png',dpi=95)
  D=g['DTM']
  for z in(-26,-20,-17,-13,22,28,35): print('ground z',z,[round(float(D[np.searchsorted(zs,z),np.searchsorted(xs,x)]),2) for x in range(-90,91,15)])
  # walls: the first cell from the north, and from the south, that stands over 15 m
  for x in range(-86,88,4):
    c=H[:,np.searchsorted(xs,x)]; w=np.where(c>15)[0]; w=w[(zs[w]>-20)]; print(x,'N %.1f S %.1f'%(zs[w[0]],zs[w[-1]]) if len(w) else '-',end=' | ')
  for z in(-8,0,6): r=np.where(H[np.searchsorted(zs,z)]>15)[0]; print('\nz',z,'W %.1f E %.1f'%(xs[r[0]],xs[r[-1]]),end='')
