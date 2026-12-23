# Cagliari models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# pecora / pecoranera - enemies (charge); ladro - tourist stealing sand (throws it); pastore - gruff, harmless shepherd
# anziano - old man shouting murra at the bar; sabbia - the bottle of stolen sand to bring back
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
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
def ladro():
  L=[COMMON]+face(SKIN_T,grin=True)
  L.append(f'_hat = cyl(0.19,0.012, segs=30, at=(0,0,0.235)) | {STRAW} | add(cyl(0.11,0.08, segs=28, at=(0,0,0.28)) | {STRAW}) | add(cyl(0.113,0.028, segs=28, at=(0,0,0.258)) | {M("ribbon",(0.05,0.55,0.6),0.6)})')
  L.append(f'_sg = box(0.03,0.2,0.04) | bevel(all,0.012,segs=1) | move(0.1,0,0.165) | {SHADES}')
  L.append(f'_cream = box(0.02,0.04,0.03, at=(0.14,0,0.135)) | {M("cream",(0.98,0.98,0.98),0.4)}')
  L.append(f'_head = {FACE} | add(_hat) | add(_sg) | add(_cream) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',(0.98,0.98,0.96),belly=1.3)
  L.append(f'_top = [box(0.02,0.04,0.3, at=(0.13,s*0.09,1.27)) for s in [-1,1]] | {M("strap",(0.9,0.45,0.05),0.7)}')
  L.append(f'_pack = box(0.22,0.38,0.46, at=(-0.26,0,1.16)) | bevel(all,0.07,segs=2) | {M("pack",(0.95,0.45,0.05),0.7)} | add(sphere(0.13, segs=18, at=(-0.26,0,1.4)) | scale(0.9,1.2,0.6) | move(0,0,0.0) | {M("sand",(0.95,0.8,0.5),1.0)}) | add(cyl(0.04,0.2, segs=10, at=(-0.27,0.21,1.1)) | {M("glass",(0.95,0.8,0.5),0.15)})')
  L.append(f'_sh = [sphere(0.075, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("skin",SKIN_T,0.6)}')
  L.append('body = _shirt | add(_top) | add(_pack) | add(_sh) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.06,0.25,1.18),(0.2,0.3,1.02)], r=0.05) | {M("skin",SKIN_T,0.6)} | add(cyl(0.1,0.14, segs=16, at=(0.25,0.31,0.97)) | {M("bucket",(0.9,0.08,0.1),0.4)}) | add(sphere(0.095, segs=14) | scale(1,1,0.45) | move(0.25,0.31,1.05) | {M("sand",(0.95,0.8,0.5),1.0)}) | pivot((0,0.215,1.42))''')
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.05,-0.26,1.22),(0.2,-0.28,1.3)], r=0.05) | {M("skin",SKIN_T,0.6)} | add(sphere(0.06, segs=14, at=(0.23,-0.28,1.32)) | {M("sand",(0.95,0.8,0.5),1.0)}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.05,0.45,0.75),(0.4,0.26,0.14),shorts=True,sandal=True)
  return '\n'.join(L)+'\n'
def oldman(n):
  skin=(0.7,0.47,0.34); VEL=M("velvet",(0.11,0.07,0.04) if n=='pastore' else (0.09,0.1,0.12),0.95); hair=(0.62,0.6,0.58)
  WH=M("white",(0.95,0.93,0.87),0.8)
  L=[COMMON]+face(skin,grin=(n=='anziano'))
  L.append(f'_tache = sphere(0.04, segs=14) | scale(0.8,2.2,0.7) | move(0.1,0,0.105) | {M("hair",hair,0.9)}')
  L.append(f'_brows = [box(0.02,0.06,0.022) | rot(s*26,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {M("brow",(0.25,0.22,0.2),0.9)}')
  L.append(f'_beard = sphere(0.085, segs=18) | scale(0.9,1.05,0.7) | move(0.045,0,0.06) | {M("hair",hair,0.95)}')
  L.append(f'_cop = sphere(0.135, segs=24) | scale(1.15,1.02,0.4) | move(0.015,0,0.255) | {M("coppola",(0.05,0.045,0.04),0.95)} | add(box(0.09,0.16,0.016, at=(0.14,0,0.238)) | bevel(all,0.006,segs=1) | {M("coppola",(0.05,0.045,0.04),0.95)})')
  beard=' | add(_beard)' if n=='pastore' else ''
  L.append(f'_head = {FACEE} | add(_tache) | add(_brows){beard} | add(_cop) | scale(1.32,1.32,1.32) | move(0,0,1.45)')
  L+=torso('_shirt',(0.93,0.91,0.85),belly=1.15)
  L.append(f'_vest = loft([ell(0.9,0.162,0.202,-0.012), ell(1.15,0.17,0.214,-0.012), ell(1.32,0.152,0.228,-0.012), ell(1.42,0.11,0.19,-0.012)], segs=28) | cut(box(0.2,0.11,0.7, at=(0.18,0,1.28))) | {VEL}')
  fleece=''
  if n=='pastore':
    random.seed(11)
    P=[]
    for i in range(46):
      a=random.uniform(.55,2*math.pi-.55); z=random.uniform(.98,1.4)
      P.append(f'sphere(0.04, segs=8, at=({0.16*math.cos(a)-0.015:.3f},{0.22*math.sin(a):.3f},{z:.3f}))')
    L.append(f'_fleece = [{", ".join(P)}] | {M("fleece",(0.82,0.74,0.58),1.0)}'); fleece=' | add(_fleece)'
  L.append(f'_belt = loft([ell(0.86,0.165,0.2), ell(0.93,0.165,0.2)], segs=28) | {M("belt",(0.3,0.15,0.06),0.5)} | add(box(0.02,0.08,0.05, at=(0.17,0,0.895)) | {GOLD})')
  L.append(f'_sh = [sphere(0.075, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {WH}')
  L.append(f'body = _shirt | add(_vest){fleece} | add(_belt) | add(_sh) | add(_head)')
  crook=''
  if n=='pastore':
    ST=M("stick",(0.35,0.2,0.08),0.7)
    crook=f' | add(tube([(0.24,0.3,0.02),(0.24,0.3,1.5),(0.24,0.3,1.72),(0.32,0.3,1.8),(0.4,0.3,1.72),(0.4,0.3,1.64)], r=0.022) | {ST})'
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.04,0.29,1.2),(0.22,0.3,1.08)], r=0.055) | {WH} | add(sphere(0.052, segs=14, at=(0.24,0.3,1.07)) | {M("skin",skin,0.6)}){crook} | pivot((0,0.215,1.42))''')
  # the right hand is up, fingers out: arguing, or playing murra
  fingers=', '.join(f'tube([(0.2,{-0.3+i*0.028:.3f},1.52),(0.24,{-0.31+i*0.034:.3f},1.61)], r=0.012)' for i in range(4))
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.08,-0.33,1.26),(0.19,-0.27,1.46)], r=0.055) | {WH} | add(sphere(0.05, segs=14, at=(0.2,-0.265,1.5)) | {M("skin",skin,0.6)}) | add([{fingers}] | {M("skin",skin,0.6)}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.07,0.05,0.035) if n=='pastore' else (0.1,0.1,0.11),(0.05,0.035,0.025))
  return '\n'.join(L)+'\n'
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
for n,f in [('pecora',sheep),('pecoranera',lambda:sheep(True)),('ladro',ladro),('pastore',lambda:oldman('pastore')),('anziano',lambda:oldman('anziano')),('sabbia',sabbia)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
