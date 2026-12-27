# Campobasso models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# zampognaro - the bagpiper in his sheepskin; nonna - with the pot and the ladle; smarrito - the tourist lost behind his map
# impiegato - with the rubber stamp; mucca - a grey Podolian cow of the transumanza; prova - a proof that Molise exists
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
def zampognaro():
  skin=(0.8,0.52,0.36); S=M('skin',skin,0.55); FUR=M("fur",(0.93,0.89,0.78),0.98); CAPE=M("cape",(0.32,0.17,0.08),0.9); HAT=M("hat",(0.14,0.09,0.05),0.8)
  WOOD=M("wood",(0.55,0.33,0.14),0.55); BAG=M("bag",(0.86,0.8,0.66),0.95); HAIR=M("hair",(0.18,0.12,0.08),0.95); RED=M("red",(0.75,0.08,0.06),0.7)
  L=[COMMON]+face(skin)
  L.append(f'_beard = sphere(0.095, segs=18) | scale(0.92,1.1,0.8) | move(0.035,0,0.052) | {HAIR}')
  L.append(f'_hat = cyl(0.165,0.014, segs=32, at=(-0.01,0,0.25)) | {HAT} | add(cone(0.11,0.045,0.14, z0=0.25) | {HAT}) | add(cyl(0.104,0.03, segs=28, at=(0,0,0.275)) | {RED}) | add(tube([(-0.02,0.09,0.28),(-0.08,0.14,0.42),(-0.16,0.15,0.47)], r=0.014) | {M("feather",(0.1,0.45,0.2),0.8)})')
  L.append(f'_head = {FACEE} | add(_beard) | add(_hat) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',(0.95,0.93,0.86),belly=1.05)
  L.append(f'_vest = loft([ell(0.86,0.172,0.212), ell(1.1,0.185,0.222), ell(1.34,0.16,0.235), ell(1.43,0.11,0.19)], segs=28) | cut(box(0.3,0.09,0.7, at=(0.26,0,1.3))) | {FUR}')
  L.append(f'_tuft = [sphere(0.03, segs=8, at=(0.165*cos(a*0.45),0.215*sin(a*0.45),0.88+(a%3)*0.012)) for a in range(14)] | {FUR}')
  L.append(f'_cape = loft([ell(0.45,0.1,0.25,-0.17), ell(1.0,0.085,0.24,-0.15), ell(1.42,0.07,0.21,-0.09)], segs=28) | {CAPE}')
  L.append(f'_sh = [sphere(0.085, segs=16, at=(0,s*0.21,1.39)) for s in [-1,1]] | {CAPE}')
  L.append('body = _shirt | add(_vest) | add(_tuft) | add(_cape) | add(_sh) | add(_head)')
  bag=(f' | add(sphere(0.17, segs=24) | scale(0.95,1.15,1.05) | move(0.24,0.1,1.08) | {BAG})'
       f' | add(tube([(0.28,0.12,1.2),(0.22,0.24,1.5),(0.14,0.28,1.78)], r=0.024) | {WOOD}) | add(cyl(0.048,0.05, segs=16, at=(0.135,0.283,1.8)) | {WOOD})'
       f' | add(tube([(0.3,0.04,1.2),(0.28,0.1,1.45),(0.22,0.14,1.66)], r=0.02) | {WOOD}) | add(cyl(0.04,0.045, segs=16, at=(0.215,0.143,1.68)) | {WOOD})'
       f' | add(tube([(0.34,0.06,1.02),(0.4,0.0,0.74),(0.42,-0.04,0.56)], r=0.022) | {WOOD}) | add(cyl(0.045,0.06, segs=16, at=(0.422,-0.043,0.54)) | {WOOD})'
       f' | add(tube([(0.26,-0.02,1.18),(0.16,-0.02,1.35),(0.15,-0.01,1.54)], r=0.014) | {WOOD}) | add(torus(0.075,0.012, segs=20) | move(0.24,0.1,1.24) | {RED})')
  L.append(f'arm_l = tube([(0,0.23,1.4),(0.12,0.35,1.15),(0.36,0.2,1.06)], r=0.06) | {CAPE} | add(sphere(0.056, segs=14, at=(0.38,0.18,1.05)) | {S}){bag} | pivot((0,0.23,1.4))')
  L.append(f'arm_r = tube([(0,-0.23,1.4),(0.1,-0.3,1.1),(0.36,-0.08,0.82)], r=0.06) | {CAPE} | add(sphere(0.056, segs=14, at=(0.39,-0.05,0.8)) | {S}) | pivot((0,-0.23,1.4))')
  L+=legs((0.22,0.16,0.1),(0.2,0.11,0.05),sock=(0.92,0.9,0.84))
  return '\n'.join(L)+'\n'
def nonna():
  skin=(0.86,0.62,0.48); S=M('skin',skin,0.55); DRESS=M("dress",(0.07,0.07,0.09),0.85); APRON=M("apron",(0.92,0.9,0.86),0.85); HAIR=M("hair",(0.82,0.8,0.78),0.9)
  COPPER=M("copper",(0.86,0.42,0.22),0.3,0.85); PASTA=M("pasta",(0.96,0.82,0.46),0.6); WOOD=M("wood",(0.76,0.52,0.26),0.6); SAUCE=M("sauce",(0.72,0.1,0.04),0.4)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.122, segs=28) | scale(1.0,1.02,0.9) | move(-0.03,0,0.2) | {HAIR} | add(sphere(0.066, segs=16, at=(-0.125,0,0.25)) | {HAIR})')
  L.append(f'_glass = [torus(0.026,0.005, segs=20) | rot(0,90,0) | move(0.115,s*0.037,0.16) for s in [-1,1]] | {M("frame",(0.1,0.08,0.06),0.3,0.6)}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_glass) | scale(1.36,1.36,1.36) | move(0,0,1.33)')
  L.append(f'_top = loft([ell(0.4,0.22,0.27), ell(0.75,0.2,0.24), ell(0.95,0.18,0.23), ell(1.18,0.17,0.225), ell(1.33,0.1,0.18)], segs=28) | {DRESS}')
  L.append(f'_apr = loft([ell(0.46,0.228,0.19,0.012), ell(0.8,0.215,0.18,0.012), ell(1.0,0.195,0.15,0.012)], segs=28) | cut(box(0.6,0.7,1.0, at=(-0.27,0,0.75))) | {APRON}')
  L.append(f'_neckl = torus(0.1,0.02, segs=24) | move(0.0,0,1.33) | {M("shawl",(0.42,0.12,0.2),0.85)}')
  L.append('body = _top | add(_apr) | add(_neckl) | add(_head)')
  pot=(f' | add(loft([ell(0.9,0.12,0.12), ell(0.93,0.14,0.14), ell(1.07,0.145,0.145)], segs=24) | move(0.33,0.1,0) | {COPPER}) | add(cyl(0.132,0.02, segs=24, at=(0.33,0.1,1.07)) | {SAUCE})'
       f' | add([sphere(0.03, segs=8, at=(0.33+0.08*cos(i*2.4)*((i%3)/2+0.3),0.1+0.08*sin(i*2.4)*((i%3)/2+0.3),1.09)) for i in range(9)] | {PASTA})')
  L.append(f'arm_l = tube([(0,0.22,1.28),(0.08,0.33,1.05),(0.3,0.25,0.98)], r=0.055) | {DRESS} | add(sphere(0.055, segs=12, at=(0.32,0.24,0.98)) | {S}){pot} | pivot((0,0.22,1.28))')
  ladle=(f' | add(tube([(0.2,-0.3,1.16),(0.4,-0.33,1.46)], r=0.02) | {WOOD}) | add(sphere(0.065, segs=14, at=(0.42,-0.335,1.5)) | {WOOD}) | add(sphere(0.045, segs=12, at=(0.445,-0.335,1.52)) | {PASTA})')
  L.append(f'arm_r = tube([(0,-0.22,1.28),(0.02,-0.36,1.1),(0.2,-0.31,1.18)], r=0.055) | {DRESS} | add(sphere(0.058, segs=12, at=(0.21,-0.305,1.18)) | {S}){ladle} | pivot((0,-0.22,1.28))')
  L+=legs((0.16,0.14,0.13),(0.35,0.12,0.18))
  return '\n'.join(L)+'\n'
def smarrito():
  skin=(0.95,0.6,0.48); S=M('skin',skin,0.55); SH=(0.1,0.55,0.72); SHIRT=M("shirt",SH,0.75); HAT=M("hat",(0.93,0.8,0.48),0.85)
  PAPER=M("paper",(0.95,0.93,0.82),0.8); ROAD=M("road",(0.85,0.35,0.1),0.8); SEA=M("sea",(0.3,0.6,0.85),0.8); QM=M("q",(0.8,0.05,0.05),0.6); PACK=M("pack",(0.85,0.2,0.1),0.7)
  L=[COMMON]+face(skin)
  L.append(f'_hat = cyl(0.2,0.012, segs=36, at=(0,0,0.245)) | {HAT} | add(sphere(0.108, segs=24) | scale(1,1,0.7) | move(0,0,0.25) | {HAT})')
  L.append(f'_brows = [box(0.02,0.06,0.018) | rot(s*-28,0,0) | move(0.1,s*0.04,0.196) for s in [-1,1]] | {M("brow",(0.5,0.3,0.1),0.9)}')
  L.append(f'_head = {FACEE} | add(_brows) | add(_hat) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',SH,belly=1.2)
  L.append(f'_flw = [sphere(0.024, segs=8, at=(0.135+0.02*(i%2),-0.13+0.052*i,1.0+0.11*(i%3))) for i in range(6)] | {M("flower",(0.97,0.8,0.2),0.7)}')
  L.append(f'_bag = box(0.18,0.3,0.36, at=(-0.2,0,1.2)) | bevel(all,0.05,segs=2) | {PACK}')
  L.append(f'_sh = [sphere(0.075, segs=16, at=(0,s*0.2,1.4)) for s in [-1,1]] | {SHIRT}')
  L.append('body = _shirt | add(_flw) | add(_bag) | add(_sh) | add(_head)')
  mp=(f' | add(box(0.015,0.56,0.38, at=(0.37,0.0,1.2)) | {PAPER}) | add(box(0.006,0.1,0.34, at=(0.381,-0.2,1.2)) | {SEA})'
      f' | add(tube([(0.384,-0.12,1.08),(0.384,0.0,1.18),(0.384,0.06,1.1),(0.384,0.2,1.3)], r=0.007) | {ROAD}) | add(tube([(0.386,0.075,1.3),(0.386,0.105,1.33),(0.386,0.14,1.3),(0.386,0.11,1.25),(0.386,0.108,1.21)], r=0.011) | {QM}) | add(sphere(0.015, segs=8, at=(0.386,0.108,1.165)) | {QM})'
      f' | add(box(0.02,0.006,0.38, at=(0.371,0.093,1.2)) | {M("fold",(0.7,0.66,0.55),0.8)}) | add(box(0.02,0.006,0.38, at=(0.371,-0.093,1.2)) | {M("fold",(0.7,0.66,0.55),0.8)})')
  L.append(f'arm_l = tube([(0,0.23,1.4),(0.08,0.36,1.18),(0.36,0.29,1.18)], r=0.055) | {S} | add(sphere(0.052, segs=12, at=(0.37,0.28,1.18)) | {S}){mp} | pivot((0,0.23,1.4))')
  L.append(f'arm_r = tube([(0,-0.23,1.4),(0.08,-0.36,1.18),(0.36,-0.29,1.18)], r=0.055) | {S} | add(sphere(0.052, segs=12, at=(0.37,-0.28,1.18)) | {S}) | pivot((0,-0.23,1.4))')
  L+=legs((0.62,0.5,0.3),(0.4,0.26,0.14),sock=(0.97,0.97,0.95),shorts=True,sandal=True)
  return '\n'.join(L)+'\n'
def impiegato():
  skin=(0.84,0.66,0.55); S=M('skin',skin,0.55); CARD=M("cardigan",(0.36,0.4,0.3),0.9); TIE=M("tie",(0.45,0.08,0.1),0.6); HAIR=M("hair",(0.2,0.14,0.1),0.9)
  WOOD=M("wood",(0.5,0.28,0.12),0.45); INK=M("ink",(0.78,0.05,0.05),0.5); PAPER=M("paper",(0.97,0.96,0.92),0.8)
  L=[COMMON]+face(skin)
  L.append(f'_hair = [sphere(0.075, segs=16, at=(-0.045,s*0.06,0.17)) for s in [-1,1]] | {HAIR} | add(tube([(0.07,-0.07,0.255),(0.04,0.0,0.285),(-0.03,0.08,0.27)], r=0.008) | {HAIR})')
  L.append(f'_glass = [torus(0.028,0.0055, segs=20) | rot(0,90,0) | move(0.115,s*0.038,0.16) for s in [-1,1]] | {M("frame",(0.06,0.05,0.05),0.3,0.5)}')
  L.append(f'_brows = [box(0.02,0.06,0.016) | rot(s*22,0,0) | move(0.1,s*0.04,0.196) for s in [-1,1]] | {HAIR}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_glass) | add(_brows) | scale(1.32,1.32,1.32) | move(0,0,1.45)')
  L+=torso('_shirt',(0.93,0.94,0.97),belly=1.1)
  L.append(f'_jacket = loft([ell(0.83,0.17,0.205,-0.01), ell(1.05,0.178,0.212,-0.01), ell(1.3,0.165,0.232,-0.01), ell(1.43,0.11,0.19)], segs=28) | cut(box(0.3,0.11,0.5, at=(0.26,0,1.34))) | {CARD}')
  L.append(f'_tie = box(0.015,0.05,0.34, at=(0.148,0,1.24)) | {TIE}')
  L.append(f'_sh = [sphere(0.078, segs=16, at=(0,s*0.205,1.4)) for s in [-1,1]] | {CARD}')
  L.append('body = _shirt | add(_jacket) | add(_tie) | add(_sh) | add(_head)')
  paper=(f' | add(box(0.02,0.24,0.32, at=(0.33,0.13,1.18)) | {PAPER}) | add(text3d("NO", height=0.11, depth=0.01) | rot(90,0,90) | move(0.344,0.13,1.14) | {INK})')
  L.append(f'arm_l = tube([(0,0.22,1.4),(0.06,0.32,1.14),(0.3,0.22,1.1)], r=0.055) | {CARD} | add(sphere(0.054, segs=12, at=(0.32,0.21,1.1)) | {S}){paper} | pivot((0,0.22,1.4))')
  stamp=(f' | add(cyl(0.035,0.12, segs=16, at=(0.31,-0.3,1.6)) | {WOOD}) | add(sphere(0.055, segs=14, at=(0.31,-0.3,1.68)) | {WOOD}) | add(box(0.11,0.15,0.07, at=(0.31,-0.3,1.5)) | {WOOD}) | add(box(0.115,0.155,0.022, at=(0.31,-0.3,1.455)) | {INK})')
  L.append(f'arm_r = tube([(0,-0.22,1.4),(0.04,-0.37,1.34),(0.29,-0.31,1.58)], r=0.055) | {CARD} | add(sphere(0.056, segs=12, at=(0.305,-0.3,1.6)) | {S}){stamp} | pivot((0,-0.22,1.4))')
  L+=legs((0.3,0.3,0.34),(0.08,0.05,0.03))
  return '\n'.join(L)+'\n'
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
for f in (zampognaro,nonna,smarrito,impiegato,mucca,prova):
  open(f'{D}/{f.__name__}.sculta','w').write(f())
print('ok')
