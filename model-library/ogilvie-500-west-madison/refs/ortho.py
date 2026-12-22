import math,json,urllib.parse,urllib.request,sys,os
o=os.path.dirname(os.path.abspath(__file__));C=(-87.640508,41.88382)
R=6378137;mx=lambda lon:math.radians(lon)*R;my=lambda lat:math.log(math.tan(math.pi/4+math.radians(lat)/2))*R
W,So,E,N=-87.6416,41.8820,-87.6393,41.8862
x0,x1,y0,y1=mx(W),mx(E),my(So),my(N);w=1600;h=round(w*(y1-y0)/(x1-x0))
q=urllib.parse.urlencode(dict(bbox=f"{x0},{y0},{x1},{y1}",bboxSR=3857,imageSR=3857,size=f"{w},{h}",format="jpg",f="image"))
open(o+"/ortho-2025.jpg","wb").write(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?"+q,timeout=70).read());print(w,h)
