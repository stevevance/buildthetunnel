# The City of Chicago's building footprints (data portal, syp8-uezg) along the branch, for their story counts.
#   python3 -I tools/fetch-footprints.py cache/city-footprints.json
import json,ssl,sys,urllib.parse,urllib.request
x=ssl.create_default_context(cafile='/opt/homebrew/etc/ca-certificates/cert.pem')
def get(**k):
    u='https://data.cityofchicago.org/resource/syp8-uezg.json?'+urllib.parse.urlencode({'$'+a:b for a,b in k.items()})
    return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'site-research/1.0'}),timeout=200,context=x).read())
one=get(limit=1);print({k:(v if k!='the_geom' else '...') for k,v in one[0].items()})
r=get(select=','.join(k for k in('the_geom','stories','no_stories','year_built','bldg_sq_fo') if k in one[0]) or 'the_geom',where='within_box(the_geom,41.785,-87.596,41.7225,-87.515)',limit=40000)
json.dump(r,open(sys.argv[1],'w'));print(len(r))
