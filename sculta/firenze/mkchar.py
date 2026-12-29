# Firenze models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# calciante, macellaio, pellettiere, studentessa - enemies; lucchetto - the padlock to detach
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
sys.path.insert(0,D+'/..')
import personaggi as P
HZ=P.HZ
def arm(n,s,sleeve,skin,extra='',elbow=(0.06,0.3,1.18),hand=(0.24,0.3,1.08),r=0.055):
  e=(elbow[0],s*elbow[1],elbow[2]); h=(hand[0],s*hand[1],hand[2])
  return f'{n} = tube([(0,{s*0.215},1.42),{e},{h}], r={r}) | {sleeve} | add(sphere(0.058, segs=14, at={h}) | {M("skin",skin,0.6)}){extra} | pivot((0,{s*0.215},1.42))'
def calciante():
  skin=(0.82,0.5,0.33); hair=(0.07,0.05,0.04); red=(0.82,0.05,0.07); yellow=(0.98,0.72,0.06); S=P.M("skin",skin,0.62)
  body=P.Part(); P.torso(body,skin,red,0.95,buckle=False)
  for s in (-1,1):
    body.add(P.ball(0.1,(0.095,s*0.092,1.12),(0.65,1.1,0.8),14),S)                      # chest
    body.add(P.ball(0.115,(0,s*0.215,1.17),segs=14),S)                                  # shoulders
    body.add(P.ball(0.017,(0.165,s*0.095,1.09),segs=8),P.M("nipple",(0.55,0.25,0.18),0.7))
  # puffed breeches, one half red and one half yellow
  for s,n,c in [(1,"red",red),(-1,"yellow",yellow)]: body.add(P.ball(0.165,(0,s*0.095,0.72),(1.05,0.95,0.95),18),P.M(n,c,0.8))
  body.add(f'loft([{P.oval(0.8,0.16,0.2)}, {P.oval(0.87,0.163,0.204)}], segs=20)',P.M("sash",(0.96,0.95,0.9),0.7))
  P.head(body,skin,hair,'angry'); P.cap_hair(body,hair,0.5,(0.95,1.0,0.74))
  body.add(f'sphere(0.175, segs=22) | scale(1.02,1.16,0.85) | move(0.045,0,{P.HZ-0.11}) | cut(box(0.3,0.34,0.17, at=(0.2,0,{P.HZ-0.075})))',P.M("beard",hair,0.95))
  arms,legs={},{}
  for s,n,c in [(1,"red",red),(-1,"yellow",yellow)]:
    a=arms[s]=P.Part(); hand=P.arm(a,s,'down' if s==1 else 'low',skin,skin,cuff=False)
    elbow=(0.01,s*0.29,0.94) if s==1 else (0.03,s*0.29,0.93)
    a.add(P.pipe([(0,s*0.2,1.17),elbow],0.085),S); a.add(P.ball(0.092,elbow,segs=12),S)
    a.add(P.ball(0.062,hand,(1.15,1.15,1.15),12),P.M("wrap",(0.95,0.93,0.86),0.8))
    l=legs[s]=P.Part(); P.leg(l,s,c,(0.12,0.08,0.05))
  return body,arms,legs
def macellaio():
  skin=(0.95,0.6,0.46); hair=(0.27,0.13,0.06); white=(0.96,0.95,0.92); red=(0.78,0.05,0.07); pants=(0.14,0.14,0.18)
  body=P.Part(); P.torso(body,white,pants,1.35,buckle=False); P.shirt_stripes(body,red,1.35)
  P.head(body,skin,hair,'angry'); P.moustache(body,hair,1.35)
  body.add(f'cyl(0.165,0.13, segs=22, at=(-0.02,0,{P.HZ+0.23}))',P.M("chef",white,0.8))
  for x,y,r in [(-0.02,0,0.17),(0.04,0.09,0.11),(-0.07,-0.09,0.11)]: body.add(P.ball(r,(x,y,P.HZ+0.33),(1,1,0.65),14),P.M("chef",white,0.8))
  # the stained apron
  rows=[P.oval(0.46,0.17,0.19),P.oval(0.72,0.175,0.2),P.oval(0.9,0.218,0.205),P.oval(1.04,0.172,0.215),P.oval(1.17,0.142,0.17)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.6,1.0, at=(-0.17,0,0.8)))',P.M("apron",(0.99,0.98,0.95),0.7))
  for r,x,y,z in [(0.06,0.195,0.06,1.0),(0.04,0.2,-0.08,0.87),(0.028,0.165,0.05,0.66),(0.02,0.167,-0.07,0.57),(0.022,0.165,-0.09,1.05)]:
    body.add(P.ball(r,(x,y,z),(0.4,1,0.85),10),P.M("stain",(0.5,0.02,0.02),0.5))
  a=P.Part(); P.arm(a,1,'down',white,skin)
  # the cleaver, raised
  b=P.Part(); x,y,z=P.arm(b,-1,'high',white,skin)
  b.add(f'cyl(0.028,0.18, segs=10, at={P.V((x,y,z+0.06))})',P.M("wood",(0.42,0.22,0.07),0.7))
  b.add(f'box(0.26,0.028,0.2, at={P.V((x+0.08,y,z+0.23))}) | bevel(all,0.008,segs=1)',P.M("steel",(0.75,0.8,0.88),0.25,0.8))
  b.add(P.ball(0.03,(x+0.17,y-0.014,z+0.2),(1,0.3,1),8),P.M("stain",(0.5,0.02,0.02),0.5))
  return body,{1:a,-1:b},P.legs_pair(pants,(0.06,0.04,0.03))
def pellettiere():
  skin=(0.82,0.54,0.36); hair=(0.03,0.022,0.018); jacket=(0.3,0.11,0.03)
  COL=[(0.75,0.03,0.05),(0.86,0.52,0.1),(0.03,0.025,0.025),(0.02,0.25,0.17)]
  body=P.Part(); P.torso(body,jacket,(0.03,0.05,0.14),1.1)
  body.add('box(0.012,0.018,0.4, at=(0.165,0,1.04))',P.M("zip",(1,0.76,0.22),0.22,1.0))
  for s in (-1,1): body.add(P.pipe([(0.11,s*0.03,1.22),(0.15,s*0.11,1.19),(0.1,s*0.17,1.21)],0.035),P.M("lapel",(0.16,0.05,0.015),0.5))
  P.head(body,skin,hair,'happy'); P.shades(body)
  P.cap_hair(body,hair,0.3)
  P.quiff(body,hair,0.3)
  def bag(a,x,y,z,i):
    c=P.M(f"bag{i}",COL[i],0.4)
    a.add(f'box(0.19,0.1,0.15, at={P.V((x,y,z))}) | bevel(all,0.035,segs=2)',c)
    a.add(f'torus(0.06,0.012, segs=18, rings=8) | rot(90,0,0) | move({x},{y},{z+0.085})',c)
    a.add(f'box(0.04,0.11,0.025, at={P.V((x,y,z+0.04))})',P.M("buckle",(1,0.76,0.22),0.22,1.0))
  arms={}
  for s,i in ((1,0),(-1,2)):
    a=arms[s]=P.Part(); hand=P.arm(a,s,'down',jacket,skin)
    bag(a,hand[0],hand[1]+s*0.05,hand[2]-0.14,i)                                         # one in the hand,
    bag(a,0.04,s*0.39,1.01,i+1)                                                          # one on the elbow
  return body,arms,P.legs_pair((0.03,0.05,0.14),(0.17,0.06,0.015))
def studentessa():
  skin=(0.97,0.68,0.55); blonde=(0.98,0.76,0.24); white=(0.98,0.98,0.98); pink=(0.92,0.1,0.42); denim=(0.12,0.3,0.66)
  body=P.Part(); P.torso(body,white,denim,0.85,buckle=False)
  body.add(f'loft([{P.oval(0.6,0.205,0.245)}, {P.oval(0.82,0.15,0.19)}], segs=20)',P.M("pants",denim,0.85))
  body.add('text3d("ITALY", height=0.085, depth=0.016) | rot(90,0,90) | move(0.146,0,1.02)',P.M("ink",(0.82,0.04,0.09),0.5))
  body.add('box(0.18,0.32,0.36, at=(-0.22,0,1.02)) | bevel(all,0.08,segs=2)',P.M("pack",(0.5,0.08,0.58),0.7))
  P.head(body,skin,blonde,'happy'); P.cap_hair(body,blonde,0.55,(1,1.08,0.85)); P.quiff(body,blonde,0.55)
  body.add(P.pipe([(-0.17,0,P.HZ+0.2),(-0.3,0,P.HZ+0.12),(-0.32,0,P.HZ-0.08),(-0.27,0,P.HZ-0.2)],0.07),P.M("hair",blonde,0.55))
  for s in (-1,1): body.add(f'torus(0.062,0.014, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",pink,0.3))
  body.add(P.pipe([(0.232,-0.022,P.HZ+0.045),(0.232,0.022,P.HZ+0.045)],0.01),P.M("frame",pink,0.3))
  a=P.Part(); P.arm(a,1,'down',skin,skin,cuff=False)
  # a spritz in the right hand
  b=P.Part(); x,y,z=P.arm(b,-1,'low',skin,skin,cuff=False); gx=x+0.03; y-=0.07
  b.add(f'cyl(0.008,0.1, segs=8, at={P.V((gx,y,z+0.07))})',P.M("glass",(0.85,0.94,0.98),0.05,0.3))
  b.add(f'cone(0.045,0.085,0.15, segs=18, z0={z+0.11:.3f}) | move({gx:.3f},{y:.3f},0)',P.M("spritz",(1.0,0.36,0.03),0.15,0,(0.45,0.1,0.0)))
  b.add(P.pipe([(gx,y,z+0.2),(gx+0.05,y+0.02,z+0.36)],0.009),P.M("straw",(0.05,0.05,0.05),0.5))
  b.add(P.ball(0.045,(gx,y-0.07,z+0.26),(0.35,1,1),10),P.M("slice",(1.0,0.6,0.05),0.5))
  legs={}
  for s in (1,-1):
    legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,skin,pink,sock=skin)
  return body,{1:a,-1:b},legs
def lucchetto():
  G=M("brass",(0.98,0.75,0.2),0.25,1.0,(0.22,0.14,0.0))
  L=['smooth(45)',
     f'_case = box(0.13,0.34,0.27) | bevel(all,0.045,segs=2) | move(0,0,0.16) | {G}',
     f'_sh = tube([(0,0.1,0.28),(0,0.1,0.4),(0,0.06,0.47),(0,0,0.49),(0,-0.06,0.47),(0,-0.1,0.4),(0,-0.1,0.28)], r=0.03) | {M("steel",(0.82,0.86,0.92),0.18,1.0)}',
     f'_heart = [sphere(0.05, segs=16, at=(0.068,s*0.035,0.19)) for s in [-1,1]] | scale(1,1,1) | {M("heart",(0.9,0.05,0.15),0.35,0,(0.3,0.0,0.02))}',
     f'_tip = cone(0.0,0.066,0.09, segs=16, z0=0.09) | move(0.068,0,0) | {M("heart",(0.9,0.05,0.15),0.35,0,(0.3,0.0,0.02))}',
     'body = _case | add(_sh) | add(_heart) | add(_tip)']
  return '\n'.join(L)+'\n'
for n,f in [('calciante',calciante),('macellaio',macellaio),('pellettiere',pellettiere),('studentessa',studentessa)]:
  P.build(D,n,*f())
open(f'{D}/lucchetto.sculta','w').write(lucchetto())
print('ok')
