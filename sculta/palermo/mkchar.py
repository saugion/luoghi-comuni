# Palermo characters (Sculta): mafioso (boss with lupara), picciotto (collects the pizzo). The body comes from ../personaggi.py.
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
from personaggi import *

GOLD=M("gold",(1,0.76,0.22),0.22,1.0)

def mafioso():
  skin=(0.84,0.58,0.42); hair=(0.04,0.03,0.025); suit=(0.045,0.045,0.055)
  body=Part(); torso(body,suit,suit,1.45,buckle=False); lapels(body,(0.012,0.012,0.015),tie=(0.95,0.94,0.9))
  for y in (-0.15,-0.1,-0.05,0.05,0.1,0.15):                                            # pinstripes
    x=0.212*max(0,1-(y/0.2)**2)**0.5
    body.add(pipe([(x*0.72,y*0.93,0.82),(x+0.012,y,0.93),(x-0.008,y,1.05),(x*0.66,y,1.19)],0.005),M("pin",(0.55,0.55,0.6),0.5))
  head(body,skin,hair,'smug'); coppola(body,(0.19,0.17,0.15)); shades(body); moustache(body,hair,1.15)
  body.add(pipe([(0.2,-0.04,HZ-0.13),(0.33,-0.09,HZ-0.14)],0.02),M("cigar",(0.3,0.15,0.06),0.8))
  body.add(ball(0.022,(0.34,-0.095,HZ-0.14),segs=8),M("ember",(1,0.3,0.03),0.4,0,(1,0.3,0.02)))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down',suit,skin); x,y,z=hand
    a.add(f'torus(0.035,0.012, segs=16, rings=8) | rot(90,0,0) | move({x+0.04},{y},{z-0.02})',GOLD)
    if s==1:                                                                            # the lupara, barrels down
      STEEL=M("barrel",(0.1,0.1,0.12),0.3,0.9)
      for dy in (-0.028,0.028): a.add(f'cyl(0.027,0.42, segs=12, at={V((x+0.045,y+dy,z-0.21))})',STEEL)
      a.add(f'box(0.08,0.09,0.1, at={V((x+0.045,y,z+0.01))}) | bevel(all,0.015,segs=1)',STEEL)
      a.add(f'box(0.08,0.06,0.18, at={V((x+0.01,y,z+0.13))}) | bevel(all,0.025,segs=2)',M("stock",(0.4,0.18,0.06),0.45))
  legs=legs_pair(suit,(0.015,0.012,0.012))
  for s in (1,-1): legs[s].add(f'box(0.12,0.16,0.04, at=(0.02,{s*0.118},0.125)) | bevel(all,0.015,segs=1)',M("spat",(0.95,0.95,0.92),0.6))
  return body,arms,legs

def picciotto():
  skin=(0.86,0.6,0.44); hair=(0.03,0.022,0.018); shirt=(0.012,0.012,0.016); jeans=(0.07,0.11,0.26)
  body=Part(); torso(body,shirt,jeans,0.9)
  body.add('loft([(0.96,[(0.155,-0.014),(0.163,0),(0.155,0.014)]), (1.22,[(0.115,-0.09),(0.13,0),(0.115,0.09)])])',M("vest",(0.95,0.95,0.93),0.8))
  for s in (-1,1): body.add(pipe([(0.165,s*0.02,0.95),(0.158,s*0.1,1.16),(0.1,s*0.14,1.27)],0.03),M("lapel",shirt,0.4))
  for k in (0,1): body.add(f'torus({0.1+k*0.025},0.01, segs=28, rings=8) | scale(1,1.1,1) | rot(0,{-28-k*9},0) | move({0.052+k*0.012},0,{1.17-k*0.06})',GOLD)
  head(body,skin,hair,'angry'); coppola(body,(0.012,0.012,0.015))
  for s in (-1,1): body.add(f'box(0.09,0.02,0.11, at=(0.06,{s*0.2},{HZ+0.06}))',M("hair",hair,0.95))   # sideburns
  body.add(pipe([(0.2,0.05,HZ-0.13),(0.31,0.11,HZ-0.15)],0.008),M("wood",(0.85,0.72,0.45),0.7))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down',shirt,skin); x,y,z=hand
    if s==-1:                                                                           # the envelope with the pizzo
      a.add(f'box(0.21,0.035,0.14, at={V((x+0.09,y,z-0.02))}) | bevel(all,0.008,segs=1)',M("envelope",(0.93,0.84,0.58),0.8))
      a.add(f'box(0.13,0.02,0.04, at={V((x+0.1,y,z+0.06))})',M("cash",(0.3,0.65,0.33),0.7))
    else: a.add(f'torus(0.058,0.014, segs=20, rings=8) | move({x-0.005},{y},{z+0.085})',GOLD)
  legs=legs_pair(jeans,(0.02,0.015,0.015))
  return body,arms,legs

for name,make in [('mafioso',mafioso),('picciotto',picciotto)]: build(D,name,*make())
print('ok')
