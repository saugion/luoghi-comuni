# Torino models (Sculta). Units: metres, x forward, y left, z up.
# madama (handbag), satanista (hood and candle), umarell (flat cap, spanner), ultra (striped shirt), scarabeo, toret
import os,math,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
# ---------------- the four of them, on the shared caricature body (../personaggi.py): the thing they wave is in arm_r
def madama():
  skin=(0.95,0.68,0.55); coat=(0.42,0.07,0.34); hair=(0.8,0.78,0.86); stockings=(0.34,0.19,0.13)
  body=P.Part(); P.torso(body,coat,stockings,0.95,buckle=False)
  body.add(f'loft([{P.oval(0.45,0.23,0.27)}, {P.oval(0.72,0.175,0.22)}, {P.oval(0.9,0.15,0.194)}], segs=24)',P.M("shirt",coat,0.85))
  P.head(body,skin,hair,'smug'); P.cap_hair(body,hair,0.6,(1,1.08,0.85))
  body.add(P.ball(0.1,(-0.21,0,P.HZ+0.05),segs=14),P.M("hair",hair,0.6))
  body.add(f'cyl(0.215,0.028, segs=26, at=(-0.03,0,{P.HZ+0.215}))',P.M("hat",(0.28,0.03,0.22),0.7))
  body.add(f'cyl(0.125,0.13, segs=22, at=(-0.04,0,{P.HZ+0.28}))',P.M("hat",(0.28,0.03,0.22),0.7))
  body.add(f'cyl(0.13,0.035, segs=22, at=(-0.04,0,{P.HZ+0.245}))',P.M("band",(0.98,0.7,0.12),0.5))
  body.add(P.ball(0.045,(0.08,0.07,P.HZ+0.26),segs=10),P.M("band",(0.98,0.7,0.12),0.5))
  for i in range(9):
    a=-1.4+i*0.35
    body.add(P.ball(0.027,(0.075+0.09*math.cos(a),0.14*math.sin(a),1.215-0.07*math.cos(a)),segs=8),P.M("pearl",(0.98,0.96,0.9),0.2,0.2))
  for z in (0.86,0.97): body.add(P.ball(0.02,(0.16,0,z),segs=8),P.M("btn",(1,0.76,0.22),0.22,1.0))
  a=P.Part(); P.arm(a,1,'down',coat,skin)
  # the red handbag, swung over her head
  b=P.Part(); x,y,z=P.arm(b,-1,'high',coat,skin); bag=P.M("bag",(0.82,0.04,0.09),0.35)
  b.add(f'torus(0.08,0.015, segs=22, rings=8) | rot(0,90,0) | move{P.V((x,y,z+0.08))}',bag)
  b.add(f'box(0.14,0.32,0.23, at={P.V((x,y,z+0.24))}) | bevel(all,0.04,segs=2)',bag)
  b.add(P.ball(0.028,(x+0.075,y,z+0.3),segs=8),P.M("btn",(1,0.76,0.22),0.22,1.0))
  return body,{1:a,-1:b},P.legs_pair(stockings,(0.16,0.05,0.05))
def satanista():
  skin=(0.76,0.68,0.66); robe=(0.1,0.035,0.17); hair=(0.04,0.02,0.03); R=P.M("shirt",robe,0.9)
  body=P.Part(); P.torso(body,robe,robe,0.95,buckle=False)
  body.add(f'loft([{P.oval(0.13,0.25,0.3)}, {P.oval(0.55,0.19,0.245)}, {P.oval(0.9,0.15,0.194)}], segs=24)',R)
  body.add(f'loft([{P.oval(0.82,0.162,0.208)}, {P.oval(0.89,0.158,0.203)}], segs=20)',P.M("cord",(0.7,0.04,0.08),0.6))
  P.head(body,skin,hair,'angry')
  for s in (-1,1): body.add(P.ball(0.021,(0.222,s*0.07,P.HZ+0.035),(0.6,1,1),10),P.M("redeye",(1,0.1,0.05),0.3,0,(1,0.12,0.04)))
  body.add(f'cone(0.055,0.004,0.16, segs=10, z0=0) | rot(180,0,0) | move(0.19,0,{P.HZ-0.17})',P.M("beard",hair,0.9))
  # the hood, with its point
  body.add(f'sphere(0.265, segs=24, rings=14) | scale(1,1,1.08) | move(-0.035,0,{P.HZ+0.035}) | cut(box(0.3,0.35,0.4, at=(0.23,0,{P.HZ-0.01})))',P.M("hood",robe,0.9))
  body.add(f'torus(0.19,0.028, segs=28, rings=8) | rot(0,90,0) | scale(1,0.98,1.12) | move(0.08,0,{P.HZ+0.005})',P.M("hood",robe,0.9))
  body.add(f'cone(0.14,0.004,0.32, segs=14, z0=0) | rot(0,-35,0) | move(-0.1,0,{P.HZ+0.22})',P.M("hood",robe,0.9))
  gold=P.M("gold",(1,0.76,0.22),0.22,1.0)
  body.add('torus(0.072,0.013, segs=26, rings=8) | rot(0,90,0) | move(0.16,0,1.06)',gold)
  for t in (0,60,120): body.add(f'box(0.012,0.135,0.015) | rot({t},0,0) | move(0.162,0,1.06)',gold)
  a=P.Part(); P.arm(a,1,'down',robe,skin)
  # the candle
  b=P.Part(); x,y,z=P.arm(b,-1,'high',robe,skin)
  b.add(f'cyl(0.04,0.25, segs=14, at={P.V((x,y,z+0.14))})',P.M("wax",(0.95,0.92,0.82),0.6))
  b.add(P.ball(0.045,(x,y,z+0.33),(0.8,0.8,1.7),12),P.M("flame",(1,0.6,0.12),0.4,0,(1,0.45,0.04)))
  return body,{1:a,-1:b},P.legs_pair(robe,(0.05,0.025,0.03))
def umarell():
  skin=(0.93,0.62,0.48); grey=(0.72,0.72,0.75); jacket=(0.08,0.22,0.46); vest=(0.56,0.42,0.22); pants=(0.2,0.2,0.24)
  body=P.Part(); P.torso(body,jacket,pants,1.2)
  rows=[P.oval(0.9,0.19,0.205),P.oval(1.05,0.183,0.22),P.oval(1.17,0.14,0.232),P.oval(1.27,0.09,0.16)]
  body.add(f'loft([{", ".join(rows)}], segs=20) | cut(box(0.24,0.1,0.6, at=(0.21,0,1.15)))',P.M("vest",vest,0.95))
  body.add('text3d("FIAT 1971", height=0.038, depth=0.012) | rot(90,0,90) | move(0.183,0.1,1.08)',P.M("ink",(0.97,0.95,0.85),0.6))
  P.head(body,skin,grey,'smug'); P.moustache(body,grey,0.95); P.coppola(body,(0.32,0.32,0.2))
  for s in (-1,1):
    body.add(P.ball(0.085,(-0.08,s*0.18,P.HZ+0.04),(1,0.6,1),12),P.M("hair",grey,0.9))
    body.add(f'torus(0.063,0.011, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",(0.07,0.05,0.04),0.3,0.6))
  body.add(P.pipe([(0.232,-0.022,P.HZ+0.045),(0.232,0.022,P.HZ+0.045)],0.009),P.M("frame",(0.07,0.05,0.04),0.3,0.6))
  a=P.Part(); P.arm(a,1,'down',jacket,skin)
  # the spanner
  b=P.Part(); x,y,z=P.arm(b,-1,'high',jacket,skin); steel=P.M("steel",(0.72,0.76,0.82),0.3,0.8)
  b.add(f'box(0.04,0.055,0.34, at={P.V((x,y,z+0.12))}) | bevel(all,0.012,segs=1)',steel)
  b.add(f'torus(0.065,0.028, segs=22, rings=8) | rot(0,90,0) | move{P.V((x,y,z+0.34))} | cut(box(0.1,0.07,0.11, at={P.V((x,y,z+0.42))}))',steel)
  return body,{1:a,-1:b},P.legs_pair(pants,(0.26,0.13,0.05))
def ultra():
  skin=(0.93,0.62,0.48); hair=(0.13,0.07,0.035); white=(0.97,0.97,0.97); black=(0.03,0.03,0.04); yellow=(0.98,0.75,0.05)
  body=P.Part(); P.torso(body,white,black,1.1,buckle=False)
  rows=[(0.82,0.147,0.187),(0.9,0.165,0.19),(1.04,0.15,0.205),(1.17,0.125,0.215),(1.23,0.098,0.17)]
  for y in (-0.11,-0.037,0.037,0.11):
    body.add(P.pipe([((a+0.004)*math.sqrt(max(0,1-(y/b)**2)),y,z) for z,a,b in rows],0.021),P.M("stripe",black,0.75))
  P.head(body,skin,hair,'angry'); P.cap_hair(body,hair,0.4,(0.95,1.0,0.72))
  body.add(P.ball(0.075,(-0.02,0,P.HZ+0.27),(1.4,0.8,0.8),12),P.M("hair",hair,0.4))
  for s in (-1,1): body.add(f'box(0.012,0.06,0.022, at=(0.198,{s*0.125},{P.HZ-0.025}))',P.M("paint",black,0.6))
  body.add('torus(0.105,0.04, segs=24, rings=10) | scale(1,1.12,1) | rot(0,-10,0) | move(0.015,0,1.22)',P.M("scarf",yellow,0.9))
  body.add(P.pipe([(0.11,0.07,1.2),(0.185,0.09,1.06),(0.19,0.095,0.88)],0.035),P.M("scarf",yellow,0.9))
  a=P.Part(); P.arm(a,1,'down',white,skin)
  # the yellow card
  b=P.Part(); x,y,z=P.arm(b,-1,'high',white,skin)
  b.add(f'box(0.02,0.16,0.23, at={P.V((x+0.02,y,z+0.14))}) | bevel(all,0.006,segs=1)',P.M("card",(1,0.82,0.03),0.4,0,(0.2,0.15,0.0)))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,black,(0.96,0.3,0.05))
  return body,{1:a,-1:b},legs
def scarabeo():
  G=M("lapis",(0.05,0.2,0.75),0.2,0.7,(0.02,0.08,0.35),1.0)
  L=['smooth(45)']
  L.append(f'_shell = sphere(0.13, segs=28) | scale(1.25,0.95,0.6) | move(-0.03,0,0.12) | cut(box(0.3,0.008,0.2, at=(-0.08,0,0.2))) | {G}')
  L.append(f'_head = sphere(0.062, segs=18) | scale(0.9,1.1,0.6) | move(0.14,0,0.11) | {GOLD}')
  L.append(f'_rim = torus(0.108,0.012, segs=36) | scale(1.32,1.0,1) | move(-0.03,0,0.115) | {GOLD}')
  L.append(f'_legs = [tube([(-0.12,s*0.08,0.11),(-0.09,s*0.17,0.1),(-0.1,s*0.2,0.02)], r=0.012) for s in [-1,1]] | {GOLD} | add([tube([(-0.02,s*0.08,0.11),(0.01,s*0.17,0.1),(0.0,s*0.2,0.02)], r=0.012) for s in [-1,1]] | {GOLD}) | add([tube([(0.08,s*0.08,0.11),(0.13,s*0.17,0.1),(0.16,s*0.2,0.02)], r=0.012) for s in [-1,1]] | {GOLD})')
  L.append(f'_ant = [tube([(0.18,s*0.025,0.12),(0.24,s*0.07,0.16)], r=0.007) for s in [-1,1]] | {GOLD}')
  L.append('body = _shell | add(_head) | add(_rim) | add(_legs) | add(_ant)')
  return '\n'.join(L)+'\n'
def toret():
  G=M("toretgreen",(0.04,0.3,0.14),0.35,0.55)
  L=['smooth(45)']
  L.append(f'_base = cyl(0.17,0.06, segs=28, at=(0,0,0.03)) | {M("grate",(0.2,0.2,0.22),0.6,0.6)}')
  L.append(f'_col = cyl(0.095,0.62, segs=24, at=(0,0,0.36)) | add(cyl(0.11,0.04, segs=24, at=(0,0,0.64))) | add(sphere(0.095, segs=20) | scale(1,1,0.75) | move(0,0,0.68)) | {G}')
  L.append(f'_bull = sphere(0.062, segs=16) | scale(1.1,1,1.05) | move(0.11,0,0.55) | add(sphere(0.042, segs=14) | scale(1.2,1,0.85) | move(0.165,0,0.525)) | add([tube([(0.1,s*0.045,0.59),(0.11,s*0.1,0.62),(0.12,s*0.095,0.67)], r=0.011) for s in [-1,1]]) | add([sphere(0.018, segs=8, at=(0.09,s*0.062,0.575)) for s in [-1,1]]) | {G}')
  L.append(f'_eye = [sphere(0.009, segs=8, at=(0.17,s*0.022,0.56)) for s in [-1,1]] | {GOLD}')
  L.append('body = _base | add(_col) | add(_bull) | add(_eye)')
  return '\n'.join(L)+'\n'
for n,f in [('madama',madama),('satanista',satanista),('umarell',umarell),('ultra',ultra)]:
  P.build(D,n,*f())
for n,f in [('scarabeo',scarabeo),('toret',toret)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
