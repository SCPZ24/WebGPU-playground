"""Bake a relief/light atlas for the summer cloud bank. Run from summer/ (numpy, scipy, Pillow)."""
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
from PIL import Image

rng = np.random.default_rng(72)
rand = rng.uniform
S = 1.5
H,W = int(1024*S),int(2560*S)
depth = np.full((H,W),-800,dtype=np.float32)

def puff(x,y,z,r,stretch=1,level=3):
    # A turbulent cumulus head has smaller updrafts clustered along its perimeter.
    x,y=(x+480)*S,y*S
    w=r*S*stretch
    h=r*S*rand(.77,1.18)
    a,b=max(0,int(x-w)),min(W,int(x+w)+1)
    c,d=max(0,int(y-h)),min(H,int(y+h)+1)
    if b<=a or d<=c: return
    xx,yy=(np.arange(a,b)-x)/w,(np.arange(c,d)-y)/h
    sq=1-xx**2-yy[:,None]**2
    cap=np.where(sq>0,z+r*np.sqrt(abs(sq)),-800)
    prev=depth[c:d,a:b]
    k=r*.16
    prev[:]=np.maximum(prev,cap)+.25/k*np.maximum(0,k-abs(cap-prev))**2
    if level==0 or r<4:return
    for _ in range(16 if level>1 else 8):
        angle=rand(0,6.283)
        dz=rand(-.3,.96)
        rad=rand(.66,.92)*np.sqrt(1-dz*dz)
        puff((x+rad*w*np.cos(angle))/S-480,(y+rad*h*np.sin(angle))/S,z+r*dz,r*rand(.165,.45),rand(.78,1.3),level-1)

# X,Y are in the camera's 1600 x 1000 composition. Z points towards the painter.
for p in [(-130,540,-40,180),(30,535,14,110),(190,470,-30,123),(296,415,-54,105),
          (380,336,-60,89),(447,268,-134,93),(509,257,-102,87),(450,363,-25,103),
          (345,436,42,77),(566,378,-90,99),(565,457,32,73),(662,464,-32,58),
          (275,608,32,124,1.65),(491,542,74,123,1.3),(382,374,88,87),(755,562,-38,70),(921,652,-32,76),
          (1615,495,-56,171),(1443,595,-25,108),(1332,636,48,65),(1205,690,53,62),
          (1780,480,40,168),(2030,474,46,135),(-346,466,12,175)]: puff(*p)
for x in range(-480,2130,130):
    puff(x,rand(741,803),rand(-40,150),rand(67,121),1.7)
    puff(x,900,100,160,1.6,1)
for x,y,r in [(836,514,21),(868,527,10),(743,431,9),(257,269,6),(706,412,14),(1311,524,25),(1260,555,11),(94,394,20),(775,499,17),(1044,602,19),(1395,428,12)]:puff(x,y,0,r,1.6,2)

def noise(scale):
    h,w=int(H/(S*scale))+2,int(W/(S*scale))+2
    n=rng.standard_normal((h,w),dtype=np.float32)
    return zoom(n,(H/h,W/w),order=1 if scale<3 else 3)

def turbulence():
    return sum(noise(k)*amp for k,amp in [(52,8),(18,3.7),(7,1.85),(3,.93),(1.4,.53),(.7,.24)])

# Distort the surface and contour together, not just the interior of each lobe.
y,x=np.indices((H,W),dtype=np.float32)
x+=S*turbulence();y+=S*turbulence()
z=map_coordinates(depth,(y,x),order=0,mode='nearest')
del x,y,depth
mask=(z>-700).astype('f')
z+=turbulence()*.24
z=np.where(mask,z,-800)

def up(a,dx,dy):
    v=np.roll(a,(int(dy*S),int(dx*S)),axis=(0,1))
    if dy>0:v[:int(dy*S)]=-800
    return v

def blur(arr,r):return gaussian_filter(arr,r*S,truncate=2.5)

# Multi-scale optical depth to the sun, and ambient occlusion on the folds.
shade=np.zeros_like(mask)
for l in (2,5,9,15,22,32,44,60,81,112,150,194,250):
    v=up(z,l*.62,l)
    occ=np.clip((v-z-l*.14)/(2+.4*l),0,1)
    shade+=occ*(l**.48)*.084
light=np.exp(-shade)
ambient=0
for r in (2,7,24,65):
    amb=sum(np.clip((up(z,a*r,b*r)-z)/r,-1,1) for a,b in [(1,0),(-1,0),(0,1),(0,-1),(.7,.7),(-.7,.7),(.7,-.7),(-.7,-.7)])
    ambient=ambient+amb/32
sunward=np.clip((z-up(z,2,3))*.13,-1,1)*.5+.5
result=np.stack([blur(.83*light+.17*sunward,1.04),blur(.5-ambient*.64,2.2),blur(mask,.56)],-1)
Image.fromarray((np.clip(result,0,1)*255).astype('B')).save('art/towers.webp',quality=94,method=5)
