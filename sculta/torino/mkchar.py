# Torino models (Sculta). Units: metres, x forward, y left, z up.
# madama (handbag), satanista (hood and candle), umarell (flat cap, wrench), ultra (striped shirt), scarabeo, toret
import os,math
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
SKIN_T=(0.93,0.66,0.52)
def arms(sleeve,skin,left='',right=''):
  S=M("skin",skin,0.6); SL=M("sleeve",sleeve,0.8)
  return [f'arm_l = tube([(0,0.215,1.42),(0.04,0.29,1.19),(0.2,0.3,1.1)], r=0.052) | {SL} | add(sphere(0.052, segs=14, at=(0.23,0.3,1.09)) | {S}){left} | pivot((0,0.215,1.42))',
          f'arm_r = tube([(0,-0.215,1.42),(0.06,-0.34,1.36),(0.16,-0.33,1.62)], r=0.052) | {SL} | add(sphere(0.055, segs=14, at=(0.17,-0.33,1.66)) | {S}){right} | pivot((0,-0.215,1.42))']
def shoulders(c): return f'_sh = [sphere(0.075, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("sh",c,0.8)}'
def head(extra,k=1.28,f=None): return f'_head = {f or FACEE}{extra} | scale({k},{k},{k}) | move(0,0,1.45)'
def madama():
  skin=(0.93,0.68,0.56); coat=(0.36,0.08,0.3); hair=(0.82,0.8,0.86)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.122, segs=26) | scale(1.0,1.02,0.82) | move(-0.018,0,0.205) | {M("hair",hair,0.9)}')
  L.append(f'_bun = sphere(0.06, segs=16, at=(-0.11,0,0.18)) | {M("hair",hair,0.9)}')
  L.append(f'_hat = cyl(0.17,0.018, segs=32, at=(-0.005,0,0.268)) | add(cyl(0.085,0.075, segs=28, at=(-0.01,0,0.305))) | {M("hat",(0.24,0.04,0.2),0.7)}')
  L.append(f'_band = cyl(0.089,0.022, segs=28, at=(-0.01,0,0.285)) | add(sphere(0.026, segs=12, at=(0.08,0.04,0.29))) | {M("flower",(0.95,0.75,0.2),0.5)}')
  L.append(head(' | add(_hair) | add(_bun) | add(_hat) | add(_band)'))
  L.append(f'_body = loft([ell(0.5,0.21,0.25), ell(0.9,0.15,0.19), ell(1.15,0.14,0.185), ell(1.3,0.135,0.2), ell(1.42,0.1,0.17)], segs=28) | {M("coat",coat,0.8)}')
  L.append(f'_pearls = [sphere(0.022, segs=10, at=(0.115+0.03*cos(a),0.13*sin(a),1.39-0.06*cos(a))) for a in [-1.3,-0.9,-0.5,-0.1,0.3,0.7,1.1]] | {M("pearl",(0.97,0.95,0.9),0.2,0.3)}')
  L.append(f'_btn = [sphere(0.018, segs=8, at=(0.15,0,z)) for z in [0.85,0.98,1.11]] | {GOLD}')
  L.append(shoulders(coat)); L.append('body = _body | add(_pearls) | add(_btn) | add(_sh) | add(_head)')
  bag=M("bag",(0.75,0.05,0.1),0.35)
  b=(f' | add(box(0.12,0.3,0.22, at=(0.19,-0.34,1.82)) | bevel(all,0.03,segs=2) | {bag}) | add(torus(0.075,0.012, segs=24) | rot(0,90,0) | move(0.19,-0.34,1.72) | {bag}) | add(sphere(0.022, segs=10, at=(0.26,-0.34,1.86)) | {GOLD})')
  L+=arms(coat,skin,'',b)
  L+=legs((0.3,0.18,0.14),(0.12,0.05,0.05))
  return '\n'.join(L)+'\n'
def satanista():
  robe=(0.07,0.03,0.11); R=M("robe",robe,0.95); skin=(0.75,0.68,0.62)
  L=[COMMON]+face(skin,eyes=False)
  L.append(f'_eyes = [sphere(0.018, segs=10, at=(0.1,s*0.038,0.158)) for s in [-1,1]] | {M("redeye",(1,0.1,0.05),0.3,0,(1,0.12,0.04),2.0)}')
  L.append(f'_goat = cone(0.035,0.004,0.09, z0=0.0) | rot(180,0,0) | move(0.085,0,0.07) | {M("beard",(0.05,0.03,0.03),0.9)}')
  L.append(f'_hood = sphere(0.16, segs=28) | scale(1.0,0.98,1.12) | move(-0.02,0,0.17) | cut(box(0.2,0.21,0.25, at=(0.14,0,0.13))) | add(cone(0.09,0.002,0.2, z0=0.0) | rot(0,-35,0) | move(-0.08,0,0.29)) | {R}')
  L.append(head(' | add(_eyes) | add(_goat) | add(_hood)',1.22,FACE+' | add(_eyes)'))
  L.append(f'_body = loft([ell(0.14,0.24,0.3), ell(0.6,0.19,0.25), ell(1.05,0.15,0.2), ell(1.3,0.14,0.215), ell(1.44,0.1,0.17)], segs=28) | {R}')
  L.append(f'_cord = loft([ell(0.98,0.172,0.228), ell(1.02,0.168,0.222)], segs=28) | {M("cord",(0.55,0.05,0.08),0.7)}')
  L.append(f'_amul = torus(0.055,0.01, segs=28) | rot(0,90,0) | move(0.165,0,1.2) | add([box(0.008,0.1,0.012) | rot(a,0,0) | move(0.168,0,1.2) for a in [0,60,120]]) | {GOLD}')
  L.append(shoulders(robe)); L.append('body = _body | add(_cord) | add(_amul) | add(_sh) | add(_head)')
  c=(f' | add(cyl(0.032,0.2, segs=14, at=(0.2,-0.335,1.77)) | {M("wax",(0.93,0.9,0.8),0.6)}) | add(sphere(0.035, segs=12) | scale(0.8,0.8,1.7) | move(0.2,-0.335,1.92) | {M("flame",(1,0.6,0.15),0.4,0,(1,0.45,0.05),2.5)})')
  L+=arms(robe,skin,'',c)
  L+=legs((0.07,0.03,0.11),(0.04,0.02,0.02))
  return '\n'.join(L)+'\n'
def umarell():
  skin=(0.92,0.62,0.48); jk=(0.1,0.25,0.45); vest=(0.55,0.45,0.28)
  L=[COMMON]+face(skin)
  L.append(f'_stache = box(0.025,0.085,0.022, at=(0.11,0,0.103)) | bevel(all,0.01,segs=1) | {M("grey",(0.8,0.8,0.82),0.9)}')
  L.append(f'_side = [sphere(0.05, segs=14) | scale(1,0.5,0.9) | move(-0.03,s*0.085,0.19) for s in [-1,1]] | {M("grey",(0.8,0.8,0.82),0.9)}')
  L.append(f'_cap = sphere(0.125, segs=28) | scale(1.15,1.02,0.42) | move(0.0,0,0.262) | add(box(0.09,0.14,0.014, at=(0.12,0,0.252)) | bevel(all,0.006,segs=1)) | {M("cap",(0.3,0.3,0.22),0.95)}')
  L.append(f'_glass = [torus(0.024,0.005, segs=18) | rot(0,90,0) | move(0.115,s*0.038,0.16) for s in [-1,1]] | {M("frame",(0.1,0.08,0.06),0.3,0.6)}')
  L.append(head(' | add(_stache) | add(_side) | add(_cap) | add(_glass)'))
  L+=torso('_shirt',jk,belly=1.14)
  L.append(f'_vest = loft([ell(0.98,0.175,0.2,0), ell(1.15,0.182,0.21,0), ell(1.32,0.152,0.222,0)], segs=28) | cut(box(0.2,0.09,0.5, at=(0.18,0,1.22))) | {M("vest",vest,0.95)}')
  L.append(f'_badge = text3d("FIAT 1971", height=0.035, depth=0.01) | rot(90,0,90) | move(0.184,0.11,1.24) | {M("ink",(0.95,0.93,0.85),0.6)}')
  L.append(shoulders(jk)); L.append('body = _shirt | add(_vest) | add(_badge) | add(_sh) | add(_head)')
  St=M("steel",(0.72,0.75,0.8),0.28,1.0)
  w=(f' | add(box(0.03,0.04,0.3, at=(0.2,-0.335,1.76)) | {St}) | add(torus(0.05,0.022, segs=24) | rot(0,90,0) | move(0.2,-0.335,1.94) | cut(box(0.1,0.055,0.09, at=(0.2,-0.335,1.99))) | {St})')
  L+=arms(jk,skin,'',w)
  L+=legs((0.22,0.22,0.26),(0.22,0.12,0.06))
  return '\n'.join(L)+'\n'
def ultra():
  skin=SKIN_T; white=(0.96,0.96,0.96); black=(0.03,0.03,0.04)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1,0.95,0.7) | move(-0.012,0,0.222) | add([sphere(0.035, segs=10, at=(0.04*i-0.02,0,0.29)) for i in range(3)]) | {M("hair",(0.12,0.07,0.04),0.9)}')
  L.append(f'_paint = [box(0.008,0.035,0.016, at=(0.098,s*0.055,0.115+0.0*s)) for s in [-1,1]] | {M("paint",black,0.6)}')
  L.append(head(' | add(_hair) | add(_paint)'))
  L+=torso('_shirt',white,belly=1.0)
  st=['tube(['+','.join(f'({sx*(a+0.002)*math.sqrt(1-(y/b)**2):.3f},{y},{z})' for z,a,b in [(0.88,0.14,0.185),(1.0,0.145,0.19),(1.15,0.15,0.2),(1.3,0.135,0.215),(1.39,0.112,0.19)])+'], r=0.019)' for sx in [-1,1] for y in [-0.1,-0.035,0.035,0.1]]
  L.append(f'_str = ['+', '.join(st)+f'] | {M("stripe",black,0.75)}')
  L.append(f'_scarf = torus(0.088,0.03, segs=28) | scale(1,1.3,1) | move(0.0,0,1.43) | add(box(0.03,0.07,0.34, at=(0.168,0.06,1.24))) | {M("scarf",(0.95,0.75,0.1),0.9)}')
  L.append(shoulders(white)); L.append('body = _shirt | add(_str) | add(_scarf) | add(_sh) | add(_head)')
  card=f' | add(box(0.012,0.13,0.18, at=(0.21,-0.335,1.79)) | {M("card",(1,0.82,0.05),0.4)})'
  L+=arms(white,skin,'',card)
  L+=legs(black,(0.95,0.3,0.1),sock=white,shorts=True)
  return '\n'.join(L)+'\n'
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
for n,f in [('madama',madama),('satanista',satanista),('umarell',umarell),('ultra',ultra),('scarabeo',scarabeo),('toret',toret)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
