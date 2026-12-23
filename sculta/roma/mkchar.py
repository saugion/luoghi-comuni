# Roma characters for Portici 2026 (Sculta): centurione (pest at the Colosseo), cinghiale (charging boar)
import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.7,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
smooth(45)
'''
SKIN=(0.84,0.6,0.45); RED=(0.72,0.06,0.06); BRZ=(0.78,0.6,0.3); STEEL=(0.78,0.78,0.8); LEA=(0.36,0.2,0.1)
# ---------------- centurione: plumed helmet, shades, stubble, lorica over a red tunic, cape, sandals, a POS terminal for the 10-euro photo
def centurione():
  S=M('skin',SKIN,0.6); H=M('helm',STEEL,0.28,0.9); B=M('bronze',BRZ,0.3,0.9); R=M('tunic',RED,0.8); L=M('leather',LEA,0.6)
  P=[COMMON]
  P.append(f'_neck = cyl(0.055, 0.1, z0=-0.02) | {S}')
  P.append(f'_skull = sphere(0.11, segs=32) | scale(1.0,0.86,1.1) | move(0.0,0,0.15) | {S}')
  P.append(f'_nose = sphere(0.03, segs=16) | scale(1.4,0.8,1.0) | move(0.105,0,0.135) | {S}')
  P.append(f'_ears = [sphere(0.026, segs=12) | scale(0.5,1,1.25) | move(-0.005,s*0.095,0.15) for s in [-1,1]] | {S}')
  P.append(f'_stub = sphere(0.1, segs=24) | scale(1.04,0.88,0.7) | move(0.012,0,0.085) | {M("stubble",(0.22,0.16,0.12),0.95)}')
  P.append(f'_mouth = box(0.014,0.055,0.01, at=(0.104,0,0.095)) | {M("mouth",(0.5,0.15,0.15),0.6)}')
  P.append(f'_shades = box(0.03,0.21,0.045) | bevel(all,0.015,segs=2) | move(0.1,0,0.165) | {M("shades",(0.03,0.03,0.04),0.05,0.8)}')
  # galea: dome, brow band, cheek guards, neck guard, a big red crest front to back
  P.append(f'_dome = sphere(0.125, segs=32) | scale(1.0,0.92,0.9) | move(-0.005,0,0.2) | cut(box(0.4,0.4,0.2, at=(0,0,0.11))) | {H}')
  P.append(f'_brow = loft([ell(0.2,0.128,0.118,-0.005), ell(0.225,0.128,0.118,-0.005)], segs=28) | {B}')
  P.append(f'_cheek = [box(0.08,0.012,0.11) | bevel(all,0.005,segs=1) | move(0.035,s*0.11,0.15) for s in [-1,1]] | {B}')
  P.append(f'_nguard = box(0.05,0.2,0.012) | rot(0,-25,0) | move(-0.125,0,0.18) | {H}')
  P.append(f'_holder = box(0.18,0.02,0.04, at=(-0.01,0,0.31)) | {B}')
  P.append(f'_crest = extrude2d([(-0.17+0.34*i/16, 0.0+0.085*sin(pi*i/16)) for i in range(17)] + [(0.17,-0.01),(-0.17,-0.01)], z0=-0.022, z1=0.022) | rot(90,0,0) | move(0,0,0.33) | {M("plume",(0.85,0.05,0.05),0.95)}')
  P.append(f'_head = _neck | add(_skull) | add(_nose) | add(_ears) | add(_stub) | add(_mouth) | add(_shades) | add(_dome) | add(_brow) | add(_cheek) | add(_nguard) | add(_holder) | add(_crest) | scale(1.3,1.3,1.3) | move(0,0,1.47)')
  # body: tunic skirt, belly under the lorica, bands of armour, shoulder plates, belt with leather strips
  P.append(f'_tunic = loft([ell(0.66,0.19,0.22), ell(0.8,0.17,0.2), ell(0.96,0.16,0.19)], segs=28) | {R}')
  P.append(f'_lorica = loft([ell(0.95,0.17,0.2), ell(1.08,0.19,0.205), ell(1.22,0.175,0.2), ell(1.36,0.135,0.215), ell(1.46,0.095,0.17)], segs=28) | {H}')
  P.append(f'_bands = [loft([ell(z,0.183-abs(z-1.1)*0.12,0.21), ell(z+0.02,0.183-abs(z-1.1)*0.12,0.21)], segs=28) for z in [1.0,1.08,1.16,1.24,1.32]] | {B}')
  P.append(f'_belt = loft([ell(0.93,0.175,0.205), ell(0.98,0.175,0.205)], segs=28) | {L}')
  P.append(f'_strips = [box(0.03,0.012,0.2) | move(0.185,0,0.83) | rot(0,0,a) for a in [-40,-20,0,20,40]] | {L}')
  P.append(f'_studs = [sphere(0.012, segs=8) | move(0.19,0,0.75) | rot(0,0,a) for a in [-40,-20,0,20,40]] | {B}')
  P.append(f'_spl = [sphere(0.085, segs=20) | scale(1,1,0.7) | move(0,s*0.205,1.42) for s in [-1,1]] | {H}')
  P.append(f'_cape = loft([(0.62,[(-0.2,-0.2),(-0.17,0),(-0.2,0.2),(-0.23,0.2),(-0.2,0),(-0.23,-0.2)]), (1.0,[(-0.18,-0.2),(-0.16,0),(-0.18,0.2),(-0.21,0.2),(-0.19,0),(-0.21,-0.2)]), (1.44,[(-0.12,-0.2),(-0.13,0),(-0.12,0.2),(-0.15,0.2),(-0.16,0),(-0.15,-0.2)])], segs=6) | {M("cape",(0.62,0.04,0.05),0.85)}')
  P.append(f'_phal = sphere(0.04, segs=16) | scale(0.3,1,1) | move(0.2,0,1.2) | {M("gold",(1,0.8,0.3),0.25,1.0)}')
  P.append('body = _tunic | add(_lorica) | add(_bands) | add(_belt) | add(_strips) | add(_studs) | add(_spl) | add(_cape) | add(_phal) | add(_head)')
  # arms: bare, leather bracers. Left holds a POS terminal, right a (plastic) gladius
  P.append(f'''arm_l = tube([(0,0.22,1.42),(0.01,0.245,1.18),(0.03,0.245,0.95)], r=0.052) | {S} | add(cyl(0.056,0.12, segs=20, at=(0.025,0.245,1.0)) | {L}) | add(sphere(0.048, segs=16) | scale(1,0.75,1.2) | move(0.03,0.245,0.88) | {S}) | add(box(0.1,0.05,0.16) | bevel(all,0.012,segs=2) | move(0.09,0.245,0.9) | {M("pos",(0.12,0.12,0.14),0.4)}) | add(box(0.06,0.052,0.05, at=(0.1,0.245,0.95)) | {M("posscr",(0.3,0.8,0.5),0.2)}) | pivot((0,0.22,1.42))''')
  P.append(f'''arm_r = tube([(0,-0.22,1.42),(0.01,-0.245,1.18),(0.03,-0.245,0.95)], r=0.052) | {S} | add(cyl(0.056,0.12, segs=20, at=(0.025,-0.245,1.0)) | {L}) | add(sphere(0.048, segs=16) | scale(1,0.75,1.2) | move(0.03,-0.245,0.88) | {S}) | add(box(0.03,0.04,0.45, at=(0.06,-0.245,0.62)) | bevel(all,0.01,segs=1) | {M("blade",(0.85,0.85,0.9),0.2,0.95)}) | add(box(0.05,0.14,0.025, at=(0.05,-0.245,0.86)) | {B}) | pivot((0,-0.22,1.42))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    P.append(f'''{n} = cone(0.06, 0.08, 0.7, z0=0.14) | move(0,{s}*0.1,0) | {S} | add([loft([ell(z,0.065,0.065), ell(z+0.012,0.065,0.065)], segs=20) | move(0,{s}*0.1,0) for z in [0.16,0.24,0.32]] | {L}) | add(box(0.28,0.12,0.06) | bevel(all,0.025,segs=2) | move(0.05,{s}*0.1,0.03) | {L}) | add([box(0.02,0.125,0.02, at=(x,{s}*0.1,0.075)) for x in [0.0,0.08,0.15]] | {L}) | pivot((0,{s}*0.1,0.92))''')
  return '\n'.join(P)+'\n'

# ---------------- cinghiale: bristly boar that charges out of the bins. Faces +x.
def cinghiale():
  F=M('fur',(0.34,0.27,0.2),0.95); DK=M('furdk',(0.12,0.09,0.07),0.95); SN=M('snout',(0.62,0.42,0.38),0.6); TU=M('tusk',(0.96,0.93,0.84),0.35)
  P=[COMMON]
  P.append(f'_torso = loft([ell(-0.42,0.12,0.13), ell(-0.34,0.2,0.2), ell(-0.1,0.24,0.25), ell(0.15,0.25,0.28), ell(0.32,0.2,0.24), ell(0.42,0.12,0.15)], segs=28) | rot(0,90,0) | move(0,0,0.5) | {F}')
  P.append(f'_mane = [cone(0.035,0.0,0.12, segs=8) | rot(0,-25+i*3,0) | move(-0.3+i*0.05,0,0.73+0.06*sin(pi*i/13)) for i in range(14)] | {DK}')
  P.append(f'_head = loft([ell(0.0,0.15,0.17), ell(0.12,0.12,0.13), ell(0.24,0.07,0.09), ell(0.3,0.055,0.065)], segs=24) | rot(0,105,0) | move(0.4,0,0.53) | {F}')
  P.append(f'_disc = cyl(0.062,0.03, axis=x, segs=24, at=(0.69,0,0.452)) | {SN}')
  P.append(f'_nost = [cyl(0.012,0.01, axis=x, segs=10, at=(0.705,s*0.022,0.455)) for s in [-1,1]] | {M("nostril",(0.15,0.05,0.05),0.6)}')
  P.append(f'_tusks = [tube([(0.6,s*0.055,0.43),(0.66,s*0.085,0.46),(0.67,s*0.08,0.53)], r=0.013) for s in [-1,1]] | {TU}')
  P.append(f'_eyes = [sphere(0.022, segs=12, at=(0.52,s*0.085,0.6)) for s in [-1,1]] | {M("eye",(1,0.15,0.05),0.2)}')
  P.append(f'_brows = [box(0.05,0.05,0.015) | rot(s*25,0,0) | move(0.53,s*0.085,0.635) for s in [-1,1]] | {DK}')
  P.append(f'_ears = [cone(0.05,0.0,0.12, segs=8) | rot(s*-30,-30,0) | move(0.42,s*0.11,0.7) for s in [-1,1]] | {DK}')
  P.append(f'_belly = sphere(0.2, segs=24) | scale(1.6,1.0,0.6) | move(0,0,0.36) | {M("belly",(0.5,0.42,0.34),0.95)}')
  P.append('body = _torso | add(_belly) | add(_mane) | add(_head) | add(_disc) | add(_nost) | add(_tusks) | add(_eyes) | add(_brows) | add(_ears)')
  P.append(f'tail = tube([(-0.42,0,0.55),(-0.5,0,0.5),(-0.52,0,0.4)], r=0.015) | {DK} | add(sphere(0.03, segs=10, at=(-0.52,0,0.38)) | {DK}) | pivot((-0.42,0,0.55))')
  for n,x,s in [('leg_fl',0.25,1),('leg_fr',0.25,-1),('leg_bl',-0.25,1),('leg_br',-0.25,-1)]:
    P.append(f'''{n} = cone(0.04,0.075,0.36, z0=0.05) | move({x},{s}*0.13,0) | {F} | add(cone(0.045,0.04,0.07) | move({x+0.01},{s}*0.13,0) | {M("hoof",(0.06,0.05,0.05),0.4)}) | pivot(({x},{s}*0.13,0.42))''')
  return '\n'.join(P)+'\n'
for n,f in [('centurione',centurione),('cinghiale',cinghiale)]:
  open(f'{D}/{n}.sculta','w').write(f())
