"""Generate the layered leaf cels (Python + Pillow). No stock images."""
import math, random
from PIL import Image, ImageDraw, ImageFilter
from math import sin,cos
random.seed(132)
R=random.uniform
S=3

def start():
    global img,draw
    img=Image.new('RGBA',(2560*S,1024*S))
    draw=ImageDraw.Draw(img)

def save(name,blur):
    out=img.resize((3840,1536),Image.Resampling.LANCZOS)
    if blur:out=out.convert('RGBa').filter(ImageFilter.GaussianBlur(blur)).convert('RGBA')
    if name=='flowers':out=out.crop((0,1152,3840,1536))
    if name=='bough':out=out.crop((480,0,1248,576))
    out.save('art/'+name+'.webp',quality=94,method=5)

def poly(pts,c):
    draw.polygon([((480+x)*S,y*S) for x,y in pts],fill=c)

def ink(ramp,i):
    col=ramp[max(0,min(int(i),len(ramp)-1))]
    return '#'+col

def leaf(x,y,a,l,c):
    w=R(.15,.42)
    dx,dy=l*cos(a),l*sin(a)
    poly([(x+dx*u-dy*v*w,y+dy*u+dx*v*w) for u,v in ((0,0),(.23,-.38),(.51,-.55),(1,0),(.65,.27),(.44,.36),(.18,.26))],c)

def tuft(x,y,r,base,pal):
    for _ in range(22):
        a=R(0,6.28);d=r*R(.22,1.15)
        u,v=cos(a)*d,sin(a)*d
        size=R(.27,.68)*r
        k=base-.38*u/r-1.26*v/r+R(-1,1)
        leaf(x+u,y+v*.74,a+R(-1.4,1.4),size,ink(pal,k))

def tree(x,y,r,pal):
    poly([(x+r*.65*cos(a*.157),y+r*.59*sin(a*.157)) for a in range(40)],ink(pal,.2))
    for _ in range(54):
        a=R(0,6.28); d=r*R(0,.91)
        u,v=cos(a)*d,sin(a)*d
        s=R(.14,.33)*r
        b=R(0,1.3)-.65*u/r-1.54*v/r
        poly([(x+u+cos(i*.483)*s*.93,y+v+sin(i*.483)*s*.67) for i in range(13)],ink(pal,b))
        for _ in range(14):
            a=R(-3.6,2.6);d=R(.1,.95)*s
            tuft(x+u+d*cos(a),y+v+d*sin(a)*.74,s*R(.16,.5),b-.89*sin(a)+R(-.6,.7),pal)

start()
for z,pal in enumerate(['5088b2 6da5bf 91c8cb b8e5db daffdc','215478 266785 318e8c 68b79d 96d1a2 c8e598','153e55 0e5968 0a7772 219d60 6ac244 b7ed51 e2ff82','0c2541 103b54 096058 168850 4cab3f 9dd437 d7f963']):
    for x in range(-500,2210,60+z*18):
        y=844+z*59-135*min(1,abs(x-730)/800)+R(-20,30)+41*sin(x*.014+z)
        if 310<x<953:continue
        tree(x,y,64+z*29,pal.split())
save('grove',.49)

start()
# Overhanging bough, seen from below. The last sprays are out of focus.
pal='0a2037 083736 07543c 0e6c36 238a36 52ad28 8dce22 c4e832 ecfb76'.split()
def bough(x,y,angle,l,n,tone):
    a=angle+R(-.29,.29)
    u,v=cos(a)*l,sin(a)*l
    w=l*(.059 if n>=3 else .023)
    poly([(x-w*sin(a),y+w*cos(a)),(x+w*sin(a),y-w*cos(a)),(x+u+w*sin(a)*.55,y+v-w*cos(a)*.55),(x+u-w*sin(a)*.55,y+v+w*cos(a)*.55)],'#102036')
    if n>0:
        for t,sign in [(1,0),(.81,1),(.57,-1)]:
            bough(x+u*t,y+v*t,a+sign*R(.48,1.02),l*R(.5,.84),n-1,tone+R(-1,1))
    if n<2:
        for i in range(9):
            t=i/9;side=(-1)**i
            leaf(x+u*t,y+v*t,a+side*R(.39,1.22),R(10,32),ink(pal,tone+R(-2,1.5)+t*2))

for p in [(-110,16,.44,117,4,3),(62,-64,.26,102,4,3),(-93,152,.3,79,4,1),(-152,-15,.16,151,4,0)]:bough(*p)
save('bough',1.12)

# Close-up hydrangeas at the edge of the pavement. Cold blue shade at the
# base, tiny triangular reflected highlights on the upward facing petals.
start()
def blossom(x,y,r,pal):
    for _ in range(90):
        a=R(0,6.28); d=r*math.sqrt(R(0,1))
        u,v=cos(a)*d,sin(a)*d*.86
        k=2.7-.7*u/r-1.28*v/r-(d/r)**3*1.34+R(-.65,.65)
        for i in range(4):
            leaf(x+u,y+v,a+i*1.57,r*R(.075,.19),ink(pal,k+R(-1,1)))
        draw.ellipse(((x+u+480)*S-2,(y+v)*S-2,(x+u+480)*S+2,(y+v)*S+2),fill=ink(pal,k+1.4))

for center,top in [(67,903),(202,955),(1506,929),(1620,849)]:
    for j in range(7):
        x=center+R(-83,83)
        y=top+R(-70,52)
        for _ in range(98):
            t=R(0,1)
            u=x+R(-36,36);v=y+t*194
            leaf(u,v,R(-.8,.8)+random.choice([0,3.14]),R(16,53),ink(pal,R(0,5)-t*1.9))
        for _ in range(9):
            leaf(x+R(-24,24),y+R(8,31),R(-2,2),R(23,52),ink(pal,R(1,6)))
        if R(0,1)<.68:blossom(x,y,R(13,26),random.choice(['273365 314caf 357beb 6ca4ff bbd7ff f8feff','343378 5246a3 7959dd b696fc e6c1ff fff5ff']).split())
save('flowers',.69)
