# Palermo characters for Portici 2026 (Sculta): mafioso (boss with lupara), picciotto (collects the pizzo)
import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.7,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
smooth(45)
'''
def face(skin,hair):
  S=M('skin',skin,0.6)
  return f'''_neck = cyl(0.06, 0.1, z0=-0.02) | {S}
_skull = sphere(0.11, segs=32) | scale(1.0,0.9,1.1) | move(0.0,0,0.15) | {S}
_jowl = sphere(0.1, segs=24) | scale(0.95,1.05,0.7) | move(0.02,0,0.075) | {S}
_nose = sphere(0.03, segs=16) | scale(1.4,0.9,1.1) | move(0.108,0,0.13) | {S}
_ears = [sphere(0.027, segs=12) | scale(0.5,1,1.25) | move(-0.005,s*0.098,0.15) for s in [-1,1]] | {S}
_mouth = box(0.012,0.05,0.008, at=(0.103,0,0.088)) | {M('mouth',(0.5,0.18,0.18),0.6)}
'''
FACE='_neck | add(_skull) | add(_jowl) | add(_nose) | add(_ears) | add(_mouth)'
GOLD=M("gold",(1,0.8,0.3),0.22,1.0)
SHADES=M("shades",(0.02,0.02,0.03),0.05,0.8)

# ---------------- u mafiusu: the boss. Grey tweed coppola, black shades, big moustache, cigar, pinstripe suit, black shirt + white tie, belly, lupara
def mafioso():
  skin=(0.8,0.6,0.46);hair=(0.1,0.08,0.07);suit=(0.11,0.11,0.13);shirt=(0.06,0.06,0.07);tie=(0.95,0.95,0.93);tweed=(0.36,0.33,0.3)
  L=[COMMON,face(skin,hair)]
  L.append(f'_tache = loft([ell(0.0,0.02,0.07), ell(0.03,0.025,0.075)], segs=20) | rot(0,90,0) | move(0.1,0,0.112) | {M("hair",hair,0.9)}')
  L.append(f'_tachend = [sphere(0.022, segs=12) | scale(1,1,1.6) | move(0.098,s*0.07,0.095) for s in [-1,1]] | {M("hair",hair,0.9)}')
  L.append(f'_burns = [box(0.05,0.012,0.07, at=(0.03,s*0.1,0.13)) for s in [-1,1]] | {M("hair",hair,0.9)}')
  L.append(f'_shades = box(0.03,0.215,0.045) | bevel(all,0.015,segs=2) | move(0.1,0,0.165) | {SHADES}')
  L.append(f'_cigar = cyl(0.012,0.1, axis=x, segs=12, at=(0.15,-0.03,0.09)) | rot(0,0,-15) | {M("cigar",(0.35,0.2,0.1),0.8)} | add(cyl(0.0125,0.012, axis=x, segs=12, at=(0.2,-0.045,0.09)) | {M("ember",(1,0.35,0.05),0.4)})')
  # coppola: flat cap, rounded crown leaning forward, short stiff visor
  L.append(f'_cop = loft([ell(0.19,0.118,0.112), ell(0.24,0.13,0.12,0.012), ell(0.275,0.12,0.11,0.03), ell(0.29,0.06,0.07,0.04)], segs=28) | {M("tweed",tweed,0.95)}')
  L.append(f'_copv = extrude2d([(0.0,-0.1),(0.1,-0.09),(0.16,-0.05),(0.17,0),(0.16,0.05),(0.1,0.09),(0.0,0.1)], z0=0.2, z1=0.215) | rot(0,-12,0) | move(0.03,0,0.0) | {M("tweed",tweed,0.95)}')
  L.append(f'_copb = sphere(0.012, segs=8, at=(0.03,0,0.298)) | {M("tweed",tweed,0.95)}')
  L.append(f'_head = {FACE} | add(_tache) | add(_tachend) | add(_burns) | add(_shades) | add(_cigar) | add(_cop) | add(_copv) | add(_copb) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  # body: a well-fed boss in a double-breasted pinstripe suit
  L.append(f'_jacket = loft([ell(0.84,0.19,0.22), ell(0.98,0.22,0.235), ell(1.12,0.23,0.24), ell(1.28,0.19,0.235), ell(1.38,0.15,0.24), ell(1.46,0.1,0.18)], segs=32) | {M("suit",suit,0.55)}')
  L.append(f'_pin = [tube([(0.19*cos(a*pi/180),0.226*sin(a*pi/180),0.86),(0.224*cos(a*pi/180),0.238*sin(a*pi/180),1.12),(0.152*cos(a*pi/180),0.242*sin(a*pi/180),1.38)], r=0.004) for a in [-150,-120,-90,-60,-35,35,60,90,120,150,180]] | {M("pin",(0.6,0.6,0.62),0.5)}')
  L.append(f'_shirt = extrude2d([(0,-0.07),(0,0.07),(0.05,0.0)], z0=1.2, z1=1.46) | move(0.15,0,0) | {M("shirt",shirt,0.6)}')
  L.append(f'_tie = extrude2d([(0,-0.022),(0,0.022),(0.012,0.0)], z0=1.16, z1=1.44) | move(0.195,0,0) | {M("tie",tie,0.35)} | add(box(0.03,0.04,0.035, at=(0.2,0,1.425)) | {M("tie",tie,0.35)})')
  L.append(f'_lap = [tube([(0.215,s*0.03,1.18),(0.21,s*0.09,1.33),(0.15,s*0.13,1.45)], r=0.02) for s in [-1,1]] | {M("lapel",(0.07,0.07,0.08),0.4)}')
  L.append(f'_btn = [sphere(0.014, segs=10, at=(0.22*cos(a*pi/180)+0.008,0.23*sin(a*pi/180),z)) for (a,z) in [(-28,1.0),(-28,1.1),(28,1.0),(28,1.1)]] | {M("btn",(0.85,0.75,0.4),0.3,0.8)}')
  L.append(f'_poch = box(0.012,0.06,0.03, at=(0.205,0.12,1.32)) | rot(0,0,-20) | {M("tie",tie,0.35)}')
  L.append(f'_sh = [sphere(0.085, segs=20, at=(0,s*0.215,1.39)) for s in [-1,1]] | {M("suit",suit,0.55)}')
  L.append('body = _jacket | add(_pin) | add(_shirt) | add(_tie) | add(_lap) | add(_btn) | add(_poch) | add(_sh) | add(_head)')
  # left arm holds the lupara, sawn-off double barrel shotgun pointing forward when the arm swings up
  L.append(f'''arm_l = tube([(0,0.23,1.4),(0.01,0.26,1.16),(0.02,0.26,0.94)], r=0.06) | {M("suit",suit,0.55)} | add(sphere(0.05, segs=16) | scale(1,0.8,1.2) | move(0.025,0.26,0.87) | {M("skin",skin,0.6)}) | add(torus(0.02,0.006, segs=16) | rot(90,0,0) | move(0.05,0.26,0.86) | {GOLD}) | add([cyl(0.022,0.5, axis=z, segs=16, at=(0.04,0.26+dy,0.6)) for dy in [-0.023,0.023]] | {M("barrel",(0.12,0.12,0.13),0.3,0.9)}) | add(box(0.06,0.06,0.08, at=(0.04,0.26,0.86)) | {M("barrel",(0.12,0.12,0.13),0.3,0.9)}) | add(box(0.07,0.055,0.22) | bevel(all,0.02,segs=2) | rot(0,-25,0) | move(0.0,0.26,0.98) | {M("stock",(0.42,0.22,0.1),0.45)}) | pivot((0,0.23,1.4))''')
  L.append(f'''arm_r = tube([(0,-0.23,1.4),(0.01,-0.26,1.16),(0.02,-0.26,0.94)], r=0.06) | {M("suit",suit,0.55)} | add(sphere(0.05, segs=16) | scale(1,0.8,1.2) | move(0.025,-0.26,0.87) | {M("skin",skin,0.6)}) | add(cyl(0.025,0.02, axis=y, segs=16, at=(0.05,-0.26,0.9)) | {GOLD}) | pivot((0,-0.23,1.4))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.075, 0.09, 0.78, z0=0.14) | move(0,{s}*0.105,0) | {M("suit",suit,0.55)} | add(tube([(0.07,{s}*0.105,0.18),(0.085,{s}*0.105,0.88)], r=0.004) | {M("pin",(0.6,0.6,0.62),0.5)}) | add(box(0.3,0.12,0.09) | bevel(all,0.04,segs=2) | move(0.05,{s}*0.105,0.045) | {M("shoe",(0.04,0.03,0.03),0.2,0.1)}) | add(box(0.12,0.121,0.03, at=(0.0,{s}*0.105,0.1)) | {M("spat",(0.95,0.95,0.93),0.6)}) | pivot((0,{s}*0.105,0.92))''')
  return '\n'.join(L)+'\n'

# ---------------- picciotto: young, slick hair, black shirt open on a white vest, gold chains, holds out his hand for the pizzo
def picciotto():
  skin=(0.82,0.62,0.48);hair=(0.05,0.04,0.04);shirt=(0.05,0.05,0.06);vest=(0.96,0.96,0.95);jeans=(0.18,0.22,0.36)
  L=[COMMON,face(skin,hair)]
  L.append(f'_slick = loft([ell(0.19,0.114,0.104,-0.01), ell(0.25,0.11,0.1,-0.012), ell(0.3,0.07,0.072,-0.02)], segs=28) | {M("hair",hair,0.15,0.2)}')
  L.append(f'_back = sphere(0.114, segs=24) | scale(1.0,0.92,0.85) | move(-0.025,0,0.16) | {M("hair",hair,0.15,0.2)}')
  L.append(f'_stub = sphere(0.1, segs=24) | scale(1.04,0.92,0.62) | move(0.015,0,0.08) | {M("stub",(0.2,0.15,0.12),0.95)}')
  L.append(f'_eyes = [sphere(0.014, segs=12, at=(0.096,s*0.037,0.16)) for s in [-1,1]] | {M("eyew",(0.95,0.95,0.95),0.3)}')
  L.append(f'_pup = [sphere(0.008, segs=10, at=(0.107,s*0.037,0.16)) for s in [-1,1]] | {M("pupil",(0.08,0.05,0.03),0.2)}')
  L.append(f'_brow = [box(0.014,0.04,0.01, at=(0.1,s*0.037,0.185)) | rot(s*12,0,0) for s in [-1,1]] | {M("hair",hair,0.9)}')
  L.append(f'_shades = box(0.025,0.17,0.035) | bevel(all,0.01,segs=2) | move(0.02,0,0.275) | {SHADES}')
  L.append(f'_toothp = cyl(0.004,0.07, axis=x, segs=6, at=(0.13,0.02,0.09)) | rot(0,0,20) | {M("wood",(0.85,0.75,0.55),0.7)}')
  L.append(f'_head = {FACE} | add(_slick) | add(_back) | add(_stub) | add(_eyes) | add(_pup) | add(_brow) | add(_shades) | add(_toothp) | scale(1.28,1.28,1.28) | move(0,0,1.47)')
  L.append(f'_shirt = loft([ell(0.86,0.14,0.185), ell(1.0,0.14,0.185), ell(1.2,0.14,0.2), ell(1.36,0.125,0.215), ell(1.46,0.09,0.17)], segs=28) | cut(extrude2d([(0,-0.11),(0,0.11),(0.3,0.0)], z0=1.12, z1=1.6) | move(0.08,0,0)) | {M("shirt",shirt,0.5)}')
  L.append(f'_vest = loft([ell(1.1,0.128,0.17), ell(1.3,0.12,0.18), ell(1.46,0.085,0.15)], segs=28) | {M("vest",vest,0.8)}')
  L.append(f'_coll = [tube([(0.13,s*0.07,1.25),(0.13,s*0.13,1.42),(0.06,s*0.15,1.48)], r=0.02) for s in [-1,1]] | {M("shirt",shirt,0.5)}')
  L.append(f'_chain = [torus(0.08+k*0.02, 0.007, segs=32) | scale(1,1.2,1) | rot(0,-30-k*8,0) | move(0.04+k*0.01,0,1.42-k*0.04) for k in [0,1]] | {GOLD}')
  L.append(f'_cross = box(0.008,0.035,0.05, at=(0.14,0,1.3)) | add(box(0.008,0.012,0.03, at=(0.14,0,1.32)) | rot(0,0,0)) | {GOLD}')
  L.append(f'_belt = loft([ell(0.86,0.142,0.188), ell(0.9,0.142,0.188)], segs=28) | {M("belt",(0.08,0.06,0.05),0.4)} | add(box(0.02,0.07,0.045, at=(0.145,0,0.88)) | {GOLD})')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",shirt,0.5)}')
  L.append('body = _shirt | add(_vest) | add(_coll) | add(_chain) | add(_cross) | add(_belt) | add(_sh) | add(_head)')
  # left hand open, palm up: "u pizzo!"; right hand holds a fat envelope
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.01,0.235,1.18),(0.02,0.235,0.95)], r=0.052) | {M("shirt",shirt,0.5)} | add(box(0.07,0.075,0.025) | bevel(all,0.01,segs=1) | move(0.04,0.235,0.88) | {M("skin",skin,0.6)}) | add([box(0.05,0.013,0.013, at=(0.09,0.235+dy,0.885)) for dy in [-0.026,-0.009,0.009,0.026]] | {M("skin",skin,0.6)}) | add(cyl(0.022,0.018, axis=y, segs=16, at=(0.02,0.245,0.97)) | {GOLD}) | pivot((0,0.215,1.42))''')
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.01,-0.235,1.18),(0.02,-0.235,0.95)], r=0.052) | {M("shirt",shirt,0.5)} | add(sphere(0.046, segs=16) | scale(1,0.75,1.2) | move(0.02,-0.235,0.88) | {M("skin",skin,0.6)}) | add(box(0.03,0.16,0.1) | bevel(all,0.01,segs=1) | move(0.05,-0.235,0.84) | {M("envelope",(0.92,0.86,0.66),0.8)}) | add(box(0.008,0.12,0.02, at=(0.067,-0.235,0.85)) | {M("cash",(0.45,0.7,0.45),0.7)}) | pivot((0,-0.215,1.42))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.06, 0.08, 0.78, z0=0.14) | move(0,{s}*0.095,0) | {M("jeans",jeans,0.85)} | add(box(0.3,0.11,0.09) | bevel(all,0.04,segs=2) | move(0.06,{s}*0.095,0.045) | {M("shoe",(0.05,0.04,0.04),0.15,0.2)}) | add(box(0.06,0.112,0.03, at=(0.18,{s}*0.095,0.07)) | {GOLD}) | pivot((0,{s}*0.095,0.92))''')
  return '\n'.join(L)+'\n'
for n,f in [('mafioso',mafioso),('picciotto',picciotto)]:
  open(f'{D}/{n}.sculta','w').write(f())
