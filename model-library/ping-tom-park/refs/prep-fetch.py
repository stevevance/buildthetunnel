# bigger box: ortho 0.5ft and DTM/DSM 2ft in EPSG:3435
import re,sys,json,io
src=open('/Users/stevevance/Sites/BuildTheTunnel/brag-output/2026-11-24-cab-ride-hyde-rogers/tools/site-pack.py').read()
sys.argv=['x','t','-87.6345','41.8571','330','/tmp/ptp']
exec(src.split('def osm():')[0]); exec('def tile'+src.split('def tile')[1].split('def commons')[0])
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as ex:
    a=ex.submit(grid,B%'DTM',F,2,1);b=ex.submit(grid,B%'DSM',F,2,1);c=ex.submit(grid,'https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer',dict(format='jpg'),0.5,4)
    np.save('dtm.npy',np.array(a.result(),dtype='float32')*.3048006);np.save('dsm.npy',np.array(b.result(),dtype='float32')*.3048006);c.result().save('big.png')
json.dump(BOX,open('box.json','w'));print(BOX,c.result().size,np.load('dtm.npy').shape)
