# Campobasso models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# zampognaro - the bagpiper in his sheepskin; nonna - with the pot and the ladle; smarrito - the tourist lost behind his map
# impiegato - with the rubber stamp; mucca - a grey Podolian cow of the transumanza; prova - a proof that Molise exists
import os,math,random,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
# ---------------- the four of them, on the shared caricature body (../personaggi.py)
def held(body,s,sleeve,skin,elbow,hand):
  """An arm that stays with the body, bent to hold something in front of it."""
  SL=P.M("sleeve",sleeve,0.85)
  body.add(P.pipe([(0,s*0.2,1.17),elbow,hand],0.064),SL)
  body.add(P.ball(0.066,elbow,segs=12),SL)
  body.add(P.ball(0.07,hand,segs=12),P.M("skin",skin,0.62))
def zampognaro():
  skin=(0.82,0.52,0.36); hair=(0.19,0.12,0.07); white=(0.95,0.93,0.86); pants=(0.25,0.17,0.09); cape=(0.42,0.2,0.08)
  wood=P.M("wood",(0.6,0.35,0.13),0.55); red=P.M("red",(0.8,0.07,0.05),0.7); fur=P.M("fur",(0.95,0.9,0.76),0.98)
  body=P.Part(); P.torso(body,white,pants,1.05,buckle=False)
  rows=[P.oval(0.82,0.172,0.208),P.oval(0.95,0.18,0.212),P.oval(1.08,0.172,0.222),P.oval(1.18,0.142,0.232),P.oval(1.27,0.09,0.16)]
  body.add(f'loft([{", ".join(rows)}], segs=20) | cut(box(0.24,0.12,0.6, at=(0.2,0,1.1)))',fur)
  body.add(f'loft([{P.oval(0.42,0.11,0.25,-0.17)}, {P.oval(0.95,0.1,0.25,-0.15)}, {P.oval(1.26,0.07,0.2,-0.08)}], segs=24)',P.M("cape",cape,0.9))
  P.head(body,skin,hair,'happy')
  body.add(f'sphere(0.175, segs=22) | scale(1.02,1.16,0.85) | move(0.045,0,{P.HZ-0.11}) | cut(box(0.3,0.34,0.17, at=(0.2,0,{P.HZ-0.075})))',P.M("beard",hair,0.95))
  # pointed hat with a feather
  H=P.M("hat",(0.17,0.1,0.05),0.8)
  body.add(f'cyl(0.3,0.024, segs=26, at=(-0.03,0,{P.HZ+0.17}))',H)
  body.add(f'cone(0.19,0.07,0.24, segs=22, z0={P.HZ+0.17}) | move(-0.03,0,0)',H)
  body.add(f'cyl(0.184,0.045, segs=22, at=(-0.03,0,{P.HZ+0.205}))',red)
  body.add(P.pipe([(-0.04,0.16,P.HZ+0.2),(-0.1,0.22,P.HZ+0.4),(-0.2,0.23,P.HZ+0.48)],0.028),P.M("feather",(0.08,0.55,0.22),0.8))
  # the zampogna: bag, drones over the left shoulder, chanters below
  bag=P.M("bag",(0.9,0.84,0.66),0.95)
  body.add(P.ball(0.17,(0.23,0.09,0.98),(0.9,1.15,1.05),18),bag)
  for pts in [[(0.27,0.14,1.08),(0.19,0.28,1.35),(0.08,0.34,1.68)],[(0.3,0.06,1.1),(0.27,0.17,1.32),(0.2,0.24,1.55)]]:
    body.add(P.pipe(pts,0.028),wood); body.add(f'cyl(0.052,0.055, segs=14, at={P.V(pts[-1])})',wood)
  body.add(P.pipe([(0.32,0.04,0.9),(0.38,-0.02,0.68),(0.4,-0.06,0.5)],0.026),wood)
  body.add(f'cyl(0.05,0.065, segs=14, at=(0.402,-0.063,0.48))',wood)
  body.add('torus(0.08,0.016, segs=20, rings=8) | move(0.23,0.09,1.14)',red)
  held(body,1,cape,skin,(0.06,0.36,0.93),(0.33,0.22,0.97))
  r=P.Part(); held(r,-1,cape,skin,(0.1,-0.3,0.9),(0.38,-0.07,0.72))
  return body,{-1:r},P.legs_pair(pants,(0.3,0.15,0.05))
def nonna():
  skin=(0.87,0.6,0.46); hair=(0.85,0.83,0.8); dress=(0.1,0.09,0.13); tights=(0.2,0.16,0.15)
  copper=P.M("copper",(0.9,0.42,0.18),0.3,0.7); wood=P.M("wood",(0.8,0.54,0.24),0.6); pasta=P.M("pasta",(1.0,0.82,0.4),0.6)
  body=P.Part(); P.torso(body,dress,dress,1.2,buckle=False)
  body.add(f'loft([{P.oval(0.4,0.25,0.3)}, {P.oval(0.62,0.21,0.262)}, {P.oval(0.9,0.178,0.195)}], segs=24)',P.M("shirt",dress,0.85))
  rows=[P.oval(0.46,0.258,0.2),P.oval(0.66,0.222,0.19),P.oval(0.9,0.196,0.17),P.oval(1.02,0.165,0.14)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.8,1.0, at=(-0.16,0,0.8)))',P.M("apron",(0.96,0.94,0.88),0.85))
  body.add('torus(0.11,0.03, segs=24, rings=8) | scale(1,1.15,1) | move(0,0,1.22)',P.M("shawl",(0.65,0.08,0.22),0.85))
  P.head(body,skin,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.08,0.82))
  body.add(P.ball(0.115,(-0.19,0,P.HZ+0.18),segs=14),P.M("hair",hair,0.6))
  for s in (-1,1): body.add(f'torus(0.062,0.01, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",(0.1,0.07,0.05),0.3,0.6))
  # the pot against her hip
  held(body,1,dress,skin,(0.04,0.37,0.92),(0.24,0.36,0.9))
  body.add('cone(0.14,0.165,0.19, segs=22, z0=0.8) | move(0.33,0.2,0)',copper)
  body.add('torus(0.167,0.016, segs=26, rings=8) | move(0.33,0.2,0.99)',copper)
  body.add('cyl(0.155,0.02, segs=22, at=(0.33,0.2,0.985))',P.M("sauce",(0.75,0.09,0.03),0.4))
  for i in range(9):
    k=(i%3)/2+0.3
    body.add(P.ball(0.038,(0.33+0.1*math.cos(i*2.4)*k,0.2+0.1*math.sin(i*2.4)*k,1.005),(1,1,0.7),8),pasta)
  # the ladle, raised: eat!
  r=P.Part(); x,y,z=P.arm(r,-1,'high',dress,skin)
  r.add(P.pipe([(x,y,z-0.1),(x,y,z+0.34)],0.028),wood)
  r.add(P.ball(0.095,(x,y,z+0.42),(1,1,0.85),14),wood)
  r.add(P.ball(0.07,(x+0.03,y,z+0.47),(1,1,0.7),10),pasta)
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.leg(legs[s],s,tights,(0.5,0.06,0.15))
  return body,{-1:r},legs
def smarrito():
  skin=(0.96,0.6,0.47); hair=(0.55,0.3,0.08); shirt=(0.08,0.55,0.75); khaki=(0.68,0.52,0.28)
  body=P.Part(); P.torso(body,shirt,khaki,1.2)
  P.head(body,skin,hair,'sleepy'); P.cap_hair(body,hair,0.5,(0.95,1.0,0.7)); P.brim_hat(body,(0.93,0.78,0.42),(0.82,0.18,0.08),0.3,0.18,0.12)
  for i in range(6): body.add(P.ball(0.028,(0.16 if i in (2,3) else 0.135,-0.14+0.056*i,0.9+0.09*(i%3)),(0.5,1,1),8),P.M("flower",(1,0.82,0.15),0.7))
  body.add('box(0.18,0.32,0.38, at=(-0.23,0,1.04)) | bevel(all,0.06,segs=2)',P.M("pack",(0.88,0.18,0.08),0.7))
  # the map, upside down and no help at all: a big red question mark
  paper=P.M("paper",(0.97,0.95,0.82),0.8); mx,mz=0.38,0.98
  body.add(f'box(0.018,0.6,0.4, at=({mx},0,{mz}))',paper)
  body.add(f'box(0.006,0.11,0.36, at=({mx+0.011},-0.21,{mz}))',P.M("sea",(0.25,0.58,0.88),0.8))
  body.add(P.pipe([(mx+0.014,-0.13,mz-0.12),(mx+0.014,-0.04,mz-0.01),(mx+0.014,0.03,mz-0.1),(mx+0.014,0.09,mz-0.04)],0.01),P.M("road",(0.9,0.35,0.08),0.8))
  q=P.M("q",(0.85,0.04,0.04),0.6)
  body.add(P.pipe([(mx+0.018,0.11,mz+0.09),(mx+0.018,0.14,mz+0.14),(mx+0.018,0.2,mz+0.13),(mx+0.018,0.21,mz+0.07),(mx+0.018,0.16,mz+0.02),(mx+0.018,0.158,mz-0.04)],0.022),q)
  body.add(P.ball(0.028,(mx+0.018,0.158,mz-0.12),segs=8),q)
  for y in (-0.1,0.1): body.add(f'box(0.022,0.008,0.4, at=({mx},{y},{mz}))',P.M("fold",(0.72,0.68,0.55),0.8))
  held(body,1,shirt,skin,(0.08,0.36,0.93),(0.37,0.31,0.95))
  r=P.Part(); held(r,-1,shirt,skin,(0.08,-0.36,0.93),(0.37,-0.31,0.95))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,khaki,(0.4,0.26,0.14),sandal=True)
  return body,{-1:r},legs
def impiegato():
  skin=(0.86,0.64,0.52); hair=(0.2,0.13,0.08); cardigan=(0.36,0.43,0.24); white=(0.94,0.95,0.98); pants=(0.3,0.29,0.36)
  body=P.Part(); P.torso(body,cardigan,pants,1.1); P.lapels(body,white,(0.55,0.06,0.09))
  P.head(body,skin,hair,'angry')
  for s in (-1,1):
    body.add(P.ball(0.1,(-0.08,s*0.175,P.HZ+0.07),(1,0.65,1),12),P.M("hair",hair,0.9))
    body.add(f'torus(0.063,0.012, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{P.HZ+0.035})',P.M("frame",(0.05,0.04,0.04),0.3,0.5))
  body.add(P.pipe([(0.1,-0.11,P.HZ+0.19),(0.04,0.0,P.HZ+0.235),(-0.04,0.11,P.HZ+0.2)],0.012),P.M("hair",hair,0.9))   # the comb-over
  # the form, stamped NO
  held(body,1,cardigan,skin,(0.04,0.35,0.91),(0.28,0.3,0.93))
  body.add('box(0.02,0.26,0.34, at=(0.33,0.21,1.0))',P.M("paper",(0.98,0.97,0.93),0.8))
  body.add('text3d("NO", height=0.14, depth=0.016) | rot(90,0,90) | move(0.345,0.21,0.98)',P.M("ink",(0.82,0.03,0.03),0.5))
  # the rubber stamp, coming down
  r=P.Part(); x,y,z=P.arm(r,-1,'high',cardigan,skin); wood=P.M("wood",(0.55,0.3,0.1),0.45)
  r.add(P.ball(0.075,(x,y,z+0.09),segs=14),wood)
  r.add(f'cyl(0.042,0.12, segs=14, at={P.V((x,y,z+0.18))})',wood)
  r.add(f'box(0.14,0.19,0.085, at={P.V((x,y,z+0.27))}) | bevel(all,0.015,segs=1)',wood)
  r.add(f'box(0.146,0.196,0.028, at={P.V((x,y,z+0.325))})',P.M("ink",(0.82,0.03,0.03),0.5))
  return body,{-1:r},P.legs_pair(pants,(0.09,0.05,0.03))
def mucca():
  HIDE=M("hide",(0.8,0.78,0.74),0.85); DARK=M("dark",(0.34,0.32,0.31),0.85); HORN=M("horn",(0.93,0.88,0.72),0.35); NOSE=M("nose",(0.14,0.12,0.12),0.5)
  BRASS=M("brass",(0.95,0.72,0.22),0.25,1.0); EYE=M("eye",(0.04,0.03,0.02),0.15); STRAP=M("strap",(0.6,0.1,0.06),0.7)
  L=['def ov(x, a, b, dz) = (x, [(a*cos(2*pi*i/28), b*sin(2*pi*i/28)+dz) for i in range(28)])','smooth(50)']
  L.append(f'_body = sphere(0.36, segs=32) | scale(1.75,0.95,0.98) | move(-0.05,0,0.82) | {HIDE} | add(sphere(0.28, segs=24) | scale(1.0,1.05,1.05) | move(0.33,0,0.92) | {DARK}) | add(sphere(0.3, segs=24) | scale(1.0,1.0,1.0) | move(-0.45,0,0.87) | {HIDE})')
  L.append(f'_neck = tube([(0.4,0,0.95),(0.68,0,1.12),(0.8,0,1.18)], r=0.16) | {DARK}')
  L.append(f'_head = sphere(0.17, segs=24) | scale(1.15,0.9,1.0) | move(0.87,0,1.2) | {HIDE} | add(sphere(0.11, segs=20) | scale(1.2,1.0,0.85) | move(1.03,0,1.1) | {DARK}) | add(sphere(0.07, segs=14) | scale(0.8,1.3,0.8) | move(1.12,0,1.09) | {NOSE})')
  L.append(f'_eyes = [sphere(0.028, segs=10, at=(0.99,s*0.11,1.25)) for s in [-1,1]] | {EYE}')
  L.append(f'_ears = [sphere(0.07, segs=12) | scale(0.6,1.5,0.55) | move(0.8,s*0.2,1.26) for s in [-1,1]] | {DARK}')
  L.append(f'_horns = [tube([(0.85,s*0.09,1.33),(0.86,s*0.3,1.43),(0.88,s*0.37,1.62),(0.95,s*0.3,1.76)], r=0.033) for s in [-1,1]] | {HORN}')
  L.append(f'_strap = torus(0.17,0.026, segs=28) | rot(0,55,0) | move(0.66,0,1.08) | {STRAP} | add(cone(0.1,0.055,0.13, z0=0.76) | move(0.74,0,0) | {BRASS})')
  L.append(f'_tail = tube([(-0.68,0,0.98),(-0.8,0,0.8),(-0.8,0,0.46)], r=0.025) | {DARK} | add(sphere(0.05, segs=10) | scale(1,1,1.8) | move(-0.8,0,0.38) | {NOSE})')
  L.append(f'_udder = sphere(0.12, segs=16) | scale(1.2,1.1,0.8) | move(-0.3,0,0.5) | {M("udder",(0.9,0.6,0.55),0.7)}')
  L.append('body = _body | add(_neck) | add(_head) | add(_eyes) | add(_ears) | add(_horns) | add(_strap) | add(_tail) | add(_udder)')
  for n,x,y in [('leg_a',0.32,0.2),('leg_b',0.32,-0.2),('leg_c',-0.46,0.2),('leg_d',-0.46,-0.2)]:
    L.append(f'{n} = cone(0.055,0.11,0.64, z0=0.06) | move({x},{y},0) | {HIDE} | add(cyl(0.068,0.09, segs=16, at=({x},{y},0.045)) | {NOSE}) | pivot(({x},{y},0.7))')
  return '\n'.join(L)+'\n'
def prova():
  PARCH=M("parch",(0.95,0.86,0.6),0.7,0,(0.14,0.11,0.05)); ROLL=M("roll",(0.86,0.72,0.42),0.7,0,(0.1,0.07,0.02)); RED=M("red",(0.82,0.07,0.05),0.4,0,(0.16,0.01,0)); INK=M("ink",(0.14,0.08,0.04),0.6)
  L=['smooth(45)']
  L.append(f'_sheet = box(0.34,0.4,0.035) | move(0,0,0.04) | {PARCH}')
  L.append(f'_rolls = [cyl(0.038,0.44, segs=16) | rot(90,0,0) | move(x,0,0.045) for x in [-0.19,0.19]] | {ROLL}')
  L.append(f'_t = text3d("MOLISE", height=0.075, depth=0.01) | rot(0,0,90) | move(-0.07,0,0.058) | {INK}')
  L.append(f'_t2 = text3d("ESISTE", height=0.055, depth=0.01) | rot(0,0,90) | move(0.02,0,0.058) | {INK}')
  L.append(f'_seal = cyl(0.062,0.028, segs=20, at=(0.11,-0.11,0.066)) | {RED}')
  L.append(f'_ribbon = [box(0.11,0.03,0.008, at=(0.165,y,0.062)) for y in [-0.14,-0.085]] | {RED}')
  L.append('body = _sheet | add(_rolls) | add(_t) | add(_t2) | add(_seal) | add(_ribbon)')
  return '\n'.join(L)+'\n'
for f in [zampognaro,nonna,smarrito,impiegato]:
  P.build(D,f.__name__,*f())
for f in [mucca,prova]:
  open(f'{D}/{f.__name__}.sculta','w').write(f())
print('ok')
