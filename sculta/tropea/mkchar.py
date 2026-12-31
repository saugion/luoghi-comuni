# Tropea models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# tedesco - sunburnt, socks in his sandals; venditore - fake Tropea onions; bagnante - the sunbed holder
# suv - the emigrant home for August, Milan plates; materasso - a flying air bed; treccia - the braid of red onions
import os,sys,math
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
RED=(0.82,0.16,0.08); TAN=(0.7,0.36,0.2); SKIN=(0.9,0.58,0.42)
ONION=(0.45,0.03,0.2); LEAF=(0.82,0.66,0.3)
def cipolla(part,at,r=0.07):
  x,y,z=at
  part.add(P.ball(r,(x,y,z),(1,1,0.92),12),P.M("onion",ONION,0.45,0,(0.06,0,0.02)))
  part.add(f'cyl({r*0.28},{r*0.7}, segs=8, at={P.V((x,y,z+r*0.95))})',P.M("leaf",LEAF,0.9))
def legs(skin,shorts,shoe,sock,sandal=False):
  out={}
  for s in (1,-1): out[s]=P.Part(); P.bare_leg(out[s],s,skin,shorts,shoe,sock=sock,sandal=sandal)
  return out
def tedesco():
  hair=(0.95,0.8,0.35); shirt=(0.92,0.92,0.88); shorts=(0.45,0.38,0.2)
  body=P.Part(); P.torso(body,shirt,shorts,1.15,buckle=False)
  P.head(body,RED,hair,'happy'); P.cap_hair(body,hair,0.7); P.brim_hat(body,(0.75,0.68,0.45),(0.2,0.2,0.2),0.29,0.19,0.09,0.2)
  # the camera on his belly
  body.add('box(0.07,0.14,0.1, at=(0.18,0,1.0)) | bevel(all,0.015,segs=1)',P.M("camera",(0.05,0.05,0.06),0.3,0.4))
  body.add('cyl(0.035,0.05, segs=14) | rot(0,90,0) | move(0.23,0,1.0)',P.M("lens",(0.2,0.35,0.5),0.1,0.6))
  a=P.Part(); P.arm(a,1,'down',shirt,RED,cuff=False)
  b=P.Part(); x,y,z=P.arm(b,-1,'high',shirt,RED,cuff=False)
  b.add(f'box(0.09,0.12,0.3, at={P.V((x+0.02,y,z+0.14))}) | bevel(all,0.035,segs=2)',P.M("sandal",(0.34,0.18,0.07),0.7))
  for dz in (0.08,0.2): b.add(f'box(0.11,0.13,0.035, at={P.V((x+0.02,y,z+dz))})',P.M("strap",(0.2,0.1,0.04),0.6))
  return body,{1:a,-1:b},legs(RED,shorts,(0.34,0.18,0.07),(0.97,0.97,0.97),True)
def venditore():
  hair=(0.1,0.06,0.03); shirt=(0.16,0.42,0.2); apron=(0.93,0.89,0.76); pants=(0.2,0.18,0.16)
  body=P.Part(); P.torso(body,shirt,pants,1.2,buckle=False)
  rows=[P.oval(0.44,0.18,0.2),P.oval(0.72,0.185,0.21),P.oval(0.9,0.19,0.215),P.oval(1.02,0.165,0.205)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.6,1.0, at=(-0.16,0,0.7)))',P.M("apron",apron,0.85))
  P.head(body,TAN,hair,'smug'); P.moustache(body,hair,1.4); P.coppola(body,(0.3,0.24,0.18))
  # a braid round his neck
  for i,(x,y,z) in enumerate([(0.13,-0.17,1.2),(0.18,-0.11,1.1),(0.21,-0.03,1.04),(0.21,0.06,1.05),(0.18,0.13,1.12),(0.13,0.18,1.21)]): cipolla(body,(x,y,z),0.052)
  a=P.Part(); x,y,z=P.arm(a,1,'low',shirt,TAN)
  for i in range(4): cipolla(a,(x+0.06,y+(0.03 if i%2 else -0.03),z-0.04-i*0.075),0.055)
  b=P.Part(); x,y,z=P.arm(b,-1,'high',shirt,TAN); cipolla(b,(x+0.02,y,z+0.1),0.085)
  return body,{1:a,-1:b},P.legs_pair(pants,(0.12,0.07,0.03))
def bagnante():
  hair=(0.35,0.3,0.27); suit=(0.03,0.2,0.7); white=(0.96,0.95,0.9)
  body=P.Part(); P.torso(body,TAN,suit,1.38,buckle=False)
  P.head(body,TAN,hair,'angry'); P.ball_cap(body,(0.9,0.75,0.05)); P.shades(body)
  # a striped towel over one shoulder
  for i,c in enumerate([(0.95,0.25,0.2),white,(0.95,0.25,0.2)]):
    body.add(P.pipe([(0.17,0.1+i*0.035,0.92),(0.15,0.12+i*0.035,1.2),(0,0.13+i*0.035,1.3),(-0.15,0.12+i*0.035,1.05)],0.02),P.M("towel%d"%i,c,0.9))
  # a folded sunbed under the arm, held high, ready to fly
  a=P.Part(); P.arm(a,1,'down',TAN,TAN,cuff=False)
  b=P.Part(); x,y,z=P.arm(b,-1,'high',TAN,TAN,cuff=False)
  for dy in (-0.14,0.14): b.add(P.pipe([(x+0.02,y+dy,z-0.28),(x+0.02,y+dy,z+0.5)],0.022),P.M("frame",(0.8,0.82,0.85),0.3,0.8))
  for i in range(6): b.add(f'box(0.03,0.28,0.085, at={P.V((x+0.02,y,z-0.16+i*0.11))})',P.M("cloth%d"%(i%2),(0.05,0.5,0.75) if i%2 else white,0.85))
  return body,{1:a,-1:b},legs(TAN,suit,(0.1,0.1,0.12),TAN)
for f in [tedesco,venditore,bagnante]:
  P.build(D,f.__name__,*f())

def scrivi(name,parts):
  open(f'{D}/{name}.sculta','w').write('\n'.join(['smooth(40)']+parts)+'\n')
# the emigrant's SUV: big, black, polished, Milan plates, himself at the window with an arm out
def suv():
  body=P.Part(); black=P.M("paint",(0.035,0.04,0.05),0.18,0.7); glass=P.M("glass",(0.25,0.4,0.55),0.08,0.6); chrome=P.M("chrome",(0.85,0.87,0.9),0.15,0.95)
  body.add('box(1.7,0.86,0.36, at=(0,0,0.45)) | bevel(all,0.09,segs=2)',black)
  body.add('box(0.98,0.78,0.36, at=(-0.2,0,0.8)) | bevel(all,0.12,segs=2)',black)
  body.add('box(0.02,0.66,0.22, at=(0.3,0,0.82))',glass)
  for s in (-1,1): body.add(f'box(0.66,0.02,0.2, at=(-0.2,{s*0.392},0.83))',glass)
  body.add('box(0.05,0.46,0.16, at=(0.86,0,0.47)) | bevel(all,0.02,segs=1)',chrome)
  for i in range(4): body.add(f'box(0.052,0.42,0.012, at=(0.868,0,{0.42+i*0.034}))',P.M("grid",(0.05,0.05,0.06),0.4))
  for s in (-1,1): body.add(P.ball(0.07,(0.84,s*0.3,0.52),(0.5,1.2,0.8),10),P.M("light",(1,0.95,0.75),0.2,0,(0.7,0.6,0.35)))
  body.add('box(0.02,0.34,0.09, at=(0.875,0,0.34))',P.M("plate",(0.96,0.96,0.96),0.4,0,(0.25,0.25,0.25)))
  for s in (-1,1): body.add(f'box(0.022,0.045,0.09, at=(0.876,{s*0.148},0.34))',P.M("blue",(0.03,0.12,0.6),0.4,0,(0.0,0.02,0.2)))
  for x in (-0.55,0.55):
    for s in (-1,1):
      body.add(f'cyl(0.21,0.16, segs=20) | rot(90,0,0) | move({x},{s*0.42},0.21)',P.M("tyre",(0.02,0.02,0.02),0.9))
      body.add(f'cyl(0.1,0.17, segs=14) | rot(90,0,0) | move({x},{s*0.425},0.21)',chrome)
  # the holiday, tied on the roof
  body.add('box(0.5,0.44,0.18, at=(-0.34,0,1.08)) | bevel(all,0.05,segs=2)',P.M("case",(0.75,0.1,0.08),0.6))
  body.add('box(0.34,0.3,0.14, at=(0.02,0.1,1.05)) | bevel(all,0.04,segs=2)',P.M("case2",(0.95,0.7,0.05),0.6))
  head=P.Part(); P.head(head,TAN,(0.08,0.05,0.03),'happy'); P.cap_hair(head,(0.08,0.05,0.03),0.3); P.shades(head)
  lines=head.code('_testa')+[f'_t = _testa | move(0,0,{-P.HZ}) | scale(0.8,0.8,0.8) | move(0.06,0.44,0.9)']
  arm=P.pipe([(0.0,0.42,0.72),(0.2,0.56,0.7),(0.34,0.52,0.72)],0.05)
  body.add(arm,P.M("skin",TAN,0.62))
  b=body.code('_carro')
  scrivi('suvtp',lines+b+['body = _carro | add(_t)'])
suv()
def materasso():
  p=P.Part(); a=(0.05,0.55,0.8); b=(1.0,0.45,0.05)
  for i in range(4):
    y=-0.27+i*0.18
    p.add(P.pipe([(-0.42,y,0.12),(0.3,y,0.12)],0.092),P.M("tube%d"%(i%2),a if i%2 else b,0.25,0.1,tuple(c*0.12 for c in (a if i%2 else b))))
    for x in (-0.42,0.3): p.add(P.ball(0.092,(x,y,0.12),segs=12),P.M("tube%d"%(i%2),a if i%2 else b,0.25,0.1))
  p.add(P.pipe([(0.43,-0.27,0.15),(0.43,0.27,0.15)],0.11),P.M("pillow",(0.95,0.93,0.85),0.3))
  for s in (-1,1):   # it has eyes, and it is cross
    p.add(P.ball(0.055,(0.52,s*0.11,0.2),segs=10),P.M("eyew",(0.97,0.96,0.92),0.3))
    p.add(P.ball(0.025,(0.57,s*0.1,0.2),segs=8),P.M("pupil",(0.03,0.02,0.02),0.3))
    p.add(P.pipe([(0.55,s*0.04,0.245),(0.53,s*0.18,0.29)],0.016),P.M("pupil",(0.03,0.02,0.02),0.3))
  scrivi('materasso',p.code('body'))
materasso()
def treccia():
  p=P.Part()
  for i in range(5):
    for s in (-1,1): cipolla(p,(0,s*(0.075-i*0.006),0.1+i*0.1),0.085-i*0.007)
  straw=P.M("leaf",LEAF,0.9,0,(0.1,0.08,0.02))
  p.add(P.pipe([(0,0,0.1),(0,0,0.66)],0.022),straw)
  p.add('torus(0.075,0.022, segs=20, rings=8) | rot(0,90,0) | move(0,0,0.73)',straw)
  scrivi('treccia',p.code('body'))
treccia()
print('ok')
