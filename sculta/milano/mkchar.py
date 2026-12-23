# Milano characters for Portici 2026 (Sculta): maranza, imprenditore, modella
import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.7,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
smooth(45)
'''
def face(skin,hair,brows=True):
  S=M('skin',skin,0.6)
  return f'''_neck = cyl(0.05, 0.1, z0=-0.02) | {S}
_skull = sphere(0.11, segs=32) | scale(1.0,0.86,1.12) | move(0.0,0,0.15) | {S}
_nose = sphere(0.026, segs=16) | scale(1.3,0.8,1.1) | move(0.105,0,0.135) | {S}
_ears = [sphere(0.026, segs=12) | scale(0.5,1,1.25) | move(-0.005,s*0.095,0.15) for s in [-1,1]] | {S}
_eyes = [sphere(0.014, segs=12, at=(0.093,s*0.036,0.16)) for s in [-1,1]] | {M('eyew',(0.95,0.95,0.95),0.3)}
_pup = [sphere(0.008, segs=10, at=(0.104,s*0.036,0.16)) for s in [-1,1]] | {M('pupil',(0.08,0.05,0.03),0.2)}
_brow = [box(0.012,0.034,0.008, at=(0.1,s*0.036,0.186)) for s in [-1,1]] | {M('hair',hair,0.9)}
_mouth = box(0.012,0.05,0.008, at=(0.1,0,0.1)) | {M('mouth',(0.55,0.2,0.2),0.6)}
'''
FACE_PARTS='_neck | add(_skull) | add(_nose) | add(_ears) | add(_eyes) | add(_pup) | add(_brow) | add(_mouth)'
def leg(name,s,pants,shoe,extra=''):
  return f'''{name} = cone(0.07, 0.085, 0.82, z0=0.1) | move(0,{s}*0.095,0) | {M('pants',pants,0.85)} | add(box(0.28,0.12,0.11) | bevel(all,0.04,segs=2) | move(0.05,{s}*0.095,0.055) | {M('shoe',shoe,0.4,0.05)}){extra} | pivot((0,{s}*0.095,0.92))'''

# ---------------- maranza: black tracksuit with white stripes, cap, crossbody bag, chain, white sneakers
def maranza():
  skin=(0.86,0.66,0.52);hair=(0.08,0.06,0.05);suit=(0.06,0.06,0.07);wh=(0.95,0.95,0.95)
  L=[COMMON,face(skin,hair)]
  L.append(f'_cap = cyl(0.118, 0.07, segs=32, z0=0.19) | scale(1.02,0.92,1) | {M("cap",(0.9,0.9,0.92),0.7)}')
  L.append(f'_capt = sphere(0.118, segs=28) | scale(1.02,0.92,0.5) | move(0,0,0.26) | {M("cap",(0.9,0.9,0.92),0.7)}')
  L.append(f'_visor = extrude2d([(0.0,-0.1),(0.1,-0.09),(0.18,-0.05),(0.2,0),(0.18,0.05),(0.1,0.09),(0.0,0.1)], z0=0.19, z1=0.205) | rot(0,-8,0) | {M("cap",(0.9,0.9,0.92),0.7)}')
  L.append(f'_fade = sphere(0.112, segs=24) | scale(1.0,0.9,0.75) | move(-0.012,0,0.16) | {M("hair",hair,0.9)}')
  L.append(f'_head = {FACE_PARTS} | add(_cap) | add(_capt) | add(_visor) | add(_fade) | scale(1.3,1.3,1.3) | move(0,0,1.47)')
  # tracksuit top, zip, stripes on sleeves, collar
  L.append(f'_top = loft([ell(0.86,0.13,0.18), ell(1.0,0.14,0.185), ell(1.2,0.135,0.195), ell(1.36,0.125,0.215), ell(1.46,0.09,0.17)], segs=28) | {M("suit",suit,0.55)}')
  L.append(f'_zip = box(0.01,0.012,0.58, at=(0.142,0,1.15)) | {M("silver",(0.8,0.8,0.82),0.3,0.9)}')
  L.append(f'_collar = loft([ell(1.42,0.1,0.15), ell(1.52,0.085,0.12)], segs=28) | {M("suit",suit,0.55)}')
  L.append(f'_band = loft([ell(0.86,0.135,0.185), ell(0.9,0.135,0.185)], segs=28) | {M("white",wh,0.5)}')
  L.append(f'_bag = box(0.07,0.2,0.13) | bevel(all,0.03,segs=2) | move(0.15,-0.05,1.06) | {M("bag",(0.12,0.12,0.13),0.4)} | add(box(0.012,0.09,0.02, at=(0.188,-0.05,1.09)) | {M("silver",(0.8,0.8,0.82),0.3,0.9)})')
  L.append(f'_strap = tube([(0.145,-0.12,1.06),(0.15,0.0,1.22),(0.13,0.14,1.4),(0.0,0.2,1.46),(-0.13,0.12,1.35),(-0.14,-0.06,1.12),(0.12,-0.14,1.02)], r=0.012) | {M("bag",(0.12,0.12,0.13),0.4)}')
  L.append(f'_chain = torus(0.075, 0.008, segs=32) | scale(1,1.15,1) | rot(0,-25,0) | move(0.03,0,1.44) | {M("gold",(1,0.8,0.3),0.25,1.0)}')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.41)) for s in [-1,1]] | {M("suit",suit,0.55)}')
  L.append('body = _top | add(_zip) | add(_collar) | add(_band) | add(_bag) | add(_strap) | add(_chain) | add(_sh) | add(_head)')
  def arm(n,s,extra=''):
    return f'''{n} = tube([(0,{s}*0.215,1.42),(0.01,{s}*0.235,1.18),(0.02,{s}*0.235,0.95)], r=0.055) | {M("suit",suit,0.55)} | add(tube([(0.0,{s}*0.27,1.4),(0.012,{s}*0.29,0.96)], r=0.012) | {M("white",wh,0.5)}) | add(sphere(0.048, segs=16) | scale(1,0.75,1.2) | move(0.02,{s}*0.235,0.88) | {M("skin",skin,0.6)}){extra} | pivot((0,{s}*0.215,1.42))'''
  L.append(arm('arm_l',1,f' | add(box(0.02,0.075,0.14, at=(0.07,0.235,0.86)) | {M("phone",(0.05,0.05,0.06),0.2,0.4)})'))
  L.append(arm('arm_r',-1,f' | add(torus(0.045,0.01, segs=24) | rot(0,90,0) | move(0.02,-0.235,0.96) | {M("gold",(1,0.8,0.3),0.25,1.0)})'))
  stripe=lambda s: f' | add(box(0.012,0.02,0.7, at=(0,{s}*0.095+{s}*0.078,0.5)) | {M("white",wh,0.5)})'
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.068, 0.08, 0.78, z0=0.14) | move(0,{s}*0.095,0) | {M("suit",suit,0.55)} | add(box(0.012,0.02,0.7, at=(0,{s}*0.172,0.52)) | {M("white",wh,0.5)}) | add(box(0.32,0.14,0.15) | bevel(all,0.05,segs=2) | move(0.05,{s}*0.095,0.075) | {M("sneaker",wh,0.45)}) | add(box(0.32,0.145,0.035, at=(0.05,{s}*0.095,0.018)) | {M("sole",(0.2,0.2,0.22),0.6)}) | add(box(0.2,0.146,0.03, at=(0.04,{s}*0.095,0.1)) | {M("swoosh",(0.15,0.15,0.16),0.5)}) | pivot((0,{s}*0.095,0.92))''')
  return '\n'.join(L)+'\n'

# ---------------- imprenditore: navy slim suit, white shirt, brown loafers no socks, big watch, shades, phone at ear
def impr():
  skin=(0.9,0.72,0.6);hair=(0.25,0.18,0.12);suit=(0.08,0.11,0.24);shirt=(0.97,0.97,0.98)
  L=[COMMON,face(skin,hair)]
  L.append(f'_slick = loft([ell(0.2,0.112,0.1,-0.01), ell(0.26,0.105,0.095,-0.015), ell(0.3,0.06,0.07,-0.03)], segs=28) | {M("hair",hair,0.25,0.1)}')
  L.append(f'_back = sphere(0.112, segs=24) | scale(1.0,0.9,0.8) | move(-0.02,0,0.16) | {M("hair",hair,0.25,0.1)}')
  L.append(f'_beard = box(0.06,0.17,0.07) | bevel(all,0.03,segs=2) | move(0.06,0,0.08) | {M("hair",(0.3,0.22,0.15),0.9)}')
  L.append(f'_shades = box(0.03,0.2,0.04) | bevel(all,0.012,segs=2) | move(0.1,0,0.165) | {M("shades",(0.02,0.02,0.03),0.05,0.7)}')
  L.append(f'_head = {FACE_PARTS} | add(_slick) | add(_back) | add(_beard) | add(_shades) | scale(1.3,1.3,1.3) | move(0,0,1.47)')
  L.append(f'_jacket = loft([ell(0.86,0.15,0.2), ell(1.0,0.145,0.19), ell(1.2,0.14,0.2), ell(1.36,0.13,0.225), ell(1.46,0.09,0.17)], segs=28) | {M("suit",suit,0.45)}')
  L.append(f'_shirt = extrude2d([(0,-0.06),(0,0.06),(0.04,0.0)], z0=1.18, z1=1.47) | move(0.13,0,0) | {M("shirt",shirt,0.6)}')
  L.append(f'_lap = [tube([(0.15,s*0.03,1.2),(0.16,s*0.08,1.34),(0.12,s*0.12,1.45)], r=0.018) for s in [-1,1]] | {M("lapel",(0.06,0.08,0.18),0.35)}')
  L.append(f'_pocket = box(0.01,0.06,0.025, at=(0.148,0.1,1.32)) | {M("pochette",(0.85,0.2,0.25),0.6)}')
  L.append(f'_btn = [sphere(0.012, segs=10, at=(0.152,0,z)) for z in [1.02,1.1]] | {M("btn",(0.1,0.1,0.1),0.3)}')
  L.append(f'_sh = [sphere(0.072, segs=20, at=(0,s*0.205,1.41)) for s in [-1,1]] | {M("suit",suit,0.45)}')
  # left arm static: phone at ear
  L.append(f'''_arml = tube([(0,0.215,1.42),(0.02,0.25,1.16)], r=0.05) | add(tube([(0.02,0.25,1.16),(0.1,0.2,1.6)], r=0.045)) | add(sphere(0.05, segs=16, at=(0.02,0.25,1.16))) | {M("suit",suit,0.45)} | add(sphere(0.045, segs=14, at=(0.09,0.165,1.63)) | {M("skin",skin,0.6)}) | add(box(0.08,0.02,0.15) | rot(0,-10,0) | move(0.075,0.14,1.68) | {M("phone",(0.05,0.05,0.06),0.2,0.4)})''')
  L.append('body = _jacket | add(_shirt) | add(_lap) | add(_pocket) | add(_btn) | add(_sh) | add(_head) | add(_arml)')
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.01,-0.235,1.18),(0.02,-0.235,0.95)], r=0.05) | {M("suit",suit,0.45)} | add(sphere(0.046, segs=16) | scale(1,0.75,1.2) | move(0.02,-0.235,0.88) | {M("skin",skin,0.6)}) | add(cyl(0.035,0.03, axis=y, segs=24, at=(0.03,-0.24,0.97)) | {M("gold",(1,0.8,0.3),0.2,1.0)}) | add(box(0.05,0.2,0.14) | bevel(all,0.02,segs=2) | move(0.03,-0.26,0.78) | {M("leather",(0.35,0.2,0.1),0.45)}) | pivot((0,-0.215,1.42))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.055, 0.078, 0.76, z0=0.16) | move(0,{s}*0.095,0) | {M("suit",suit,0.45)} | add(cyl(0.045,0.08, segs=16, at=(0,{s}*0.095,0.12)) | {M("skin",skin,0.6)}) | add(box(0.29,0.1,0.08) | bevel(all,0.035,segs=2) | move(0.05,{s}*0.095,0.04) | {M("loafer",(0.45,0.24,0.1),0.3)}) | pivot((0,{s}*0.095,0.92))''')
  return '\n'.join(L)+'\n'

# ---------------- modella: tall, slim, long hair, shades, red dress, heels, handbag
def modella():
  skin=(0.93,0.78,0.68);hair=(0.92,0.8,0.5);dress=(0.75,0.06,0.1)
  L=[COMMON,face(skin,hair)]
  L.append(f'_hair = sphere(0.118, segs=28) | scale(1.0,0.92,0.95) | move(-0.014,0,0.18) | {M("hair",hair,0.5)}')
  L.append(f'_long = loft([ell(0.2,0.07,0.11,-0.06), ell(0.0,0.06,0.12,-0.07), ell(-0.25,0.04,0.11,-0.08)], segs=24) | {M("hair",hair,0.5)}')
  L.append(f'_lips = box(0.012,0.045,0.012, at=(0.1,0,0.1)) | {M("lips",(0.8,0.1,0.15),0.3)}')
  L.append(f'_shades = box(0.025,0.16,0.035) | bevel(all,0.01,segs=2) | move(0.095,0,0.165) | {M("shades",(0.02,0.02,0.03),0.05,0.7)}')
  L.append(f'_head = {FACE_PARTS} | add(_hair) | add(_long) | add(_lips) | add(_shades) | scale(1.18,1.18,1.18) | move(0,0,1.5)')
  L.append(f'_dress = loft([ell(0.6,0.16,0.2), ell(0.85,0.13,0.17), ell(1.0,0.1,0.14), ell(1.12,0.095,0.15), ell(1.25,0.12,0.17), ell(1.4,0.1,0.17), ell(1.46,0.07,0.14)], segs=32) | {M("dress",dress,0.35,0.1)}')
  L.append(f'_belt = loft([ell(1.03,0.105,0.145), ell(1.07,0.105,0.145)], segs=28) | {M("gold",(1,0.8,0.3),0.2,1.0)}')
  L.append(f'_shoulders = [sphere(0.055, segs=16, at=(0,s*0.17,1.42)) for s in [-1,1]] | {M("skin",skin,0.6)}')
  L.append(f'_neckl = torus(0.06,0.006, segs=24) | rot(0,-20,0) | move(0.02,0,1.48) | {M("pearl",(0.97,0.96,0.92),0.2,0.3)}')
  L.append('body = _dress | add(_belt) | add(_shoulders) | add(_neckl) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.17,1.42),(0.0,0.2,1.18),(0.02,0.2,0.95)], r=0.034) | {M("skin",skin,0.6)} | add(box(0.12,0.06,0.1) | bevel(all,0.02,segs=2) | move(0.02,0.23,1.12) | {M("bag",(0.95,0.9,0.85),0.35)}) | add(arc_tube(center=(0.02,0.23,1.17), rx=0.04, rz=0.04, start=0, end=180, r=0.006) | {M("gold",(1,0.8,0.3),0.2,1.0)}) | pivot((0,0.17,1.42))''')
  L.append(f'''arm_r = tube([(0,-0.17,1.42),(0.0,-0.2,1.18),(0.02,-0.2,0.95)], r=0.034) | {M("skin",skin,0.6)} | add(cyl(0.032,0.025, axis=y, segs=20, at=(0.02,-0.2,0.98)) | {M("gold",(1,0.8,0.3),0.2,1.0)}) | pivot((0,-0.17,1.42))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.042, 0.065, 0.78, z0=0.14) | move(0,{s}*0.085,0) | {M("skin",skin,0.6)} | add(box(0.2,0.075,0.04) | rot(0,-25,0) | move(0.04,{s}*0.085,0.07) | {M("heel",(0.08,0.05,0.05),0.2,0.2)}) | add(cyl(0.01,0.1, segs=8, at=(-0.05,{s}*0.085,0.04)) | {M("heel",(0.08,0.05,0.05),0.2,0.2)}) | pivot((0,{s}*0.085,0.92))''')
  return '\n'.join(L)+'\n'
for n,f in [('maranza',maranza),('impr',impr),('modella',modella)]:
  open(f'{D}/{n}.sculta','w').write(f())
