# L'Aquila models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# orso - the Marsican bear on its hind legs, a bin lid in one paw; malalingua - the gossip of Sant'Agnese, tongue
# out; freddoloso - a man in an enormous puffer jacket; aquila - the golden eagle; zafferano - the saffron sachet
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); RED=(0.78,0.04,0.05); BLACK=(0.02,0.02,0.03); WHITE=(0.96,0.95,0.92)

def orso():
  fur=(0.2,0.09,0.03); dark=(0.09,0.04,0.015); muzzle=(0.62,0.42,0.22); HZ=P.HZ
  F=P.M("fur",fur,0.97); DK=P.M("furd",dark,0.97); MZ=P.M("muzzle",muzzle,0.9); INK=P.M("ink",BLACK,0.25)
  body=P.Part()
  body.add(P.ball(0.33,(0,0,0.86),(0.95,1.05,1.25),26),F)
  body.add(P.ball(0.22,(0.14,0,0.82),(0.8,0.95,1.2),20),MZ)
  body.add(P.ball(0.25,(0,0,1.45),(0.98,1.04,0.95),24),F)
  body.add(P.ball(0.12,(0.21,0,1.38),(1.1,1.05,0.8),18),MZ)
  body.add(P.ball(0.045,(0.34,0,1.41),(0.8,1.3,0.9),12),INK)
  body.add(P.pipe([(0.31,-0.07,1.34),(0.34,0,1.31),(0.31,0.07,1.34)],0.014),INK)
  for s in (-1,1):
    body.add(P.ball(0.095,(-0.02,s*0.19,1.66),(0.6,1,1),14),F); body.add(P.ball(0.055,(0.03,s*0.19,1.66),(0.5,1,1),10),MZ)
    body.add(P.ball(0.045,(0.215,s*0.085,1.52),(0.6,1,1),12),P.M("eyew",WHITE,0.4)); body.add(P.ball(0.024,(0.243,s*0.082,1.52),segs=10),INK)
    body.add(P.pipe([(0.23,s*0.04,1.585),(0.21,s*0.13,1.56)],0.015),DK)
  a=P.Part(); a.add(P.pipe([(0,0.3,1.08),(0.12,0.42,0.9),(0.3,0.38,0.86)],0.105),F); a.add(P.ball(0.11,(0.33,0.37,0.86),segs=14),DK)
  b=P.Part(); b.add(P.pipe([(0,-0.3,1.08),(0.14,-0.44,1.05),(0.28,-0.42,1.2)],0.105),F); b.add(P.ball(0.11,(0.3,-0.42,1.22),segs=14),DK)
  # the lid of the bin it has just opened
  lid=P.M("lid",(0.08,0.34,0.16),0.5,0.2)
  b.add('cyl(0.2,0.035, segs=24) | rot(0,90,0) | move(0.4,-0.42,1.25)',lid); b.add('torus(0.19,0.018, segs=28, rings=8) | rot(0,90,0) | move(0.4,-0.42,1.25)',lid)
  b.add(P.ball(0.04,(0.44,-0.42,1.25),segs=10),P.M("knob",BLACK,0.5))
  legs={}
  for s in (1,-1):
    l=P.Part(); l.add(P.pipe([(0,s*0.16,0.66),(0.03,s*0.19,0.38),(0,s*0.19,0.12)],0.13),F)
    l.add(P.ball(0.14,(0.08,s*0.19,0.08),(1.35,0.95,0.6),16),DK)
    for k in (-1,0,1): l.add(P.ball(0.022,(0.26,s*0.19+k*0.06,0.065),(1.4,0.8,0.8),8),P.M("claw",(0.85,0.8,0.65),0.4))
    legs[s]=l
  return body,{1:a,-1:b},legs

def malalingua():
  dress=(0.3,0.04,0.28); shawl=(0.02,0.22,0.18); hair=(0.35,0.33,0.34); HZ=P.HZ
  body=P.Part(); P.torso(body,dress,dress,1.05,buckle=False)
  body.add(f'loft([{P.oval(0.2,0.24,0.27)}, {P.oval(0.5,0.18,0.215)}, {P.oval(0.82,0.156,0.197)}], segs=24)',P.M("skirt",dress,0.9))
  for s in (-1,1): body.add(P.pipe([(0.08,s*0.2,1.2),(0.17,s*0.07,1.03),(0.19,0,0.93)],0.04),P.M("shawl",shawl,0.95))
  P.head(body,SKIN,hair,'happy'); P.cap_hair(body,hair,0.8)
  # headscarf knotted under the chin, and a long tongue out
  body.add(f'sphere(0.235, segs=24, rings=14) | scale(1,1.05,1) | move(-0.04,0,{HZ+0.04}) | cut(box(0.6,0.7,0.7, at=(0.34,0,{HZ-0.08})))',P.M("scarf",shawl,0.9))
  for s in (-1,1): body.add(P.ball(0.045,(0.13,s*0.04,HZ-0.235),(0.8,1.3,0.7),10),P.M("knot",shawl,0.9))
  body.add(P.ball(0.05,(0.225,0,HZ-0.17),(1.2,0.9,0.45),14,(0,30,0)),P.M("tongue",(0.85,0.1,0.18),0.45))
  # one hand hides the mouth, the other holds the telephone
  a=P.Part(); x,y,z=P.arm(a,1,'raised',dress,SKIN)
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',dress,SKIN)
  b.add(f'box(0.03,0.08,0.16, at={P.V((x+0.06,y,z+0.07))}) | bevel(all,0.012,segs=2)',P.M("phone",(0.05,0.05,0.07),0.3))
  b.add(f'box(0.006,0.065,0.13, at={P.V((x+0.079,y,z+0.07))})',P.M("screen_",(0.3,0.7,1.0),0.2,0,(0.15,0.4,0.6)))
  return body,{1:a,-1:b},P.legs_pair((0.25,0.14,0.1),(0.04,0.02,0.02))

def freddoloso():
  puff=(0.92,0.2,0.02); beanie=(0.03,0.16,0.6); HZ=P.HZ
  body=P.Part(); P.torso(body,puff,(0.1,0.1,0.14),1.0,buckle=False)
  for z,a,b in [(0.86,0.23,0.29),(0.99,0.25,0.31),(1.12,0.23,0.3),(1.23,0.18,0.25)]:
    body.add(f'loft([{P.oval(z-0.07,a-0.05,b-0.05)}, {P.oval(z,a,b)}, {P.oval(z+0.07,a-0.05,b-0.05)}], segs=24)',P.M("puffer",puff,0.6))
  body.add(P.pipe([(0.26,0,0.82),(0.29,0,1.0),(0.24,0,1.18)],0.012),P.M("zip",(0.8,0.82,0.86),0.3,0.9))
  P.head(body,(0.95,0.56,0.52),(0.2,0.1,0.04),'sleepy')
  body.add(f'sphere(0.232, segs=24, rings=14) | scale(1,1,1.05) | move(-0.015,0,{HZ+0.07}) | cut(box(0.6,0.6,0.3, at=(0,0,{HZ-0.02})))',P.M("cap",beanie,0.95))
  body.add(f'torus(0.215,0.035, segs=28, rings=10) | move(-0.015,0,{HZ+0.13})',P.M("band",(0.9,0.88,0.82),0.95))
  body.add(P.ball(0.075,(-0.03,0,HZ+0.34),segs=12),P.M("pom",(0.9,0.88,0.82),1.0))
  body.add(f'torus(0.13,0.065, segs=26, rings=12) | move(0.01,0,{HZ-0.215})',P.M("scarf",RED,0.95))
  body.add(P.pipe([(0.17,0.07,HZ-0.22),(0.25,0.09,HZ-0.4),(0.26,0.1,HZ-0.55)],0.04),P.M("scarf",RED,0.95))
  body.add(P.ball(0.025,(0.29,0,HZ-0.04),segs=8),P.M("drip",(0.7,0.88,1.0),0.1,0,(0.2,0.3,0.4)))
  arms={}
  for s,pose in ((1,'low'),(-1,'raised')):
    p=P.Part(); x,y,z=P.arm(p,s,pose,puff,puff,cuff=False)
    p.add(P.ball(0.085,(x,y,z),segs=14),P.M("glove",beanie,0.95)); arms[s]=p
  # the hot water bottle, never without it
  x,y,z=(0.19,-0.325,1.415); arms[-1].add(f'box(0.07,0.14,0.2, at={P.V((x+0.07,y,z+0.08))}) | bevel(all,0.03,segs=2)',P.M("boule",(0.1,0.45,0.3),0.5))
  arms[-1].add(f'cyl(0.028,0.05, segs=12, at={P.V((x+0.07,y,z+0.21))})',P.M("cork",BLACK,0.5))
  return body,arms,P.legs_pair((0.1,0.1,0.14),(0.3,0.18,0.08))
for f in [orso,malalingua,freddoloso]:
  P.build(D,f.__name__,*f())

def write(name,lines):
  open(f'{D}/{name}.sculta','w').write('\n'.join(['smooth(50)']+lines)+'\n')
# the golden eagle: dark brown, golden nape, hooked yellow beak, broad wings with fingered tips
def aquila():
  brown=(0.14,0.065,0.02); gold=(0.75,0.45,0.08); dark=(0.04,0.025,0.015); yellow=(0.95,0.68,0.04)
  body=P.Part()
  body.add(P.ball(0.12,(0,0,0.22),(1.55,1,1),20),P.M("back",brown,0.85))
  body.add(P.ball(0.085,(0.16,0,0.29),segs=20),P.M("nape",gold,0.8))
  body.add(P.ball(0.065,(0.21,0,0.33),segs=20),P.M("head",brown,0.8))
  for s in (-1,1):
    body.add(P.ball(0.024,(0.255,s*0.038,0.345),segs=12),P.M("ring",yellow,0.4,0,(0.2,0.15,0)))
    body.add(P.ball(0.014,(0.275,s*0.04,0.345),segs=10),P.M("eye",dark,0.15))
    body.add(P.pipe([(0.23,s*0.02,0.38),(0.27,s*0.06,0.362)],0.012),P.M("brow",dark,0.8))
    body.add(P.pipe([(0.03,s*0.055,0.14),(0.07,s*0.06,0.03)],0.02),P.M("leg",yellow,0.5))
  body.add(P.pipe([(0.26,0,0.325),(0.315,0,0.32),(0.34,0,0.295),(0.332,0,0.27)],0.022),P.M("beak",yellow,0.35))
  body.add('box(0.22,0.17,0.022, at=(-0.27,0,0.22)) | bevel(vertical,0.05,segs=2)',P.M("tail",dark,0.85))
  lines=body.code('body')
  for s,n in ((1,'l'),(-1,'r')):
    w=P.Part()
    pts=lambda l:'['+', '.join(f'({x},{s*y:.3f})' for x,y in l)+']'
    w.add(f'extrude2d({pts([(0.1,0.07),(0.1,0.34),(-0.04,0.38),(-0.15,0.3),(-0.13,0.07)][::s])}, -0.014, 0.014) | move(0,0,0.26)',P.M("cover",brown,0.85))
    w.add(f'extrude2d({pts([(0.09,0.32),(0.08,0.56),(0.04,0.66),(0.02,0.55),(-0.02,0.63),(-0.04,0.52),(-0.09,0.58),(-0.1,0.33)][::s])}, -0.01, 0.01) | move(0,0,0.26)',P.M("primary",dark,0.85))
    lines+=w.code(f'wing_{n}',(0,s*0.07,0.26))
  write('aquila',lines)
aquila()
# the sachet of saffron: gold paper with the purple crocus and its three red threads
def zafferano():
  paper=P.M("paper",(0.96,0.76,0.2),0.45,0.2,(0.2,0.14,0.02)); purple=P.M("purple",(0.35,0.04,0.45),0.6,0,(0.08,0,0.1)); red=P.M("red",RED,0.5,0,(0.3,0,0)); seal=P.M("seal",(0.4,0.2,0.05),0.6)
  b=P.Part()
  b.add('box(0.09,0.24,0.3, at=(0,0,0.17)) | bevel(all,0.02,segs=2)',paper)
  b.add('box(0.1,0.25,0.05, at=(0,0,0.31)) | bevel(all,0.012,segs=1)',seal)
  from math import cos,sin,pi
  for i in range(6):
    a=i*pi/3; b.add(P.ball(0.04,(0.05,cos(a)*0.052,0.16+sin(a)*0.052),(0.35,1,1),12),purple)
  for dy in (-0.022,0,0.022): b.add(P.pipe([(0.062,dy*0.3,0.16),(0.072,dy,0.215),(0.066,dy*1.8,0.255)],0.008),red)
  b.add(P.ball(0.02,(0.062,0,0.16),segs=8),P.M("heart",(1,0.55,0.05),0.5))
  write('zafferano',b.code('body'))
zafferano()
print('ok')
