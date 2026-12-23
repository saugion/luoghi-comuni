# Palermo vehicles and animals for Portici 2026 (Sculta): motorino (sidewalk invader), cane (stray dog), ape (Piaggio Ape), uno (old Fiat Uno)
import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.5,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
'''
TY=M('tyre',(0.05,0.05,0.05),0.8); RIM=M('rim',(0.75,0.76,0.78),0.25,0.9); CH=M('chrome',(0.8,0.8,0.82),0.2,0.9); BK=M('trim',(0.06,0.06,0.07),0.6)
HL=M('headl',(1,0.97,0.85),0.1); TL=M('taill',(0.8,0.05,0.05),0.2); GL=M('glass',(0.08,0.1,0.13),0.05,0.3)

def rider(x,y,z,skin,top,pants,hair,lean=8,name='r',legs_fwd=True,cap=None):
  S=M('skin'+name,skin,0.6); T=M('top'+name,top,0.6); Pn=M('pants'+name,pants,0.8); H=M('hair'+name,hair,0.9)
  p=[]
  p.append(f'loft([ell(0.0,0.11,0.15), ell(0.25,0.11,0.16), ell(0.42,0.1,0.17), ell(0.5,0.07,0.13)], segs=24) | rot(0,{lean},0) | move({x},{y},{z}) | {T}')
  p.append(f'sphere(0.1, segs=24) | scale(1,0.9,1.1) | move({x+0.07},{y},{z+0.66}) | {S}')
  p.append(f'sphere(0.104, segs=24) | scale(1,0.92,0.75) | move({x+0.055},{y},{z+0.7}) | {H}')
  p.append(f'sphere(0.024, segs=10) | scale(1.4,0.9,1) | move({x+0.17},{y},{z+0.65}) | {S}')
  p.append(f'cyl(0.04,0.08, at=({x+0.05},{y},{z+0.53})) | {S}')
  if cap: p.append(f'sphere(0.106, segs=20) | scale(1,0.92,0.55) | move({x+0.06},{y},{z+0.74}) | {M("cap"+name,cap,0.7)} | add(box(0.12,0.14,0.012, at=({x+0.17},{y},{z+0.74})) | {M("cap"+name,cap,0.7)})')
  for s in [-1,1]:
    p.append(f'tube([({x},{y+s*0.08},{z+0.02}),({x+0.28},{y+s*0.1},{z+0.02}),({x+0.33},{y+s*0.1},{z-0.32})], r=0.055) | {Pn}')
    p.append(f'box(0.2,0.09,0.07, at=({x+0.38},{y+s*0.1},{z-0.36})) | bevel(all,0.025,segs=1) | {M("snk"+name,(0.95,0.95,0.95),0.5)}')
    p.append(f'tube([({x+0.02},{y+s*0.15},{z+0.42}),({x+0.18},{y+s*0.2},{z+0.2}),({x+0.42},{y+s*0.2},{z+0.32})], r=0.04) | {T}')
    p.append(f'sphere(0.04, segs=12, at=({x+0.45},{y+s*0.2},{z+0.33})) | {S}')
  return p

# ---------------- motorino: a big-wheel scooter, three kids on board, zero helmets. Faces +x. Wheels: wheel_f, wheel_b
def motorino():
  body=(0.92,0.92,0.9); acc=(0.75,0.08,0.12)
  P=M('paint',body,0.25,0.3); A=M('accent',acc,0.3,0.2)
  L=[COMMON,'smooth(35)']
  L.append(f'_floor = box(0.62,0.3,0.06) | bevel(all,0.02,segs=2) | move(0.02,0,0.25) | {P}')
  L.append(f'_rear = loft([(0.24,[(-0.55,-0.15),(-0.05,-0.15),(-0.05,0.15),(-0.55,0.15)]), (0.42,[(-0.6,-0.16),(-0.05,-0.16),(-0.05,0.16),(-0.6,0.16)]), (0.56,[(-0.55,-0.13),(-0.1,-0.13),(-0.1,0.13),(-0.55,0.13)])], segs=4) | bevel(all,0.03,segs=2) | {P}')
  L.append(f'_stripe = box(0.5,0.325,0.03, at=(-0.33,0,0.42)) | {A}')
  L.append(f'_seat = box(0.62,0.27,0.08) | bevel(all,0.035,segs=2) | move(-0.3,0,0.6) | {M("seat",(0.06,0.06,0.07),0.6)}')
  L.append(f'_shield = loft([(0.24,[(0.3,-0.16),(0.42,-0.16),(0.42,0.16),(0.3,0.16)]), (0.6,[(0.33,-0.15),(0.44,-0.13),(0.44,0.13),(0.33,0.15)]), (0.9,[(0.4,-0.1),(0.48,-0.08),(0.48,0.08),(0.4,0.1)])], segs=4) | bevel(all,0.02,segs=1) | {P}')
  L.append(f'_stem = tube([(0.48,0,0.9),(0.5,0,1.02)], r=0.03) | {BK}')
  L.append(f'_bar = tube([(0.47,-0.3,1.03),(0.52,-0.15,1.05),(0.52,0.15,1.05),(0.47,0.3,1.03)], r=0.016) | {BK} | add([cyl(0.022,0.1, axis=y, segs=12, at=(0.47,s*0.3,1.03)) for s in [-1,1]] | {M("grip",(0.1,0.1,0.1),0.8)})')
  L.append(f'_head = box(0.14,0.3,0.1) | bevel(all,0.03,segs=2) | move(0.52,0,1.06) | {P} | add(box(0.03,0.16,0.06, at=(0.6,0,1.06)) | {HL})')
  L.append(f'_mirr = [tube([(0.5,s*0.2,1.06),(0.5,s*0.26,1.22)], r=0.008) | add(sphere(0.04, segs=12) | scale(0.4,1,0.7) | move(0.5,s*0.27,1.23)) for s in [-1,1]] | {CH}')
  L.append(f'_fork = [tube([(0.5,s*0.06,0.6),(0.56,s*0.06,0.2)], r=0.018) for s in [-1,1]] | {CH}')
  L.append(f'_mud = arc_tube(center=(0.56,0,0.2), rx=0.22, rz=0.22, start=-10, end=80, r=0.04) | scale(1,2.2,1) | {P}')
  L.append(f'_tail = box(0.03,0.2,0.05, at=(-0.61,0,0.47)) | {TL}')
  L.append(f'_plate = box(0.01,0.14,0.08, at=(-0.62,0,0.34)) | {M("plate",(0.95,0.95,0.95),0.4)}')
  L.append(f'_exh = tube([(-0.2,-0.17,0.22),(-0.55,-0.19,0.28)], r=0.035) | {CH}')
  L.append(f'_bag = box(0.22,0.3,0.24) | bevel(all,0.03,segs=1) | move(0.37,0,0.4) | {M("bag",(0.2,0.45,0.75),0.7)}')
  parts='_floor | add(_rear) | add(_stripe) | add(_seat) | add(_shield) | add(_stem) | add(_bar) | add(_head) | add(_mirr) | add(_fork) | add(_mud) | add(_tail) | add(_plate) | add(_exh) | add(_bag)'
  L.append(f'body = {parts}')
  # three riders: driver in a tracksuit, mate behind, the little brother standing on the floor in front
  r1=rider(-0.2,0,0.64,(0.82,0.62,0.48),(0.1,0.1,0.12),(0.1,0.1,0.12),(0.06,0.05,0.04),name='a')
  r2=rider(-0.48,0,0.66,(0.86,0.66,0.52),(0.85,0.15,0.2),(0.2,0.25,0.4),(0.25,0.15,0.08),lean=-5,name='b',cap=(0.95,0.95,0.95))
  L.append('rider_a = '+' | add('.join(r1)+')'*(len(r1)-1))
  L.append('rider_b = '+' | add('.join(r2)+')'*(len(r2)-1))
  kid=[f'loft([ell(0.0,0.08,0.11), ell(0.3,0.08,0.12), ell(0.4,0.06,0.1)], segs=20) | move(0.2,0,0.6) | {M("topk",(0.95,0.75,0.1),0.6)}',
       f'sphere(0.085, segs=20) | move(0.23,0,1.08) | {M("skink",(0.86,0.66,0.52),0.6)}',f'sphere(0.088, segs=20) | scale(1,0.95,0.7) | move(0.22,0,1.12) | {M("hairk",(0.1,0.07,0.05),0.9)}',
       f'cyl(0.045,0.33, at=(0.2,-0.05,0.29)) | {M("pantsk",(0.3,0.3,0.32),0.8)}',f'cyl(0.045,0.33, at=(0.2,0.05,0.29)) | {M("pantsk",(0.3,0.3,0.32),0.8)}',
       f'tube([(0.22,-0.1,0.95),(0.42,-0.15,1.0),(0.47,-0.25,1.03)], r=0.03) | {M("topk",(0.95,0.75,0.1),0.6)}',f'tube([(0.22,0.1,0.95),(0.42,0.15,1.0),(0.47,0.25,1.03)], r=0.03) | {M("topk",(0.95,0.75,0.1),0.6)}']
  L.append('rider_c = '+' | add('.join(kid)+')'*(len(kid)-1))
  for n,x in [('wheel_f',0.56),('wheel_b',-0.4)]:
    L.append(f'{n} = cyl(0.2,0.09, axis=y, segs=28, at=({x},0,0.2)) | {TY} | add(cyl(0.13,0.095, axis=y, segs=20, at=({x},0,0.2)) | {RIM}) | add([box(0.03,0.1,0.24) | rot(0,a,0) | move({x},0,0.2) for a in [0,60,120]] | {RIM}) | pivot(({x},0,0.2))')
  return '\n'.join(L)+'\n'

# ---------------- cane: a scruffy, friendly Palermo stray. Faces +x. Nodes: tail, head, leg_fl/fr/bl/br
def cane():
  F=M('fur',(0.78,0.6,0.38),0.95); W=M('furw',(0.95,0.9,0.82),0.95); DK=M('furdk',(0.25,0.17,0.1),0.95)
  L=[COMMON,'smooth(45)']
  L.append(f'_torso = loft([ell(-0.3,0.09,0.1), ell(-0.24,0.13,0.14), ell(-0.05,0.14,0.15), ell(0.15,0.15,0.17), ell(0.27,0.12,0.14), ell(0.32,0.07,0.09)], segs=18) | rot(0,90,0) | move(0,0,0.35) | {F}')
  L.append(f'_chest = sphere(0.13, segs=16) | scale(1.1,0.95,1.1) | move(0.2,0,0.29) | {W}')
  L.append(f'_belly = sphere(0.13, segs=16) | scale(1.8,0.85,0.55) | move(-0.03,0,0.26) | {W}')
  L.append(f'_patch = sphere(0.1, segs=20) | scale(1.4,1.12,0.5) | move(-0.1,0,0.46) | {DK}')
  L.append('body = _torso | add(_chest) | add(_belly) | add(_patch)')
  # head: round skull, snout, big floppy ears, kind eyes, tongue out
  L.append(f'''head = sphere(0.11, segs=18) | scale(1.05,1,0.95) | move(0.38,0,0.55) | {F} | add(loft([ell(0.0,0.07,0.065), ell(0.08,0.06,0.055), ell(0.13,0.045,0.04)], segs=16) | rot(0,90,0) | move(0.44,0,0.515) | {W}) | add(sphere(0.028, segs=14) | scale(1.2,1,0.9) | move(0.575,0,0.53) | {M("nose",(0.05,0.04,0.04),0.25)}) | add([sphere(0.02, segs=12, at=(0.47,s*0.05,0.59)) for s in [-1,1]] | {M("eye",(0.1,0.06,0.03),0.15)}) | add([sphere(0.007, segs=8, at=(0.488,s*0.052,0.598)) for s in [-1,1]] | {M("glint",(1,1,1),0.1)}) | add([sphere(0.06, segs=16) | scale(0.35,1,1.5) | rot(s*25,0,0) | move(0.34,s*0.11,0.53) for s in [-1,1]] | {DK}) | add(box(0.06,0.035,0.012) | bevel(all,0.012,segs=2) | rot(0,35,0) | move(0.54,0,0.47) | {M("tongue",(0.95,0.4,0.45),0.4)}) | add(sphere(0.09, segs=16) | scale(0.6,1.1,0.8) | move(0.33,0,0.46) | {F}) | pivot((0.3,0,0.48))''')
  L.append(f'tail = tube([(-0.3,0,0.41),(-0.4,0,0.53),(-0.43,0,0.65),(-0.4,0,0.73)], r=0.03) | {F} | add(sphere(0.035, segs=12, at=(-0.4,0,0.73)) | {W}) | pivot((-0.3,0,0.41))')
  for n,x,s in [('leg_fl',0.2,1),('leg_fr',0.2,-1),('leg_bl',-0.2,1),('leg_br',-0.2,-1)]:
    L.append(f'''{n} = cone(0.035,0.045,0.29, z0=0.04) | move({x},{s}*0.08,0) | {F if x<0 else W} | add(sphere(0.045, segs=12) | scale(1.3,1,0.6) | move({x+0.02},{s}*0.08,0.03) | {W}) | pivot(({x},{s}*0.08,0.33))''')
  return '\n'.join(L)+'\n'

# ---------------- Piaggio Ape: three wheels, tiny cab, a bed full of lemons and oranges. Faces +x. Size like the other cars (L ~1.3)
def ape():
  P=M('paint',(0.2,0.45,0.75),0.3,0.3); W=M('wood',(0.55,0.38,0.2),0.8)
  L=['smooth(30)']
  L.append(f'_cab = loft([(0.12,[(0.1,-0.27),(0.62,-0.27),(0.62,0.27),(0.1,0.27)]), (0.5,[(0.1,-0.28),(0.66,-0.26),(0.66,0.26),(0.1,0.28)]), (0.88,[(0.12,-0.26),(0.52,-0.24),(0.52,0.24),(0.12,0.26)])], segs=4) | bevel(all,0.05,segs=2) | {P}')
  L.append(f'_wind = box(0.03,0.4,0.3) | rot(0,-20,0) | move(0.605,0,0.7) | {GL}')
  L.append(f'_side = [box(0.26,0.01,0.22, at=(0.36,s*0.283,0.64)) for s in [-1,1]] | {GL}')
  L.append(f'_hl = box(0.03,0.12,0.08, at=(0.665,0,0.42)) | {HL}')
  L.append(f'_bed = box(0.78,0.6,0.06, at=(-0.32,0,0.3)) | {W} | add([box(0.78,0.02,0.2, at=(-0.32,s*0.3,0.42)) for s in [-1,1]] | {W}) | add(box(0.02,0.6,0.2, at=(-0.71,0,0.42)) | {W})')
  fr=[]
  import math
  k=0
  for i in range(6):
    for j in range(4):
      x=-0.62+i*0.11+(j%2)*0.05; y=-0.21+j*0.14; z=0.4+((i*7+j*3)%3)*0.035
      fr.append(f'sphere(0.06, segs=14, at=({x:.3f},{y:.3f},{z:.3f})) | scale(1,1,1)')
  L.append('_lemons = ['+', '.join(fr[::2])+f'] | {M("lemon",(0.98,0.85,0.15),0.45)}')
  L.append('_orang = ['+', '.join(fr[1::2])+f'] | {M("orange",(0.98,0.5,0.08),0.45)}')
  L.append(f'_leaves = [box(0.08,0.04,0.01, at=(-0.6+i*0.13,0.05*(i%3-1),0.49)) | rot(0,0,i*40) for i in range(6)] | {M("leaf",(0.15,0.45,0.15),0.6)}')
  L.append(f'_sign = box(0.01,0.5,0.14, at=(-0.73,0,0.62)) | {M("signb",(0.98,0.96,0.88),0.6)} | add(text3d("LIMUNI", height=0.08, depth=0.01) | rot(90,0,-90) | move(-0.74,0,0.6) | {M("ink",(0.8,0.1,0.1),0.6)})')
  L.append(f'_pole = [tube([(-0.71,s*0.24,0.44),(-0.71,s*0.24,0.7)], r=0.01) for s in [-1,1]] | {BK}')
  L.append(f'_bump = box(0.05,0.5,0.05, at=(0.67,0,0.2)) | {BK}')
  L.append('body = _cab | add(_wind) | add(_side) | add(_hl) | add(_bed) | add(_lemons) | add(_orang) | add(_leaves) | add(_sign) | add(_pole) | add(_bump)')
  for n,x,y in [('wheel_f',0.5,0),('wheel_rl',-0.4,0.25),('wheel_rr',-0.4,-0.25)]:
    L.append(f'{n} = cyl(0.13,0.08, axis=y, segs=24, at=({x},{y},0.13)) | {TY} | add(cyl(0.08,0.085, axis=y, segs=16, at=({x},{y},0.13)) | {RIM}) | pivot(({x},{y},0.13))')
  return '\n'.join(L)+'\n'
for n,f in [('motorino',motorino),('cane',cane),('ape',ape)]:
  open(f'{D}/{n}.sculta','w').write(f())
