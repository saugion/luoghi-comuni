# Genova models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# vecchietta - the grumbling old lady at her window, bucket in hand (no legs: the sill hides them)
# camallo - docker with a sack on his shoulder; focacciaio - offended focaccia baker with his peel
# braccino - the tight-fisted gentleman clutching his purse; mazzo - a bundle of banknotes to collect
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
SKIN=(0.82,0.56,0.42)
def vecchietta():
  S=M('skin',SKIN,0.6); SHAWL=M("shawl",(0.32,0.14,0.36),0.85); DRESS=M("dress",(0.12,0.13,0.18),0.85); HAIR=M("hair",(0.82,0.8,0.78),0.9)
  ZINC=M("zinc",(0.62,0.66,0.72),0.3,0.8); WATER=M("water",(0.25,0.62,0.9),0.1,0,(0.02,0.1,0.18))
  L=[COMMON]+face(SKIN)
  L.append(f'_hair = sphere(0.122, segs=28) | scale(1.0,1.02,0.9) | move(-0.03,0,0.2) | {HAIR} | add(sphere(0.07, segs=18, at=(-0.09,0,0.29)) | {HAIR})')
  L.append(f'_curl = [sphere(0.034, segs=10, at=(0.06,s*0.075,0.235)) for s in [-1,1]] | {M("curler",(0.95,0.45,0.6),0.6)}')
  L.append(f'_brows = [box(0.02,0.06,0.02) | rot(s*-28,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {M("brow",(0.2,0.17,0.15),0.9)}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_curl) | add(_brows) | scale(1.4,1.4,1.4) | move(0,0,0.56)')
  L.append(f'_top = loft([ell(0.02,0.16,0.23), ell(0.22,0.18,0.235), ell(0.38,0.16,0.23), ell(0.5,0.13,0.21), ell(0.57,0.08,0.16)], segs=28) | {DRESS}')
  L.append(f'_shawl = loft([ell(0.3,0.19,0.25), ell(0.46,0.17,0.255), ell(0.55,0.11,0.2)], segs=28) | cut(box(0.3,0.1,0.4, at=(0.2,0,0.34))) | {SHAWL}')
  L.append('body = _top | add(_shawl) | add(_head)')
  bucket=(f' | add(loft([ell(0.86,0.085,0.085), ell(1.08,0.125,0.125)], segs=24) | move(0.34,-0.16,0) | {ZINC})'
          f' | add(cyl(0.118,0.016, segs=24, at=(0.34,-0.16,1.082)) | {WATER}) | add(torus(0.125,0.01, segs=28) | move(0.34,-0.16,1.085) | {ZINC})')
  L.append(f'arm_l = tube([(0,0.22,0.48),(0.14,0.26,0.66),(0.32,0.0,0.88)], r=0.05) | {S} | add(sphere(0.055, segs=12, at=(0.32,-0.02,0.9)) | {S}) | pivot((0,0.22,0.48))')
  L.append(f'arm_r = tube([(0,-0.22,0.48),(0.1,-0.32,0.66),(0.3,-0.28,0.88)], r=0.05) | {S} | add(sphere(0.055, segs=12, at=(0.31,-0.27,0.9)) | {S}){bucket} | pivot((0,-0.22,0.48))')
  return '\n'.join(L)+'\n'
def camallo():
  skin=(0.66,0.4,0.27); S=M('skin',skin,0.55); JUTE=M("jute",(0.7,0.55,0.32),0.95); CAP=M("cap",(0.06,0.14,0.34),0.9)
  L=[COMMON]+face(skin)
  L.append(f'_beard = sphere(0.095, segs=18) | scale(0.92,1.08,0.75) | move(0.035,0,0.055) | {M("beard",(0.16,0.1,0.07),0.95)}')
  L.append(f'_brows = [box(0.02,0.07,0.024) | rot(s*16,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {M("brow",(0.12,0.09,0.07),0.9)}')
  L.append(f'_cap = sphere(0.122, segs=24) | scale(1.0,1.04,0.75) | move(-0.01,0,0.24) | {CAP} | add(torus(0.108,0.024, segs=28) | move(-0.005,0,0.224) | {CAP})')
  L.append(f'_head = {FACEE} | add(_brows) | add(_beard) | add(_cap) | scale(1.28,1.28,1.28) | move(0,0,1.45)')
  L+=torso('_shirt',(0.93,0.93,0.9),stripes=(0.75,0.1,0.08),belly=1.15)
  L.append(f'_sh = [sphere(0.1, segs=18, at=(0,s*0.22,1.39)) for s in [-1,1]] | {S}')
  L.append(f'_belt = loft([ell(0.86,0.165,0.2), ell(0.96,0.172,0.205)], segs=28) | {M("sash",(0.1,0.3,0.55),0.7)}')
  L.append('body = _shirt | add(_shirts) | add(_sh) | add(_belt) | add(_head)')
  sack=(f' | add(sphere(0.19, segs=24) | scale(1.0,0.85,1.3) | rot(20,0,0) | move(-0.03,0.33,1.66) | {JUTE}) | add(torus(0.07,0.018, segs=20) | rot(20,0,0) | move(-0.03,0.25,1.87) | {M("rope",(0.4,0.3,0.16),0.9)})'
        f' | add(text3d("CAFFE", height=0.075, depth=0.012) | rot(90,0,90) | move(0.158,0.33,1.64) | {M("ink",(0.14,0.07,0.04),0.6)})')
  L.append(f'arm_l = tube([(0,0.235,1.4),(0.1,0.42,1.42),(0.08,0.4,1.62)], r=0.072) | {S} | add(sphere(0.07, segs=14, at=(0.08,0.4,1.64)) | {S}){sack} | pivot((0,0.235,1.4))')
  crate=(f' | add(box(0.26,0.26,0.24, at=(0.36,-0.3,1.12)) | {M("wood",(0.72,0.5,0.25),0.7)}) | add([box(0.275,0.275,0.035, at=(0.36,-0.3,z)) for z in [1.02,1.22]] | {M("slat",(0.45,0.29,0.13),0.8)})')
  L.append(f'arm_r = tube([(0,-0.235,1.4),(0.03,-0.37,1.14),(0.28,-0.34,1.04)], r=0.072) | {S} | add(sphere(0.07, segs=14, at=(0.3,-0.34,1.04)) | {S}){crate} | pivot((0,-0.235,1.4))')
  L+=legs((0.16,0.2,0.28),(0.1,0.06,0.03))
  return '\n'.join(L)+'\n'
def focacciaio():
  skin=(0.9,0.58,0.45); S=M('skin',skin,0.55); WH=M("white",(0.97,0.96,0.93),0.7); BLK=M("hairb",(0.06,0.04,0.03),0.5); WOOD=M("wood",(0.76,0.52,0.26),0.6)
  CRUST=M("crust",(0.88,0.6,0.16),0.55); SPOT=M("spot",(0.66,0.36,0.06),0.5)
  L=[COMMON]+face(skin)
  L.append(f'_tache = sphere(0.042, segs=14) | scale(0.8,2.4,0.6) | move(0.102,0,0.108) | {BLK}')
  L.append(f'_brows = [box(0.02,0.065,0.024) | rot(s*26,0,0) | move(0.1,s*0.04,0.19) for s in [-1,1]] | {BLK}')
  L.append(f'_hat = cyl(0.1,0.11, segs=24, at=(-0.01,0,0.29)) | {WH} | add(sphere(0.125, segs=24) | scale(1,1,0.6) | move(-0.01,0,0.36) | {WH})')
  L.append(f'_head = {FACEE} | add(_tache) | add(_brows) | add(_hat) | scale(1.34,1.34,1.34) | move(0,0,1.45)')
  L+=torso('_shirt',(0.97,0.96,0.93),belly=1.4)
  L.append(f'_apr = loft([ell(0.45,0.19,0.2,0.02), ell(0.9,0.22,0.21,0.02), ell(1.15,0.225,0.19,0.02)], segs=28) | cut(box(0.6,0.7,1.0, at=(-0.25,0,0.8))) | {M("apron",(0.16,0.42,0.22),0.8)}')
  L.append(f'_sh = [sphere(0.088, segs=18, at=(0,s*0.215,1.4)) for s in [-1,1]] | {WH}')
  L.append('body = _shirt | add(_apr) | add(_sh) | add(_head)')
  L.append(f'arm_l = tube([(0,0.23,1.42),(0.06,0.33,1.18),(0.3,0.26,1.12)], r=0.062) | {WH} | add(sphere(0.06, segs=14, at=(0.32,0.25,1.12)) | {S})'
           f' | add(box(0.24,0.3,0.05, at=(0.4,0.22,1.16)) | bevel(all,0.02,segs=2) | {CRUST}) | add([sphere(0.022, segs=8, at=(0.34+(i%3)*0.06,0.13+(i//3)*0.07,1.187)) for i in range(9)] | {SPOT}) | pivot((0,0.23,1.42))')
  peel=(f' | add(tube([(0.12,-0.37,0.9),(0.14,-0.37,1.95)], r=0.026) | {WOOD}) | add(box(0.05,0.34,0.36, at=(0.14,-0.37,2.1)) | bevel(all,0.015,segs=1) | {WOOD})')
  L.append(f'arm_r = tube([(0,-0.23,1.42),(0.03,-0.38,1.28),(0.12,-0.37,1.42)], r=0.062) | {WH} | add(sphere(0.062, segs=14, at=(0.13,-0.37,1.43)) | {S}){peel} | pivot((0,-0.23,1.42))')
  L+=legs((0.35,0.37,0.4),(0.05,0.04,0.04))
  return '\n'.join(L)+'\n'
def braccino():
  skin=(0.86,0.66,0.54); S=M('skin',skin,0.55); SUIT=M("suit",(0.28,0.25,0.2),0.8); HAT=M("hat",(0.16,0.14,0.12),0.7); GREY=M("grey",(0.62,0.6,0.58),0.9)
  L=[COMMON]+face(skin)
  L.append(f'_tache = sphere(0.03, segs=12) | scale(0.8,2.0,0.45) | move(0.104,0,0.108) | {GREY}')
  L.append(f'_brows = [box(0.02,0.055,0.016) | rot(s*-20,0,0) | move(0.1,s*0.04,0.188) for s in [-1,1]] | {GREY}')
  L.append(f'_glass = [torus(0.025,0.0045, segs=20) | rot(0,90,0) | move(0.115,s*0.037,0.16) for s in [-1,1]] | {M("frame",(0.1,0.08,0.06),0.3,0.6)}')
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.0,1.04,0.6) | move(-0.03,0,0.17) | {GREY}')
  L.append(f'_cap = sphere(0.122, segs=24) | scale(1.14,1.05,0.5) | move(0.0,0,0.255) | {HAT} | add(box(0.09,0.15,0.02, at=(0.11,0,0.238)) | bevel(all,0.008,segs=1) | {HAT})')
  L.append(f'_head = {FACEE} | add(_tache) | add(_brows) | add(_glass) | add(_hair) | add(_cap) | scale(1.34,1.34,1.34) | move(0,0,1.43)')
  L+=torso('_shirt',(0.93,0.9,0.82),belly=0.95)
  L.append(f'_jacket = loft([ell(0.82,0.17,0.205,-0.01), ell(1.02,0.175,0.21,-0.01), ell(1.3,0.165,0.232,-0.01), ell(1.43,0.11,0.19)], segs=28) | cut(box(0.3,0.1,0.5, at=(0.26,0,1.36))) | {SUIT}')
  L.append(f'_patch = [box(0.012,0.07,0.08, at=(0.168,s*0.1,0.98)) for s in [-1,1]] | {M("patch",(0.45,0.34,0.2),0.9)}')
  L.append(f'_sh = [sphere(0.078, segs=18, at=(0,s*0.205,1.4)) for s in [-1,1]] | {SUIT}')
  L.append('body = _shirt | add(_jacket) | add(_patch) | add(_sh) | add(_head)')
  purse=(f' | add(sphere(0.1, segs=20) | scale(0.8,1.15,0.95) | move(0.3,-0.03,1.1) | {M("leather",(0.42,0.16,0.07),0.45)}) | add(torus(0.06,0.012, segs=20) | move(0.3,-0.03,1.2) | {GOLD})')
  L.append(f'arm_l = tube([(0,0.22,1.4),(0.05,0.29,1.14),(0.27,0.07,1.12)], r=0.055) | {SUIT} | add(sphere(0.055, segs=14, at=(0.29,0.06,1.12)) | {S}) | pivot((0,0.22,1.4))')
  L.append(f'arm_r = tube([(0,-0.22,1.4),(0.05,-0.29,1.12),(0.27,-0.11,1.09)], r=0.055) | {SUIT} | add(sphere(0.055, segs=14, at=(0.29,-0.1,1.09)) | {S}){purse} | pivot((0,-0.22,1.4))')
  L+=legs((0.2,0.18,0.15),(0.08,0.05,0.03))
  return '\n'.join(L)+'\n'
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
for n,f in [('vecchietta',vecchietta),('camallo',camallo),('focacciaio',focacciaio),('braccino',braccino),('mazzo',mazzo)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
