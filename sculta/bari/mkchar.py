# Bari models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# signora - orecchiette lady with her rolling pin; pescatore - fisherman swinging an octopus
# parente - wedding relative with the eighteenth course; postofisso - the framed permanent-job contract to collect
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
SKIN=(0.82,0.56,0.42)
def signora():
  S=M('skin',SKIN,0.6); DRESS=M("dress",(0.07,0.09,0.2),0.85); WH=M("apron",(0.95,0.93,0.88),0.8); HAIR=M("hair",(0.7,0.68,0.66),0.9); WOOD=M("wood",(0.72,0.48,0.24),0.6)
  L=[COMMON]+face(SKIN)
  L.append(f'_hair = sphere(0.122, segs=28) | scale(1.0,1.02,0.9) | move(-0.03,0,0.2) | {HAIR} | add(sphere(0.075, segs=18, at=(-0.13,0,0.23)) | {HAIR})')
  L.append(f'_brows = [box(0.02,0.06,0.02) | rot(s*-24,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {M("brow",(0.2,0.17,0.15),0.9)}')
  L.append(f'_glass = [torus(0.026,0.005, segs=20) | rot(0,90,0) | move(0.114,s*0.037,0.16) for s in [-1,1]] | {M("frame",(0.25,0.12,0.06),0.3,0.6)}')
  L.append(f'_ear = [sphere(0.016, segs=10, at=(0,s*0.102,0.11)) for s in [-1,1]] | {GOLD}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_brows) | add(_glass) | add(_ear) | scale(1.34,1.34,1.34) | move(0,0,1.33)')
  L.append(f'_top = loft([ell(0.78,0.17,0.23), ell(0.98,0.19,0.23), ell(1.12,0.17,0.23), ell(1.24,0.14,0.23), ell(1.32,0.09,0.17)], segs=28) | {DRESS}')
  L.append(f'_skirt = loft([ell(0.26,0.25,0.31), ell(0.5,0.21,0.27), ell(0.8,0.175,0.235)], segs=28) | {DRESS}')
  random.seed(5)
  dots=[]
  for i in range(60):
    a=random.uniform(.6,2*math.pi-.6); z=random.uniform(.3,.78); t=(z-.26)/.54; rx=.25-.075*t; ry=.31-.075*t
    dots.append(f'sphere(0.014, segs=6, at=({rx*math.cos(a):.3f},{ry*math.sin(a):.3f},{z:.3f}))')
  L.append(f'_dots = [{", ".join(dots)}] | {M("flower",(0.95,0.75,0.8),0.8)}')
  L.append(f'_apr = loft([ell(0.34,0.245,0.2,0.012), ell(0.6,0.205,0.18,0.012), ell(0.95,0.19,0.15,0.012)], segs=28) | cut(box(0.6,0.7,0.9, at=(-0.24,0,0.65))) | {WH}')
  L.append(f'_bib = box(0.02,0.2,0.2, at=(0.185,0,1.05)) | {WH}')
  L.append(f'_sh = [sphere(0.08, segs=18, at=(0,s*0.215,1.25)) for s in [-1,1]] | {DRESS}')
  L.append('body = _top | add(_skirt) | add(_dots) | add(_apr) | add(_bib) | add(_sh) | add(_head)')
  L.append(f'arm_l = tube([(0,0.235,1.27),(0.03,0.31,1.06),(0.2,0.27,0.98)], r=0.055) | {S} | add(sphere(0.058, segs=14, at=(0.22,0.27,0.98)) | {S}) | pivot((0,0.235,1.27))')
  # the rolling pin, raised over her head
  L.append(f'arm_r = tube([(0,-0.235,1.27),(0.05,-0.38,1.34),(0.13,-0.36,1.6)], r=0.055) | {S} | add(sphere(0.06, segs=14, at=(0.14,-0.36,1.62)) | {S}) | add(tube([(0.14,-0.36,1.5),(0.14,-0.36,2.14)], r=0.022) | {WOOD}) | add(tube([(0.14,-0.36,1.7),(0.14,-0.36,2.02)], r=0.055) | {WOOD}) | pivot((0,-0.235,1.27))')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'{n} = cone(0.045,0.06,0.42, z0=0.07) | move(0,{s}*0.1,0) | {M("tights",(0.45,0.3,0.24),0.8)} | add(box(0.24,0.12,0.09) | bevel(all,0.04,segs=2) | move(0.05,{s}*0.1,0.045) | {M("slipper",(0.5,0.08,0.1),0.9)}) | pivot((0,{s}*0.1,0.5))')
  return '\n'.join(L)+'\n'
def pescatore():
  skin=(0.66,0.4,0.27); S=M('skin',skin,0.55); OCT=M("octopus",(0.6,0.2,0.36),0.3); SUCK=M("sucker",(0.95,0.7,0.72),0.5); BOOT=M("boot",(0.95,0.75,0.05),0.35)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_beard = sphere(0.088, segs=18) | scale(0.92,1.06,0.66) | move(0.04,0,0.055) | {M("stubble",(0.25,0.2,0.18),0.95)}')
  L.append(f'_tache = sphere(0.035, segs=14) | scale(0.8,2.0,0.6) | move(0.1,0,0.107) | {M("stubble",(0.25,0.2,0.18),0.95)}')
  L.append(f'_brows = [box(0.02,0.065,0.022) | rot(s*18,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {M("brow",(0.12,0.09,0.07),0.9)}')
  RED=M("cap",(0.75,0.08,0.06),0.9)
  L.append(f'_cap = sphere(0.125, segs=24) | scale(1.02,1.04,0.8) | move(-0.01,0,0.235) | {RED} | add(torus(0.108,0.022, segs=28) | move(-0.005,0,0.222) | {RED}) | add(sphere(0.03, segs=10, at=(-0.02,0,0.34)) | {RED})')
  L.append(f'_head = {FACEE} | add(_tache) | add(_brows) | add(_beard) | add(_cap) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',(0.93,0.93,0.9),stripes=(0.08,0.2,0.55),belly=1.12)
  L.append(f'_bibs = loft([ell(0.82,0.155,0.2), ell(1.0,0.175,0.202), ell(1.1,0.182,0.206)], segs=28) | {M("waders",(0.08,0.32,0.28),0.45)} | add([box(0.02,0.035,0.34, at=(0.145,s*0.1,1.25)) for s in [-1,1]] | {M("waders",(0.08,0.32,0.28),0.45)})')
  L.append(f'_sh = [sphere(0.085, segs=18, at=(0,s*0.21,1.4)) for s in [-1,1]] | {S}')
  L.append('body = _shirt | add(_shirts) | add(_bibs) | add(_sh) | add(_head)')
  L.append(f'arm_l = tube([(0,0.225,1.42),(0.04,0.3,1.18),(0.18,0.28,1.04)], r=0.06) | {S} | add(sphere(0.062, segs=14, at=(0.2,0.28,1.03)) | {S}) | pivot((0,0.225,1.42))')
  tent=[];suck=[]
  for i in range(8):
    a=2*math.pi*i/8; cx,cy=0.34,-0.38; z=1.72
    p=[(cx,cy,z),(cx+0.11*math.cos(a),cy+0.11*math.sin(a),z-0.1),(cx+0.14*math.cos(a+0.4),cy+0.14*math.sin(a+0.4),z-0.27),(cx+0.2*math.cos(a+0.8),cy+0.2*math.sin(a+0.8),z-0.36),(cx+0.2*math.cos(a+1.2),cy+0.2*math.sin(a+1.2),z-0.3)]
    tent.append('tube([%s], r=0.024)'%','.join('(%.3f,%.3f,%.3f)'%q for q in p))
    for q in p[1:4]: suck.append('sphere(0.014, segs=6, at=(%.3f,%.3f,%.3f))'%(q[0]+0.02*math.cos(a),q[1]+0.02*math.sin(a),q[2]))
  octo=(f' | add(sphere(0.12, segs=22) | scale(1,1,1.2) | move(0.34,-0.38,1.86) | {OCT}) | add([{", ".join(tent)}] | {OCT}) | add([{", ".join(suck)}] | {SUCK})'
        f' | add([sphere(0.03, segs=10, at=(0.445,-0.38+s*0.045,1.86)) for s in [-1,1]] | {M("eyew",(0.98,0.98,0.92),0.3)}) | add([sphere(0.015, segs=8, at=(0.473,-0.38+s*0.045,1.86)) for s in [-1,1]] | {M("pupil",(0.03,0.02,0.02),0.2)})')
  L.append(f'arm_r = tube([(0,-0.225,1.42),(0.1,-0.36,1.36),(0.3,-0.38,1.66)], r=0.06) | {S} | add(sphere(0.064, segs=14, at=(0.31,-0.38,1.68)) | {S}){octo} | pivot((0,-0.225,1.42))')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'{n} = cone(0.065,0.085,0.5, z0=0.42) | move(0,{s}*0.1,0) | {M("waders",(0.08,0.32,0.28),0.45)} | add(cyl(0.075,0.4, segs=18, at=(0,{s}*0.1,0.25)) | {BOOT}) | add(box(0.29,0.13,0.1) | bevel(all,0.045,segs=2) | move(0.06,{s}*0.1,0.05) | {BOOT}) | pivot((0,{s}*0.1,0.92))')
  return '\n'.join(L)+'\n'
def parente():
  skin=(0.9,0.55,0.42); S=M('skin',skin,0.55); SUIT=M("suit",(0.32,0.34,0.4),0.6); WH=M("white",(0.97,0.96,0.93),0.7); BLK=M("hairb",(0.04,0.03,0.03),0.5)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_tache = sphere(0.04, segs=14) | scale(0.8,2.3,0.6) | move(0.102,0,0.108) | {BLK}')
  L.append(f'_hair = sphere(0.118, segs=28) | scale(1.0,1.0,0.75) | move(-0.035,0,0.22) | {BLK}')
  L.append(f'_brows = [box(0.02,0.06,0.018) | rot(s*-12,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {BLK}')
  L.append(f'_cheek = [sphere(0.028, segs=10, at=(0.075,s*0.07,0.11)) for s in [-1,1]] | {M("cheek",(0.95,0.35,0.3),0.6)}')
  L.append(f'_head = {FACEE} | add(_tache) | add(_hair) | add(_brows) | add(_cheek) | scale(1.34,1.34,1.34) | move(0,0,1.45)')
  L+=torso('_shirt',(0.97,0.96,0.93),belly=1.55)
  L.append(f'_jacket = loft([ell(0.9,0.2,0.21,-0.02), ell(1.02,0.24,0.215,-0.02), ell(1.16,0.245,0.225,-0.02), ell(1.3,0.16,0.245,-0.015), ell(1.43,0.11,0.2)], segs=28) | cut(box(0.3,0.16,0.8, at=(0.26,0,1.2))) | {SUIT}')
  L.append(f'_tie = box(0.02,0.055,0.3, at=(0.235,0.02,1.18)) | {M("tie",(0.8,0.06,0.1),0.4)}')
  L.append(f'_nap = box(0.02,0.14,0.14, at=(0.16,0,1.38)) | bevel(all,0.006,segs=1) | {WH}')
  L.append(f'_belt = loft([ell(0.86,0.19,0.205), ell(0.93,0.205,0.208)], segs=28) | {M("belt",(0.12,0.07,0.04),0.5)}')
  L.append(f'_flower = sphere(0.035, segs=10, at=(0.17,0.14,1.28)) | {M("carnation",(0.95,0.2,0.35),0.8)}')
  L.append(f'_sh = [sphere(0.085, segs=18, at=(0,s*0.215,1.4)) for s in [-1,1]] | {SUIT}')
  L.append('body = _shirt | add(_jacket) | add(_tie) | add(_nap) | add(_belt) | add(_flower) | add(_sh) | add(_head)')
  L.append(f'arm_l = tube([(0,0.23,1.42),(0.06,0.32,1.18),(0.34,0.2,1.14)], r=0.062) | {SUIT} | add(sphere(0.06, segs=14, at=(0.36,0.19,1.14)) | {S}) | pivot((0,0.23,1.42))')
  # the tray with the eighteenth course, held out to you
  CRUST=M("crust",(0.85,0.4,0.08),0.6); SUGO=M("sugo",(0.8,0.1,0.03),0.4); CHEESE=M("cheese",(1.0,0.82,0.35),0.5)
  random.seed(2)
  bits=', '.join('sphere(%.3f, segs=8, at=(%.3f,%.3f,%.3f))'%(random.uniform(.03,.05),0.46+random.uniform(-.09,.09),random.uniform(-.14,.14),1.28+random.uniform(0,.03)) for i in range(16))
  red=', '.join('sphere(%.3f, segs=8, at=(%.3f,%.3f,%.3f))'%(random.uniform(.025,.04),0.46+random.uniform(-.09,.09),random.uniform(-.14,.14),1.3+random.uniform(0,.03)) for i in range(9))
  tray=(f' | add(box(0.3,0.44,0.025, at=(0.46,0,1.17)) | bevel(all,0.008,segs=1) | {M("silver",(0.85,0.86,0.9),0.2,1.0)})'
        f' | add(box(0.23,0.36,0.08, at=(0.46,0,1.23)) | bevel(all,0.025,segs=2) | {CRUST}) | add([{bits}] | {CHEESE}) | add([{red}] | {SUGO})')
  L.append(f'arm_r = tube([(0,-0.23,1.42),(0.06,-0.32,1.18),(0.34,-0.2,1.14)], r=0.062) | {SUIT} | add(sphere(0.06, segs=14, at=(0.36,-0.19,1.14)) | {S}){tray} | pivot((0,-0.23,1.42))')
  L+=legs((0.13,0.14,0.18),(0.03,0.02,0.02))
  return '\n'.join(L)+'\n'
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
for n,f in [('signora',signora),('pescatore',pescatore),('parente',parente),('postofisso',postofisso)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
