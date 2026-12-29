# Genova models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# vecchietta - the grumbling old lady at her window, bucket in hand (no legs: the sill hides them)
# camallo - docker with a sack on his shoulder; focacciaio - offended focaccia baker with his peel
# braccino - the tight-fisted gentleman clutching his purse; mazzo - a bundle of banknotes to collect
import os,math,random,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
# ---------------- the four of them, on the shared caricature body (../personaggi.py)
def vecchietta():
  """No legs: the window sill hides them, so the body is built standing and lowered by DOWN."""
  DOWN=0.66; skin=(0.86,0.57,0.43); shawl=(0.45,0.14,0.5); dress=(0.11,0.12,0.19); hair=(0.82,0.8,0.78); S=P.M("skin",skin,0.62)
  body=P.Part(); P.torso(body,dress,dress,1.1,buckle=False)
  rows=[P.oval(1.0,0.19,0.23),P.oval(1.16,0.15,0.25),P.oval(1.27,0.095,0.17)]
  body.add(f'loft([{", ".join(rows)}], segs=20) | cut(box(0.3,0.09,0.5, at=(0.22,0,1.05)))',P.M("shawl",shawl,0.85))
  P.head(body,skin,hair,'angry'); P.cap_hair(body,hair,0.6,(1,1.08,0.82))
  body.add(P.ball(0.11,(-0.19,0,P.HZ+0.16),segs=14),P.M("hair",hair,0.6))
  for s in (-1,1): body.add(f'cyl(0.04,0.1, axis=y, segs=12, at=(0.09,{s*0.1},{P.HZ+0.23}))',P.M("curler",(0.98,0.45,0.62),0.6))
  zinc=P.M("zinc",(0.62,0.67,0.74),0.3,0.8)
  arms={}
  for s in (1,-1):
    a=arms[s]=P.Part()
    a.add(P.pipe([(0,s*0.2,1.17),(0.06,s*0.4,1.45),(0.1,s*0.19,1.82)],0.064),P.M("sleeve",shawl,0.85))
    a.add(P.ball(0.075,(0.1,s*0.175,1.86),segs=12),S)
  a=arms[-1]
  a.add(f'cone(0.12,0.17,0.3, segs=24, z0={P.HZ+0.31}) | move(0.1,0,0)',zinc)
  a.add(f'torus(0.172,0.014, segs=28, rings=8) | move(0.1,0,{P.HZ+0.61})',zinc)
  a.add(f'cyl(0.16,0.016, segs=24, at=(0.1,0,{P.HZ+0.607}))',P.M("water",(0.25,0.62,0.9),0.1,0,(0.02,0.1,0.18)))
  lines=['smooth(50)']+body.code('_up')+[f'body = _up | move(0,0,{-DOWN})']
  for s,n in ((1,'l'),(-1,'r')):
    lines+=arms[s].code(f'_up_{n}')+[f'arm_{n} = _up_{n} | move(0,0,{-DOWN}) | pivot((0,{s*0.2},{1.17-DOWN:.2f}))']
  return '\n'.join(lines)+'\n'
def camallo():
  skin=(0.7,0.42,0.27); hair=(0.14,0.08,0.05); white=(0.95,0.95,0.92); pants=(0.12,0.17,0.3); blue=(0.05,0.14,0.42)
  S=P.M("skin",skin,0.62); jute=P.M("jute",(0.74,0.56,0.28),0.95)
  body=P.Part(); P.torso(body,white,pants,1.15,buckle=False); P.shirt_stripes(body,(0.8,0.08,0.07),1.15)
  body.add(f'loft([{P.oval(0.78,0.165,0.2)}, {P.oval(0.87,0.183,0.205)}], segs=20)',P.M("sash",blue,0.7))
  P.head(body,skin,hair,'angry')
  body.add(f'sphere(0.175, segs=22) | scale(1.02,1.16,0.85) | move(0.045,0,{P.HZ-0.11}) | cut(box(0.3,0.34,0.17, at=(0.2,0,{P.HZ-0.075})))',P.M("beard",hair,0.95))
  body.add(f'sphere(0.232, segs=24, rings=14) | scale(1,1,0.95) | move(-0.03,0,{P.HZ+0.08}) | cut(box(0.6,0.6,0.3, at=(0,0,{P.HZ+0.01})))',P.M("cap",blue,0.9))
  body.add(f'torus(0.205,0.035, segs=28, rings=8) | move(-0.035,0,{P.HZ+0.16})',P.M("cap",blue,0.9))
  # the sack of coffee on his left shoulder, held from below
  body.add(P.pipe([(0,0.2,1.17),(0.08,0.42,1.18),(0.08,0.42,1.42)],0.085),S)
  body.add(P.ball(0.09,(0.08,0.42,1.18),segs=12),S); body.add(P.ball(0.085,(0.08,0.42,1.46),segs=12),S)
  body.add(P.ball(0.24,(-0.02,0.4,1.7),(1,0.95,1.2),18,(14,0,0)),jute)
  body.add('torus(0.075,0.024, segs=20, rings=8) | rot(14,0,0) | move(-0.02,0.33,1.98)',P.M("rope",(0.42,0.3,0.14),0.9))
  body.add('text3d("CAFFE", height=0.085, depth=0.02) | rot(90,0,90) | move(0.222,0.4,1.7)',P.M("ink",(0.16,0.07,0.03),0.6))
  b=P.Part(); x,y,z=P.arm(b,-1,'low',skin,skin,cuff=False)
  b.add(P.pipe([(0,-0.2,1.17),(0.02,-0.29,0.95)],0.085),S)
  b.add(f'box(0.26,0.26,0.24, at={P.V((x+0.08,y-0.02,z+0.1))}) | bevel(all,0.02,segs=1)',P.M("wood",(0.75,0.5,0.22),0.7))
  for dz in (0.02,0.19): b.add(f'box(0.275,0.275,0.035, at={P.V((x+0.08,y-0.02,z+dz))})',P.M("slat",(0.45,0.28,0.11),0.8))
  return body,{-1:b},P.legs_pair(pants,(0.14,0.08,0.04))
def focacciaio():
  skin=(0.93,0.58,0.45); hair=(0.06,0.04,0.03); white=(0.97,0.96,0.93); pants=(0.36,0.39,0.44); wood=P.M("wood",(0.78,0.52,0.24),0.6)
  body=P.Part(); P.torso(body,white,pants,1.4,buckle=False)
  rows=[P.oval(0.46,0.17,0.19),P.oval(0.72,0.176,0.2),P.oval(0.9,0.226,0.205),P.oval(1.04,0.176,0.215),P.oval(1.09,0.158,0.21)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.6,1.0, at=(-0.17,0,0.8)))',P.M("apron",(0.08,0.45,0.2),0.8))
  P.head(body,skin,hair,'angry'); P.moustache(body,hair,1.4)
  body.add(f'cyl(0.165,0.13, segs=22, at=(-0.02,0,{P.HZ+0.23}))',P.M("chef",white,0.8))
  body.add(P.ball(0.18,(-0.01,0,P.HZ+0.33),(1,1,0.65),16),P.M("chef",white,0.8))
  # the peel, planted like a halberd
  x,y,z=P.arm(body,1,'low',white,skin)
  body.add(P.pipe([(x,y+0.03,0.55),(x-0.01,y+0.1,1.75)],0.03),wood)
  body.add(f'box(0.055,0.36,0.38, at={P.V((x-0.01,y+0.12,1.93))}) | bevel(all,0.02,segs=1)',wood)
  # a slab of focaccia
  b=P.Part(); x,y,z=P.arm(b,-1,'low',white,skin); fx,fz=x+0.1,z+0.08
  b.add(f'box(0.28,0.34,0.07, at={P.V((fx,y,fz))}) | bevel(all,0.028,segs=2)',P.M("crust",(0.95,0.64,0.14),0.55))
  for i in range(9): b.add(P.ball(0.026,(fx-0.075+(i%3)*0.075,y-0.1+(i//3)*0.1,fz+0.035),(1,1,0.45),8),P.M("spot",(0.68,0.34,0.05),0.5))
  return body,{-1:b},P.legs_pair(pants,(0.06,0.05,0.05))
def braccino():
  skin=(0.88,0.65,0.52); grey=(0.66,0.64,0.62); suit=(0.3,0.25,0.17); shirt=(0.93,0.9,0.8); pants=(0.22,0.19,0.15)
  body=P.Part(); P.torso(body,suit,pants,0.9,buckle=False); P.lapels(body,shirt)
  for s in (-1,1): body.add(f'box(0.012,0.08,0.085, at=(0.15,{s*0.11},0.92))',P.M("patch",(0.55,0.38,0.18),0.9))
  P.head(body,skin,grey,'angry'); P.moustache(body,grey,0.8); P.coppola(body,(0.17,0.14,0.1))
  for s in (-1,1):
    body.add(P.ball(0.085,(-0.08,s*0.18,P.HZ+0.04),(1,0.6,1),12),P.M("hair",grey,0.9))
    body.add(f'torus(0.062,0.01, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",(0.08,0.06,0.05),0.3,0.6))
  # both hands clutch the money box to his chest
  S=P.M("skin",skin,0.62); SL=P.M("sleeve",suit,0.85)
  def clutch(part,s):
    part.add(P.pipe([(0,s*0.2,1.17),(0.06,s*0.3,0.92),(0.24,s*0.13,0.98)],0.064),SL)
    part.add(P.ball(0.066,(0.06,s*0.3,0.92),segs=12),SL)
    part.add(P.ball(0.068,(0.27,s*0.11,0.99),segs=12),S)
    for i in range(3): part.add(P.ball(0.027,(0.32,s*(0.1-i*0.008),1.02-i*0.035),(1,1.4,1),8),S)
  clutch(body,1)
  b=P.Part(); clutch(b,-1)
  pig=P.M("pig",(0.97,0.45,0.55),0.35)
  b.add(P.ball(0.12,(0.28,0,1.02),(0.85,1.15,0.95),18),pig)
  b.add(P.ball(0.045,(0.39,0,1.02),(0.8,1,0.85),12),pig)
  for s in (-1,1):
    b.add(P.ball(0.012,(0.423,s*0.017,1.02),segs=8),P.M("hole",(0.2,0.03,0.05),0.8))
    b.add(P.ball(0.016,(0.37,s*0.055,1.07),segs=8),P.M("hole",(0.2,0.03,0.05),0.8))
    b.add(f'cone(0.032,0.003,0.06, segs=8, z0=0) | rot({-s*30},0,0) | move(0.3,{s*0.075},1.1)',pig)
  b.add('box(0.03,0.09,0.012, at=(0.27,0,1.135))',P.M("coin",(1,0.78,0.2),0.3,0.3,(0.3,0.2,0.0)))
  return body,{-1:b},P.legs_pair(pants,(0.14,0.08,0.04))
def mazzo():
  NOTE=M("note",(0.35,0.75,0.42),0.7,0,(0.05,0.16,0.07)); N2=M("note2",(0.55,0.85,0.55),0.7,0,(0.08,0.18,0.08)); BAND=M("band",(0.99,0.95,0.82),0.6,0,(0.2,0.18,0.12)); INK=M("ink",(0.05,0.28,0.12),0.6)
  L=['smooth(45)']
  random.seed(7)
  body=[]
  for k,(cx,cz) in enumerate([(-0.0,0.08),(0.03,0.175),(-0.02,0.27)]):
    a=random.uniform(-9,9)
    L.append(f'_w{k} = box(0.24,0.46,0.09) | bevel(all,0.008,segs=1) | rot(0,0,{a:.1f}) | move({cx},0,{cz}) | {NOTE if k%2==0 else N2}')
    L.append(f'_b{k} = box(0.255,0.11,0.1) | rot(0,0,{a:.1f}) | move({cx},0,{cz}) | {BAND}')
  L.append(f'_eu = text3d("500", height=0.07, depth=0.008) | rot(0,0,90) | move(-0.02,0.15,0.316) | {INK}')
  L.append(f'_eu2 = text3d("500", height=0.07, depth=0.008) | rot(0,0,90) | move(-0.02,-0.15,0.316) | {INK}')
  L.append('body = _w0 | add(_b0) | add(_w1) | add(_b1) | add(_w2) | add(_b2) | add(_eu) | add(_eu2)')
  return '\n'.join(L)+'\n'
for n,f in [('camallo',camallo),('focacciaio',focacciaio),('braccino',braccino)]:
  P.build(D,n,*f())
for n,f in [('vecchietta',vecchietta),('mazzo',mazzo)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
