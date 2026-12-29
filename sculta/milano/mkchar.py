# Milano characters (Sculta): maranza, imprenditore, modella. The body comes from ../personaggi.py.
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
from personaggi import *

def maranza():
  skin=(0.86,0.62,0.45); hair=(0.05,0.035,0.03); suit=(0.025,0.025,0.032); white=(0.93,0.93,0.95)
  body=Part(); torso(body,suit,suit,0.9,buckle=False)
  head(body,skin,hair,'smug')
  body.add(ball(0.21,(-0.045,0,HZ+0.045),(1,1.03,0.9),18),M("hair",hair,0.95))
  body.add(f'sphere(0.232, segs=24, rings=14) | scale(1,1,0.95) | move(-0.015,0,{HZ+0.06}) | cut(box(0.6,0.6,0.3, at=(0,0,{HZ-0.01})))',M("cap",white,0.7))
  peak(body,white,0.34,0.14,-9)
  body.add('box(0.01,0.014,0.4, at=(0.152,0,1.04))',M("zip",(0.8,0.8,0.83),0.3,1.0))
  body.add('torus(0.115,0.02, segs=28, rings=8) | scale(1,1.15,1) | rot(0,-22,0) | move(0.045,0,1.18)',M("gold",(1,0.76,0.22),0.22,1.0))
  body.add(pipe([(0.11,0.19,1.19),(0.175,0.04,1.06),(0.165,-0.11,0.95)],0.017),M("strap",(0.2,0.2,0.22),0.5))
  body.add('box(0.09,0.19,0.13, at=(0.17,-0.075,0.985)) | bevel(all,0.035,segs=2)',M("bag",(0.24,0.2,0.16),0.45))
  body.add('box(0.012,0.1,0.018, at=(0.218,-0.075,1.02))',M("zip",(0.8,0.8,0.83),0.3,1.0))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down',suit,skin); limb_stripe(a,s,'arm')
    if s==1: a.add(f'box(0.035,0.09,0.17, at={V((hand[0]+0.07,hand[1],hand[2]))}) | bevel(all,0.012,segs=1)',M("phone",(0.02,0.02,0.03),0.15,0.5))
    else: a.add(f'torus(0.058,0.014, segs=20, rings=8) | move({hand[0]-0.005},{hand[1]},{hand[2]+0.085})',M("gold",(1,0.76,0.22),0.22,1.0))
  legs=legs_pair(suit,(0.95,0.95,0.97))
  for s in (1,-1): limb_stripe(legs[s],s,'leg')
  return body,arms,legs

def impr():
  skin=(0.92,0.66,0.52); hair=(0.17,0.09,0.04); suit=(0.035,0.06,0.17); white=(0.96,0.96,0.97)
  body=Part(); torso(body,suit,suit,1.0,buckle=False); lapels(body,white)
  head(body,skin,hair,'smug')
  cap_hair(body,hair,0.3)                                                               # slicked back
  quiff(body,hair,0.3)
  body.add(f'sphere(0.168, segs=22) | scale(1.02,1.14,0.82) | move(0.04,0,{HZ-0.11}) | cut(box(0.3,0.3,0.16, at=(0.2,0,{HZ-0.075})))',M("beard",hair,0.95))
  shades(body)
  body.add('box(0.012,0.05,0.045, at=(0.155,0.11,1.12))',M("pochette",(0.8,0.1,0.14),0.6))
  # the left arm stays up: he is always on the phone
  S=M("skin",skin,0.62); SL=M("sleeve",suit,0.6)
  body.add(pipe([(0,0.2,1.17),(0.05,0.32,1.02)],0.064),SL)
  body.add(pipe([(0.05,0.32,1.02),(0.085,0.28,1.32)],0.058),SL)
  body.add(ball(0.066,(0.05,0.32,1.02),segs=12),SL)
  body.add(ball(0.068,(0.085,0.275,1.36),segs=12),S)
  body.add(f'box(0.1,0.035,0.2, at=(0.08,0.235,{HZ-0.01})) | bevel(all,0.014,segs=1)',M("phone",(0.02,0.02,0.03),0.15,0.5))
  a=Part(); hand=arm(a,-1,'down',suit,skin)
  a.add(f'torus(0.055,0.016, segs=20, rings=8) | move({hand[0]-0.008},{hand[1]},{hand[2]+0.09})',M("gold",(1,0.76,0.22),0.22,1.0))
  x,y,z=hand; LE=M("leather",(0.3,0.14,0.05),0.4)
  a.add(f'box(0.28,0.09,0.2, at={V((x,y-0.015,z-0.18))}) | bevel(all,0.03,segs=2)',LE)
  a.add(f'torus(0.055,0.012, segs=18, rings=8) | rot(90,0,0) | move({x},{y-0.015},{z-0.075})',LE)
  a.add(f'box(0.05,0.1,0.035, at={V((x,y-0.015,z-0.13))})',M("buckle",(0.95,0.75,0.3),0.25,1.0))
  legs=legs_pair(suit,(0.36,0.17,0.06))
  return body,{-1:a},legs

def modella():
  skin=(0.95,0.72,0.6); hair=(0.93,0.7,0.24); red=(0.66,0.015,0.05)
  body=Part()
  rows=[oval(0.56,0.19,0.235),oval(0.8,0.14,0.18),oval(0.98,0.092,0.13),oval(1.12,0.13,0.17),oval(1.24,0.09,0.155)]
  body.add(f'loft([{", ".join(rows)}], segs=24)',M("dress",red,0.35,0.1))
  body.add(f'loft([{oval(0.96,0.099,0.137)}, {oval(1.0,0.1,0.139)}], segs=20)',M("belt",(1,0.76,0.22),0.22,1.0))
  for s in (-1,1): body.add(ball(0.065,(0,s*0.175,1.16),segs=12),M("skin",skin,0.62))
  head(body,skin,hair,'smug')
  H=M("hair",hair,0.45)
  cap_hair(body,hair,0.45,(1.04,1.06,0.86))
  body.add(f'loft([{oval(1.02,0.08,0.2,-0.14)}, {oval(1.3,0.11,0.235,-0.11)}, {oval(1.55,0.12,0.235,-0.09)}], segs=20)',H)   # down her back
  for s in (-1,1): body.add(pipe([(0.06,s*0.19,HZ+0.16),(0.03,s*0.235,HZ-0.02),(0.04,s*0.215,HZ-0.2)],0.055),H)
  quiff(body,hair,0.45)
  shades(body,0.035)
  body.add(ball(0.036,(0.19,0,HZ-0.125),(0.8,1.6,0.8),10),M("lips",(0.85,0.02,0.08),0.25))
  body.add('torus(0.082,0.016, segs=24, rings=8) | rot(0,-15,0) | move(0.015,0,1.235)',M("pearl",(0.97,0.95,0.9),0.2,0.3))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down',skin,skin,cuff=False)
    if s==1:
      x,y,z=hand
      a.add(f'box(0.2,0.09,0.16, at={V((x,y+0.02,z-0.15))}) | bevel(all,0.03,segs=2)',M("bag",(0.95,0.9,0.82),0.35))
      a.add(f'torus(0.06,0.01, segs=20, rings=8) | rot(90,0,0) | move({x},{y+0.02},{z-0.05})',M("gold",(1,0.76,0.22),0.22,1.0))
    else: a.add(f'torus(0.058,0.012, segs=20, rings=8) | move({hand[0]-0.005},{hand[1]},{hand[2]+0.09})',M("gold",(1,0.76,0.22),0.22,1.0))
  legs={}
  for s in (1,-1):
    l=legs[s]=Part(); S=M("skin",skin,0.62); SH=M("shoe",(0.45,0.01,0.03),0.25)
    l.add(pipe([(0,s*0.09,0.74),(0.015,s*0.1,0.43),(0,s*0.105,0.12)],0.052),S)
    l.add(f'box(0.2,0.09,0.04, at=(0.07,{s*0.105},0.07)) | rot(0,0,0) | bevel(all,0.016,segs=1)',SH)
    l.add(ball(0.055,(0.1,s*0.105,0.045),(1.5,0.9,0.75),12),SH)
    l.add(f'cyl(0.016,0.09, segs=8, at=(-0.02,{s*0.105},0.045))',SH)
  return body,arms,legs

for name,make in [('maranza',maranza),('impr',impr),('modella',modella)]: build(D,name,*make())
print('ok')
