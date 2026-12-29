# Bari models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# signora - orecchiette lady with her rolling pin; pescatore - fisherman swinging an octopus
# parente - wedding relative with the eighteenth course; postofisso - the framed permanent-job contract to collect
import os,math,random,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
# ---------------- the three of them, on the shared caricature body (../personaggi.py)
def signora():
  skin=(0.84,0.57,0.43); hair=(0.72,0.7,0.68); dress=(0.08,0.12,0.34); white=(0.96,0.94,0.88); tights=(0.45,0.29,0.22); wood=P.M("wood",(0.76,0.5,0.22),0.6)
  body=P.Part(); P.torso(body,dress,dress,1.2,buckle=False)
  body.add(f'loft([{P.oval(0.4,0.25,0.3)}, {P.oval(0.62,0.21,0.262)}, {P.oval(0.9,0.178,0.195)}], segs=24)',P.M("shirt",dress,0.85))
  rows=[P.oval(0.46,0.258,0.2),P.oval(0.66,0.222,0.19),P.oval(0.9,0.196,0.17),P.oval(1.05,0.166,0.14)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.8,1.0, at=(-0.16,0,0.8)))',P.M("apron",white,0.8))
  random.seed(5)
  for i in range(36):
    a=random.choice([-1,1])*random.uniform(0.75,2.6); z=random.uniform(0.46,0.72); k=(z-0.4)/0.22
    body.add(P.ball(0.02,((0.25-0.04*k)*math.cos(a),(0.3-0.038*k)*math.sin(a),z),segs=6),P.M("flower",(0.97,0.72,0.8),0.8))
  P.head(body,skin,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.08,0.82))
  body.add(P.ball(0.115,(-0.21,0,P.HZ+0.13),segs=14),P.M("hair",hair,0.6))
  for s in (-1,1):
    body.add(f'torus(0.062,0.01, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",(0.28,0.12,0.05),0.3,0.6))
    body.add(P.ball(0.028,(0.0,s*0.235,P.HZ-0.09),segs=8),P.M("gold",(1,0.76,0.22),0.22,1.0))
  a=P.Part(); P.arm(a,1,'down',dress,skin)
  # the rolling pin, raised over her head
  b=P.Part(); x,y,z=P.arm(b,-1,'high',dress,skin)
  b.add(P.pipe([(x,y,z-0.12),(x,y,z+0.56)],0.026),wood)
  b.add(P.pipe([(x,y,z+0.09),(x,y,z+0.44)],0.068),wood)
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.leg(legs[s],s,tights,(0.62,0.07,0.1))
  return body,{1:a,-1:b},legs
def pescatore():
  skin=(0.7,0.42,0.27); hair=(0.16,0.11,0.08); white=(0.95,0.95,0.92); green=(0.05,0.34,0.28); yellow=(0.98,0.74,0.03); red=(0.8,0.07,0.05)
  body=P.Part(); P.torso(body,white,green,1.1,buckle=False); P.shirt_stripes(body,(0.05,0.18,0.6),1.1)
  body.add(f'loft([{P.oval(0.78,0.165,0.2)}, {P.oval(0.92,0.182,0.206)}, {P.oval(1.0,0.174,0.215)}], segs=20)',P.M("waders",green,0.45))
  for s in (-1,1): body.add(P.pipe([(0.165,s*0.09,0.98),(0.15,s*0.1,1.13),(0.085,s*0.13,1.27)],0.022),P.M("waders",green,0.45))
  P.head(body,skin,hair,'happy'); P.moustache(body,hair,1.1)
  body.add(f'sphere(0.232, segs=24, rings=14) | scale(1,1,0.95) | move(-0.03,0,{P.HZ+0.08}) | cut(box(0.6,0.6,0.3, at=(0,0,{P.HZ+0.01})))',P.M("cap",red,0.9))
  body.add(f'torus(0.205,0.035, segs=28, rings=8) | move(-0.035,0,{P.HZ+0.16})',P.M("cap",red,0.9))
  body.add(P.ball(0.065,(-0.04,0,P.HZ+0.34),segs=10),P.M("cap",red,0.9))
  a=P.Part(); P.arm(a,1,'down',skin,skin,cuff=False)
  # the octopus, held low by the neck so that it never hides his face
  b=P.Part(); x,y,z=P.arm(b,-1,'low',skin,skin,cuff=False)
  OCT=P.M("octopus",(0.72,0.16,0.42),0.3); SUCK=P.M("sucker",(0.98,0.7,0.72),0.5); cx,cy=x+0.08,y-0.04
  b.add(P.ball(0.125,(cx,cy,z+0.13),(1,1,1.15),18),OCT)
  for s in (-1,1):
    b.add(P.ball(0.036,(cx+0.11,cy+s*0.045,z+0.15),segs=10),P.M("eyew",(0.98,0.98,0.92),0.3))
    b.add(P.ball(0.018,(cx+0.143,cy+s*0.045,z+0.148),segs=8),P.M("pupil",(0.03,0.02,0.02),0.2))
  for i in range(8):
    t=2*math.pi*i/8
    q=[(cx+r*math.cos(t+w),cy+r*math.sin(t+w),z+h) for r,w,h in [(0.0,0,0.05),(0.1,0,-0.08),(0.13,0.4,-0.24),(0.19,0.8,-0.33),(0.19,1.2,-0.27)]]
    b.add(P.pipe(q,0.028,8),OCT)
    for u in q[1:4]: b.add(P.ball(0.016,(u[0]+0.022*math.cos(t),u[1]+0.022*math.sin(t),u[2]),segs=6),SUCK)
  legs=P.legs_pair(green,yellow)
  for s in (1,-1):
    legs[s].add(P.pipe([(0.012,s*0.112,0.42),(0,s*0.115,0.12)],0.105),P.M("boot",yellow,0.35))
  return body,{1:a,-1:b},legs
def parente():
  skin=(0.94,0.56,0.42); hair=(0.045,0.03,0.025); suit=(0.3,0.33,0.42); white=(0.97,0.96,0.93); red=(0.82,0.05,0.09); pants=(0.14,0.15,0.2)
  body=P.Part(); P.torso(body,suit,pants,1.45)
  body.add('loft([(0.86,[(0.212,-0.05),(0.224,0),(0.212,0.05)]), (0.9,[(0.212,-0.055),(0.224,0),(0.212,0.055)]), (1.22,[(0.118,-0.085),(0.128,0),(0.118,0.085)])])',P.M("collar",white,0.7))
  body.add('loft([(0.88,[(0.228,-0.018),(0.236,0),(0.228,0.018)]), (1.04,[(0.186,-0.034),(0.196,0),(0.186,0.034)]), (1.2,[(0.138,-0.02),(0.146,0),(0.138,0.02)])])',P.M("tie",red,0.4))
  body.add('box(0.02,0.17,0.15, at=(0.15,0,1.19)) | bevel(all,0.008,segs=1)',P.M("napkin",(1,1,0.98),0.6))
  body.add(P.ball(0.045,(0.14,0.14,1.14),segs=10),P.M("carnation",(0.98,0.2,0.35),0.8))
  P.head(body,skin,hair,'happy'); P.moustache(body,hair,1.35); P.cap_hair(body,hair,0.3,(0.95,1.02,0.74)); P.quiff(body,hair,0.3)
  a=P.Part(); P.arm(a,1,'down',suit,skin)
  # the tray with the eighteenth course, held out to you
  b=P.Part(); x,y,z=P.arm(b,-1,'low',suit,skin); tx,ty,tz=x+0.14,y+0.08,z+0.07
  b.add(f'box(0.3,0.44,0.028, at={P.V((tx,ty,tz))}) | bevel(all,0.01,segs=1)',P.M("silver",(0.85,0.86,0.9),0.2,0.8))
  b.add(f'box(0.23,0.36,0.075, at={P.V((tx,ty,tz+0.05))}) | bevel(all,0.025,segs=2)',P.M("crust",(0.88,0.42,0.06),0.6))
  random.seed(2)
  for i in range(22):
    name,c=("cheese",(1.0,0.82,0.3)) if i%3 else ("sugo",(0.85,0.08,0.03))
    b.add(P.ball(random.uniform(0.032,0.05),(tx+random.uniform(-0.085,0.085),ty+random.uniform(-0.14,0.14),tz+0.09+random.uniform(0,0.035)),segs=8),P.M(name,c,0.45))
  return body,{1:a,-1:b},P.legs_pair(pants,(0.04,0.025,0.02))
def postofisso():
  GD=M("frame",(1.0,0.76,0.25),0.25,1.0); PAPER=M("paper",(0.99,0.97,0.9),0.7,0,(0.25,0.23,0.18)); INK=M("ink",(0.08,0.07,0.1),0.5); RED=M("stamp",(0.8,0.04,0.05),0.4,0,(0.3,0.0,0.0))
  L=['smooth(45)',
     f'_frame = box(0.06,0.46,0.6, at=(0,0,0.32)) | cut(box(0.1,0.38,0.52, at=(0,0,0.32))) | {GD}',
     f'_paper = box(0.02,0.4,0.54, at=(0,0,0.32)) | {PAPER}',
     f'_t1 = text3d("POSTO", height=0.075, depth=0.006) | rot(90,0,90) | move(0.014,0,0.5) | {INK}',
     f'_t2 = text3d("FISSO", height=0.075, depth=0.006) | rot(90,0,90) | move(0.014,0,0.4) | {INK}',
     f'_lines = [box(0.006,w,0.012, at=(0.012,0,z)) for w,z in [(0.3,0.3),(0.28,0.26),(0.31,0.22)]] | {INK}',
     f'_seal = torus(0.055,0.012, segs=28) | rot(0,90,0) | move(0.018,-0.09,0.14) | {RED} | add(cyl(0.028,0.008, segs=18) | rot(0,90,0) | move(0.016,-0.09,0.14) | {RED})',
     f'_sign = tube([(0.014,0.04,0.12),(0.014,0.08,0.16),(0.014,0.1,0.11),(0.014,0.14,0.15),(0.014,0.17,0.13)], r=0.006) | {INK}',
     f'_back = text3d("POSTO", height=0.075, depth=0.006) | rot(90,0,-90) | move(-0.014,0,0.42) | {INK}',
     'body = _frame | add(_paper) | add(_t1) | add(_t2) | add(_lines) | add(_seal) | add(_sign) | add(_back)']
  return '\n'.join(L)+'\n'
for n,f in [('signora',signora),('pescatore',pescatore),('parente',parente)]:
  P.build(D,n,*f())
open(f'{D}/postofisso.sculta','w').write(postofisso())
print('ok')
