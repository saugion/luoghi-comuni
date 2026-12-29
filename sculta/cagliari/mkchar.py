# Cagliari models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# pecora / pecoranera - enemies (charge); ladro - tourist stealing sand (throws it); pastore - gruff, harmless shepherd
# anziano - old man shouting murra at the bar; sabbia - the bottle of stolen sand to bring back
import os,math,random,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
def sheep(black=False):
  random.seed(7 if black else 3)
  wool=(0.09,0.08,0.09) if black else (0.95,0.92,0.84)
  W=M("wool",wool,1.0); SK=M("face",(0.05,0.04,0.04) if black else (0.16,0.11,0.09),0.8); HOOF=M("hoof",(0.04,0.03,0.03),0.5)
  puffs=[]
  for ix,x in enumerate([-0.34,-0.18,0.0,0.18,0.31]):
    ry=[0.17,0.23,0.25,0.23,0.18][ix]
    for k in range(8):
      a=2*math.pi*(k+0.5*(ix%2))/8
      y=ry*math.cos(a)+random.uniform(-.012,.012); z=0.52+ry*0.9*math.sin(a)+random.uniform(-.012,.012)
      puffs.append(f'sphere({random.uniform(.1,.13):.3f}, segs=10, at=({x:.3f},{y:.3f},{z:.3f}))')
  L=[COMMON,f'_core = sphere(0.24, segs=20) | scale(1.7,1.0,0.95) | move(0,0,0.52) | {W}',f'_puffs = [{", ".join(puffs)}] | {W}']
  L.append(f'_head = loft([ell(0.0,0.11,0.1), ell(0.12,0.09,0.085), ell(0.24,0.055,0.06), ell(0.29,0.04,0.045)], segs=20) | rot(0,112,0) | move(0.42,0,0.72) | {SK}')
  L.append(f'_tuft = [sphere(0.07, segs=10, at=p) for p in [(0.42,0,0.83),(0.38,0.06,0.79),(0.38,-0.06,0.79),(0.47,0,0.81)]] | {W}')
  L.append(f'_ears = [sphere(0.05, segs=12) | scale(0.6,1.6,0.45) | rot(s*-22,0,0) | move(0.43,s*0.14,0.73) for s in [-1,1]] | {SK}')
  L.append(f'_eyew = [sphere(0.03, segs=12, at=(0.53,s*0.06,0.72)) for s in [-1,1]] | {M("eyew",(0.97,0.97,0.93),0.3)}')
  L.append(f'_pup = [sphere(0.016, segs=10, at=(0.556,s*0.062,0.718)) for s in [-1,1]] | {M("pupil",(0.9,0.05,0.02) if black else (0.03,0.02,0.02),0.2,0,(0.6,0.02,0.0) if black else None)}')
  L.append(f'_brow = [box(0.025,0.07,0.014) | rot(s*24,0,0) | move(0.54,s*0.062,0.757) for s in [-1,1]] | {M("brow",(0.02,0.015,0.015),0.9)}')
  L.append(f'_nose = sphere(0.02, segs=10, at=(0.675,0,0.62)) | {M("nose",(0.5,0.25,0.25),0.6)}')
  extra=''
  if black:
    L.append(f'_horn = [tube([(0.41,s*0.06,0.82),(0.33,s*0.14,0.86),(0.3,s*0.2,0.76),(0.38,s*0.21,0.7),(0.45,s*0.2,0.75)], r=0.027) for s in [-1,1]] | {M("horn",(0.75,0.62,0.4),0.5)}')
    extra=' | add(_horn)'
  L.append(f'_collar = torus(0.115,0.018, segs=24) | rot(0,62,0) | move(0.37,0,0.62) | {M("collar",(0.45,0.15,0.08),0.7)}')
  L.append(f'_bell = cone(0.06,0.035,0.1, segs=12, z0=0.42) | move(0.47,0,0) | {M("bell",(0.85,0.62,0.2),0.3,1.0)}')
  L.append('body = _core | add(_puffs) | add(_head) | add(_tuft) | add(_ears) | add(_eyew) | add(_pup) | add(_brow) | add(_nose) | add(_collar) | add(_bell)'+extra)
  L.append(f'tail = sphere(0.08, segs=10, at=(-0.46,0,0.56)) | {W}')
  for n,x,s in [('leg_fl',0.24,1),('leg_fr',0.24,-1),('leg_bl',-0.24,1),('leg_br',-0.24,-1)]:
    L.append(f'{n} = cyl(0.036,0.34, segs=10, at=({x},{s*0.13},0.2)) | {SK} | add(cyl(0.044,0.06, segs=10, at=({x+0.008},{s*0.13},0.03)) | {HOOF}) | pivot(({x},{s*0.13},0.38))')
  return '\n'.join(L)+'\n'
# ---------------- the people, on the shared caricature body (../personaggi.py)
def ladro():
  skin=(0.95,0.6,0.47); hair=(0.4,0.22,0.1); white=(0.97,0.97,0.95); orange=(0.95,0.45,0.04); blue=(0.04,0.4,0.75)
  sand=(0.95,0.78,0.45); red=(0.92,0.06,0.08)
  body=P.Part(); P.torso(body,white,blue,1.3,buckle=False)
  for s in (-1,1): body.add(P.pipe([(0.06,s*0.11,1.27),(0.14,s*0.09,1.13),(0.165,s*0.085,0.98)],0.022),P.M("strap",orange,0.7))
  P.head(body,skin,hair,'smug'); P.shades(body); P.brim_hat(body,(0.88,0.69,0.3),(0.03,0.5,0.55))
  body.add(P.ball(0.036,(0.287,0,P.HZ-0.025),(0.6,1,1),10),P.M("cream",(0.99,0.99,0.99),0.3))
  body.add('box(0.22,0.4,0.48, at=(-0.26,0,1.05)) | bevel(all,0.08,segs=2)',P.M("pack",orange,0.7))
  body.add(P.ball(0.14,(-0.26,0,1.3),(0.9,1.25,0.6),14),P.M("sand",sand,1.0))
  # a handful of sand to throw
  a=P.Part(); x,y,z=P.arm(a,1,'down',skin,skin,cuff=False)
  a.add(P.ball(0.085,(x+0.05,y,z-0.03),(1,1,0.85),10),P.M("sand",sand,1.0))
  # the red toy bucket, full
  b=P.Part(); x,y,z=P.arm(b,-1,'low',skin,skin,cuff=False); bx,by=x+0.06,y-0.02
  b.add(f'cone(0.085,0.115,0.17, segs=18, z0={z-0.21:.3f}) | move({bx:.3f},{by:.3f},0)',P.M("bucket",red,0.35))
  b.add(P.ball(0.108,(bx,by,z-0.04),(1,1,0.45),14),P.M("sand",sand,1.0))
  b.add(P.pipe([(bx,by-0.11,z-0.05),(x,y,z+0.04),(bx,by+0.11,z-0.05)],0.01),P.M("handle",(0.98,0.85,0.1),0.4))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,blue,(0.4,0.26,0.14),sandal=True)
  return body,{1:a,-1:b},legs
def oldman(n):
  skin=(0.74,0.48,0.34); grey=(0.6,0.58,0.56); white=(0.94,0.92,0.86); black=(0.035,0.03,0.03)
  velvet=(0.13,0.075,0.04) if n=='pastore' else (0.075,0.095,0.13)
  pants=(0.09,0.06,0.04) if n=='pastore' else (0.11,0.11,0.12)
  body=P.Part(); P.torso(body,white,pants,1.15)
  rows=[P.oval(0.86,0.172,0.205),P.oval(0.95,0.182,0.21),P.oval(1.08,0.175,0.222),P.oval(1.18,0.142,0.232),P.oval(1.27,0.09,0.16)]
  body.add(f'loft([{", ".join(rows)}], segs=20) | cut(box(0.24,0.13,0.6, at=(0.2,0,1.1)))',P.M("velvet",velvet,0.95))
  for s in (-1,1): body.add(P.ball(0.084,(-0.012,s*0.2,1.155),(1,1,0.95),12),P.M("velvet",velvet,0.95))
  P.head(body,skin,grey,'angry' if n=='pastore' else 'happy'); P.moustache(body,grey,1.3); P.coppola(body,black)
  if n=='pastore':
    body.add(P.ball(0.13,(0.09,0,P.HZ-0.19),(0.95,1.2,0.75),16),P.M("hair",grey,0.95))
    fleece=P.M("fleece",(0.82,0.72,0.52),1.0)
    for s in (-1,1):
      for i,(x,y,z) in enumerate([(0.17,0.09,0.9),(0.19,0.1,0.99),(0.175,0.11,1.08),(0.14,0.125,1.17),(0.085,0.13,1.24),(0.0,0.2,1.24),(0.13,0.17,0.89),(0.12,0.185,1.01),(0.09,0.205,1.11)]):
        body.add(P.ball(0.043+0.006*(i%2),(x,s*y,z),segs=8),fleece)
  # the left hand is up, fingers out: arguing, or playing murra
  a=P.Part(); x,y,z=P.arm(a,1,'raised',white,skin)
  for i in range(4):
    dy=-0.045+i*0.032
    a.add(P.pipe([(x+0.02,y+dy,z+0.04),(x+0.05,y+dy*1.5,z+0.15)],0.018),P.M("skin",skin,0.62))
  b=P.Part(); x,y,z=P.arm(b,-1,'down',white,skin)
  if n=='pastore':
    y-=0.05
    b.add(P.pipe([(x,y,0.03),(x,y,1.3),(x,y,1.52),(x+0.08,y,1.6),(x+0.16,y,1.52),(x+0.16,y,1.43)],0.026),P.M("stick",(0.4,0.22,0.07),0.7))
  return body,{1:a,-1:b},P.legs_pair(pants,black)
def sabbia():
  G=M("glass",(0.75,0.93,0.95),0.08,0.3)
  L=['smooth(45)',
     f'_s1 = cyl(0.13,0.09, segs=28, at=(0,0,0.055)) | {M("sand1",(0.96,0.85,0.58),1.0,0,(0.18,0.13,0.05))}',
     f'_s2 = cyl(0.13,0.06, segs=28, at=(0,0,0.13)) | {M("sand2",(0.98,0.72,0.62),1.0,0,(0.18,0.08,0.06))}',
     f'_s3 = cyl(0.13,0.07, segs=28, at=(0,0,0.195)) | {M("sand3",(0.99,0.95,0.86),1.0,0,(0.18,0.16,0.1))}',
     f'_neck = revolve([(0.0,0.23),(0.132,0.23),(0.135,0.3),(0.11,0.35),(0.055,0.38),(0.055,0.43),(0.0,0.43)], segs=28) | {G}',
     f'_rim = torus(0.133,0.008, segs=28) | move(0,0,0.01) | {G} | add(torus(0.06,0.01, segs=24) | move(0,0,0.43) | {G})',
     f'_cork = cyl(0.05,0.06, segs=18, at=(0,0,0.455)) | {M("cork",(0.55,0.36,0.18),0.9)}',
     f'_tag = box(0.012,0.14,0.09, at=(0.134,0,0.13)) | {M("tag",(0.99,0.97,0.9),0.6)} | add(text3d("POETTO", height=0.03, depth=0.006) | rot(90,0,90) | move(0.143,0,0.13) | {M("ink",(0.75,0.05,0.05),0.5)})',
     'body = _s1 | add(_s2) | add(_s3) | add(_neck) | add(_rim) | add(_cork) | add(_tag)']
  return '\n'.join(L)+'\n'
for n,f in [('ladro',ladro),('pastore',lambda:oldman('pastore')),('anziano',lambda:oldman('anziano'))]:
  P.build(D,n,*f())
for n,f in [('pecora',sheep),('pecoranera',lambda:sheep(True)),('sabbia',sabbia)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
