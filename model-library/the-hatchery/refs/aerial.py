# Cook County 2025 orthophoto crops in local metres; the size keeps square metres by asking in Web Mercator
import urllib.request,urllib.parse,math,sys
LON,LAT=-87.70521,41.88397;KX=111320*math.cos(math.radians(LAT));KY=111070
def crop(x0,z0,x1,z1,ppm,out):
    m=lambda x,z:(math.radians(LON+x/KX)*6378137,math.log(math.tan(math.pi/4+math.radians(LAT-z/KY)/2))*6378137)
    a,b=m(x0,z1),m(x1,z0)
    p=dict(bbox=f"{a[0]},{a[1]},{b[0]},{b[1]}",bboxSR=3857,imageSR=3857,size=f"{int((x1-x0)*ppm)},{int((z1-z0)*ppm)}",format="jpg",f="image")
    r=urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?"+urllib.parse.urlencode(p),timeout=60).read()
    open(out,"wb").write(r);print(out,len(r))
crop(-76,-32,-6,38,16,"aw.jpg");crop(50,-26,112,36,12,"ae.jpg");crop(-76,-32,110,38,10,"all.jpg")
