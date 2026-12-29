# Napoli characters (Sculta): the illegal parking attendant. The body comes from ../personaggi.py.
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
from personaggi import *

def parking():
  skin=(0.83,0.55,0.38); hair=(0.04,0.03,0.025); navy=(0.025,0.07,0.3); pants=(0.035,0.04,0.075)
  body=Part(); torso(body,(0.9,0.9,0.87),pants,1.3)
  Y=M("vest",(0.95,0.78,0.02),0.6,0.0,(0.22,0.17,0.0))
  rows=[oval(0.83,0.214,0.212),oval(0.93,0.224,0.222),oval(1.05,0.182,0.226),oval(1.19,0.14,0.232),oval(1.24,0.1,0.18)]
  body.add(f'loft([{", ".join(rows)}], segs=20) | cut(extrude2d([(0.02,0.0),(0.45,-0.13),(0.45,0.13)], 1.0, 1.35))',Y)
  for z,a,b in ((0.9,0.226,0.224),(0.99,0.207,0.228)):
    body.add(f'loft([{oval(z,a,b)}, {oval(z+0.035,a-0.008,b)}], segs=20)',M("reflect",(0.85,0.87,0.9),0.2,0.8,(0.2,0.2,0.22)))
  head(body,skin,hair,'smug'); shades(body); moustache(body,hair,1.05)
  body.add(ball(0.21,(-0.045,0,HZ+0.045),(1,1.03,0.9),18),M("hair",hair,0.95))
  rows=[oval(HZ+0.13,0.21,0.217,-0.015),oval(HZ+0.21,0.216,0.222,-0.02),oval(HZ+0.29,0.245,0.25,-0.015),oval(HZ+0.305,0.16,0.17,-0.02)]
  body.add(f'loft([{", ".join(rows)}], segs=20)',M("cap",navy,0.7))                         # a self-awarded uniform cap
  peak(body,(0.012,0.012,0.015),0.31,0.14,-8,0.3)
  body.add(ball(0.035,(0.21,0,HZ+0.215),(0.5,1,1.2),10),M("badge",(1,0.76,0.22),0.22,1.0))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down',(0.9,0.9,0.87),skin,cuff=False); x,y,z=hand
    if s==1:                                                                            # the coin he wants
      a.add(f'cyl(0.085,0.022, axis=x, segs=20, at={V((x+0.085,y,z))})',M("coin",(1,0.78,0.2),0.3,0.3,(0.3,0.2,0.0)))
      a.add(f'text3d("2", height=0.09, depth=0.01) | rot(90,0,90) | move({x+0.098},{y-0.022},{z-0.042})',M("ink",(0.35,0.22,0.03),0.6))
  legs=legs_pair(pants,(0.02,0.015,0.015))
  return body,arms,legs

build(D,'parking',*parking())
print('ok')
