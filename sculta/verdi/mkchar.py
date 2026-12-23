# Piazza Verdi and Montagnola models (Sculta). Units: metres, x forward, y left, z up.
# studente / laureato - drunk students who lob bottles; fattone - hooded junkie in the park who throws syringes
import os
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
def arms(sleeve,skin,left,right):
  S=M("skin",skin,0.6); SL=M("sleeve",sleeve,0.8)
  return [f'arm_l = tube([(0,0.215,1.42),(0.04,0.29,1.19),(0.2,0.3,1.1)], r=0.052) | {SL} | add(sphere(0.052, segs=14, at=(0.23,0.3,1.09)) | {S}){left} | pivot((0,0.215,1.42))',
          f'arm_r = tube([(0,-0.215,1.42),(0.06,-0.34,1.36),(0.16,-0.33,1.62)], r=0.052) | {SL} | add(sphere(0.055, segs=14, at=(0.17,-0.33,1.66)) | {S}){right} | pivot((0,-0.215,1.42))']
def shoulders(c): return f'_sh = [sphere(0.075, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("sh",c,0.8)}'
def bottle(x,y,z,col):
  G=M("glass",col,0.1,0.35)
  return (f' | add(cyl(0.045,0.17, segs=14, at=({x},{y},{z})) | {G}) | add(cyl(0.018,0.09, segs=10, at=({x},{y},{z+0.125})) | {G})'
          f' | add(cyl(0.047,0.06, segs=14, at=({x},{y},{z-0.005})) | {M("label",(0.95,0.9,0.75),0.7)})')
def student(grad=False):
  skin=(0.93,0.66,0.52); shirt=(0.95,0.94,0.9) if grad else (0.55,0.08,0.14); hair=(0.28,0.14,0.06)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.118, segs=26) | scale(1.02,0.98,0.72) | move(-0.015,0,0.215) | {M("hair",hair,0.95)}')
  L.append(f'_locks = [sphere(0.045, segs=12, at=p) for p in [(0.08,0.04,0.25),(0.09,-0.03,0.245),(-0.08,0.06,0.14),(-0.08,-0.06,0.14),(-0.1,0,0.13),(0.0,0.09,0.2),(0.0,-0.09,0.2)]] | {M("hair",hair,0.95)}')
  L.append(f'_red = sphere(0.02, segs=10, at=(0.135,0,0.128)) | {M("rednose",(0.95,0.2,0.18),0.5)} | add([sphere(0.022, segs=10, at=(0.088,s*0.062,0.115)) for s in [-1,1]] | {M("cheek",(0.95,0.35,0.3),0.7)})')
  crown=''
  if grad:
    import math
    leaves=', '.join(f'sphere(0.026, segs=8, at=({0.112*math.cos(a)-0.005:.3f},{0.108*math.sin(a):.3f},{0.235+0.012*(i%2):.3f}))' for i,a in enumerate([i*math.pi/10 for i in range(20)]))
    L.append(f'_crown = [{leaves}] | {M("laurel",(0.12,0.45,0.12),0.8)} | add([sphere(0.012, segs=8, at=(0.108*cos(a),0.1*sin(a),0.262)) for a in [-0.7,0.1,0.8,2.6,3.8]] | {M("berry",(0.85,0.1,0.1),0.4)})')
    crown=' | add(_crown)'
  L.append(f'_head = {FACEE} | add(_hair) | add(_locks) | add(_red){crown} | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',shirt,belly=1.05)
  if grad:
    L.append(f'_coat = loft([ell(0.9,0.155,0.2,-0.012), ell(1.15,0.165,0.214,-0.012), ell(1.32,0.152,0.228,-0.012), ell(1.42,0.11,0.19,-0.012)], segs=28) | cut(box(0.2,0.12,0.7, at=(0.18,0,1.28))) | {M("jacket",(0.05,0.07,0.18),0.8)}')
    L.append(f'_tie = box(0.02,0.055,0.32, at=(0.148,0.02,1.2)) | rot(9,0,0) | move(0,0.0,0) | {M("tie",(0.85,0.1,0.1),0.5)}')
    L.append(f'_sash = tube([(0.16,0.19,1.4),(0.175,0.03,1.18),(0.16,-0.17,0.96)], r=0.028) | {M("sash",(0.95,0.75,0.15),0.6)}')
    extra='add(_coat) | add(_tie) | add(_sash)'; sleeve=(0.05,0.07,0.18)
  else:
    L.append(f'_uni = text3d("ALMA", height=0.075, depth=0.012) | rot(90,0,90) | move(0.155,0,1.2) | {M("ink",(0.98,0.85,0.4),0.6)}')
    L.append(f'_bag = box(0.18,0.3,0.34, at=(-0.23,0,1.13)) | bevel(all,0.07,segs=2) | {M("bag",(0.08,0.3,0.25),0.8)}')
    L.append(f'_scarf = torus(0.085,0.028, segs=28) | scale(1,1.25,1) | rot(0,-14,0) | move(0.02,0,1.43) | {M("scarf",(0.95,0.75,0.15),0.9)}')
    extra='add(_uni) | add(_bag) | add(_scarf)'; sleeve=shirt
  L.append(shoulders(sleeve))
  L.append(f'body = _shirt | {extra} | add(_sh) | add(_head)')
  L+=arms(sleeve,skin,bottle(0.27,0.3,1.1,(0.1,0.38,0.12)),bottle(0.19,-0.335,1.72,(0.35,0.18,0.03)))
  L+=legs((0.08,0.14,0.3) if not grad else (0.05,0.07,0.18),(0.85,0.85,0.82) if not grad else (0.1,0.05,0.03))
  return '\n'.join(L)+'\n'
def fattone():
  skin=(0.72,0.66,0.55); hood=(0.2,0.24,0.17); HOOD=M("hood",hood,0.95)
  L=[COMMON]+face(skin)
  L.append(f'_bags = [sphere(0.022, segs=10) | scale(0.6,1.1,0.6) | move(0.097,s*0.038,0.142) for s in [-1,1]] | {M("bags",(0.35,0.16,0.28),0.8)}')
  L.append(f'_stub = sphere(0.085, segs=18) | scale(0.9,1.0,0.55) | move(0.035,0,0.062) | {M("stubble",(0.3,0.27,0.22),1.0)}')
  L.append(f'_hd = sphere(0.152, segs=28) | scale(1.0,0.98,1.1) | move(-0.025,0,0.17) | cut(box(0.2,0.2,0.23, at=(0.13,0,0.135))) | {HOOD}')
  L.append(f'_head = {FACEE} | add(_bags) | add(_stub) | add(_hd) | scale(1.25,1.25,1.25) | rot(0,12,0) | move(0.04,0,1.43)')
  L+=torso('_shirt',hood,belly=0.85)
  L.append(f'_pouch = box(0.03,0.22,0.12, at=(0.14,0,1.02)) | bevel(all,0.012,segs=1) | {M("pouch",(0.13,0.16,0.11),0.95)}')
  L.append(f'_strings = [tube([(0.11,s*0.045,1.43),(0.16,s*0.05,1.2)], r=0.008) for s in [-1,1]] | {M("string",(0.85,0.85,0.8),0.8)}')
  L.append(shoulders(hood))
  L.append('body = _shirt | add(_pouch) | add(_strings) | add(_sh) | add(_head)')
  W=M("plastic",(0.9,0.95,0.98),0.15,0.1); LQ=M("liquid",(0.55,0.95,0.2),0.2,0,(0.15,0.4,0.02)); N=M("needle",(0.8,0.82,0.85),0.2,1.0)
  syr=(f' | add(cyl(0.028,0.14, segs=14, at=(0.2,-0.335,1.74)) | {W}) | add(cyl(0.022,0.08, segs=12, at=(0.2,-0.335,1.725)) | {LQ})'
       f' | add(cyl(0.006,0.09, segs=8, at=(0.2,-0.335,1.85)) | {N}) | add(cyl(0.034,0.012, segs=12, at=(0.2,-0.335,1.665)) | {M("orange",(1,0.45,0.05),0.5)})')
  L+=arms(hood,skin,'',syr)
  L+=legs((0.22,0.23,0.27),(0.6,0.6,0.58))
  return '\n'.join(L)+'\n'
for n,f in [('studente',student),('laureato',lambda:student(True)),('fattone',fattone)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
