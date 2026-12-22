"""Download the chosen Commons photos at 1600 px (or their full size) and draw numbered contact sheets."""
import json,time,urllib.request,os,sys
from PIL import Image,ImageOps,ImageDraw
C=json.load(open('commons.json'))
PICK={'temple-lobby-model':'Lobby PC160186.jpg','temple-atop':'Atop Chicago (5394336267).jpg','temple-bars':'Bars and Buildings (16726884230).jpg','temple-1974':'1974-GM050-905 (4158375232).jpg','temple-1941':next(k[5:] for k in C if 'NBY 415204' in k),'temple-public':'ChicagoTemple.jpg','both-2010b':next(k[5:] for k in C if 'North Clark St.' in k),'temple-clark-lobby':'Entrance PC160279.jpg','temple-sky2024':'Chicago Picasso (September 2024) 4 (54285583397).jpg','both-2008':'031508 - Daley Plaza - Chicago (2336617394).jpg','temple-1':'Chicago - Temple - 01.jpg','temple-2':'Chicago Temple Building 01.jpg','temple-3':'Methodist Temple (Chicago).jpg','temple-4':'Chicago Temple Building2.jpg','temple-5':'Chicago Temple Building (First United Methodist Church).jpg','temple-6':'Chicago Temple Building3.jpg','temple-clark-door':'Clark St Entrance PA170077.jpg','temple-west':'First Methodist PC160284.jpg','temple-skychapel':'Sky Chapel (exterior) PC160259.jpg','temple-2639':'Chicago Temple (2639627898).jpg',
'county-1':'Cook County Adm. Building - Exterior 1 (8401383640).jpg','county-2':'Cook County Adm. Building - Exterior 2 (8401384086).jpg','county-3':'Cook County Adm. Building - Exterior 3 (8401381552).jpg','county-4':'Cook County Adm. Building - Exterior 4 (8400292097).jpg','county-2024':'Chicago-20240927-109 (54286896620) closeup Cook County building.jpg','county-ken1':'Cook County Administration Building (9181641122) (1).jpg','county-ken2':'Cook County Administration Building (9181641122) (2).jpg','both-2024':'Daley Plaza 20241014 135703 (54069227735).jpg','both-2010':'Harris Bank Ticker Taped (4691888440).jpg','both-2017':'First United Methodist Church (34656645943).jpg'}
def main():
    for n,t in PICK.items():
        f=n+'.jpg'
        if os.path.exists(f): continue
        for k in range(3):
            try:
                r=urllib.request.Request(C['File:'+t]['url'],headers={'User-Agent':'ModelResearch/1.0 (generic client)'}); open(f,'wb').write(urllib.request.urlopen(r,timeout=40).read()); break
            except Exception as e: print(n,e); time.sleep(8)
        time.sleep(1)
    L=list(PICK)
    for s,part in enumerate((L[:10],L[10:])):
        W=Image.new('RGB',(1900,1240),'white'); d=ImageDraw.Draw(W)
        for i,n in enumerate(part):
            if os.path.exists(n+'.jpg'): W.paste(ImageOps.contain(Image.open(n+'.jpg').convert('RGB'),(376,600)),(i%5*380,i//5*620+14)); d.text((i%5*380,i//5*620),n,fill='red')
        W.save(sys.argv[1]+f'/sheet{s}.jpg')
if __name__=='__main__': main()
