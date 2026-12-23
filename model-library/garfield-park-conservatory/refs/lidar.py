"""Reads the rasters fetch_rasters.py saved: surface above ground, as a picture with a metre grid and as profiles."""
import sys, numpy as np
from PIL import Image, ImageDraw
P = sys.argv[1]
X0, X1, Z0, Z1 = -130, 135, -115, 185
# resampled to square .25 m cells
S = .25
load = lambda n: np.array(Image.open(f'{P}/{n}.tif').resize((1060, 1200), Image.BILINEAR)).astype(float)*.3048006096
g, s22, s18 = load('IL_Cook_DTM_2022'), load('IL_Cook_DSM_2022'), load('IL_Cook_DSM_2018')
at = lambda a, x, z: a[min(a.shape[0]-1, int((z-Z0)/S)), min(a.shape[1]-1, int((x-X0)/S))]
if __name__ == '__main__':
    print('ground median', np.median(g), 'near front walk', at(g, 90, 62))
    G = np.median(g[300:900, 200:800]); print('G', G)
    ims = []
    for a in (s22, s18):
        h = np.clip((a-at(g, 85, 63))/20, 0, 1)
        import matplotlib; from matplotlib import cm
        c = (cm.turbo(h)[..., :3]*255).astype('uint8')
        gy, gx = np.gradient(a); shade = np.clip(1-(gx*.5+gy*.5), .35, 1.4)[..., None]
        ims.append(Image.fromarray(np.clip(c*shade, 0, 255).astype('uint8')))
    for i, im in enumerate(ims):
        im = im.crop((180, 220, 860, 900)).resize((1360, 1360)); d = ImageDraw.Draw(im)
        for x in range(-80, 95, 10):
            u = ((x-X0)/S-180)*2; d.line([(u, 0), (u, 1360)], fill=(255, 255, 255, 60) if x % 50 else (0, 0, 0)); d.text((u, 2), str(x), fill='white')
        for z in range(-50, 110, 10):
            v = ((z-Z0)/S-220)*2; d.line([(0, v), (1360, v)], fill=(255, 255, 255) if z % 50 else (0, 0, 0)); d.text((2, v), str(z), fill='white')
        im.save(f'{P}/lidar_{["22","18"][i]}.png')
