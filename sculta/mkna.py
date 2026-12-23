import math
f=lambda v:f'{v:.3f}'
def M(n,c,r=0.6,m=0.0,extra=''): return f'mat("{n}", color={c}, roughness={r}, metallic={m}{extra})'
# ================= San Francesco di Paola (faces +x, origin at facade centre on the ground) =================
STONE=M('piperno','(0.86,0.83,0.76)',0.7); WHITE=M('marble','(0.95,0.93,0.88)',0.45); PLAST=M('plaster','(0.93,0.88,0.78)',0.8)
LEAD=M('lead','(0.55,0.58,0.62)',0.45,0.6); DARK=M('dark','(0.12,0.1,0.09)',0.9); WOOD=M('wood','(0.3,0.17,0.08)',0.7)
L=['smooth(40)']
L.append(f'steps = [box(0.5,5.2,0.08, at=(0.25,0,0.04)), box(0.34,5.2,0.08, at=(0.17,0,0.12)), box(0.18,5.2,0.08, at=(0.09,0,0.2))] | {STONE}')
L.append(f'front = box(0.3,5.0,3.6, at=(-0.15,0,2.0)) | {PLAST}')
# six engaged Ionic columns with bases and volute capitals
cy=[-2.05,-1.23,-0.41,0.41,1.23,2.05]
cols=[];caps=[];
for y in cy:
  cols.append(f'cyl(0.16,2.9, segs=24, at=(0.05,{f(y)},1.75))')
  cols.append(f'cyl(0.2,0.12, segs=24, at=(0.05,{f(y)},0.3))')
  caps.append(f'box(0.42,0.42,0.06, at=(0.05,{f(y)},3.24))')
  caps.append(f'cyl(0.05,0.44, axis=y, segs=16, at=(0.2,{f(y)},3.17))')
  caps.append(f'cyl(0.05,0.44, axis=y, segs=16, at=(-0.1,{f(y)},3.17))')
L.append('columns = ['+', '.join(cols)+f'] | {WHITE}')
L.append('capitals = ['+', '.join(caps)+f'] | {WHITE}')
# flutes: thin dark grooves suggested by slim strips
fl=[]
for y in cy:
  for a in range(-60,61,30):
    fl.append(f'box(0.01,0.02,2.75, at=({f(0.05+0.161*math.cos(math.radians(a)))},{f(y+0.161*math.sin(math.radians(a)))},1.77))')
L.append('flutes = ['+', '.join(fl)+f'] | {M("marble_sh","(0.78,0.76,0.72)",0.5)}')
L.append(f'entab = [box(0.5,5.3,0.3, at=(0.05,0,3.42)), box(0.6,5.4,0.1, at=(0.07,0,3.62))] | {WHITE}')
L.append(f'frieze_txt = text3d("D.O.M. IN HONOREM", height=0.13, depth=0.02) | rot(90,0,90) | move(0.31,-1.05,3.36) | {M("bronze_txt","(0.5,0.4,0.2)",0.35,0.8)}')
ped=[(0,-2.7),(0,2.7),(1.1,0)]
pts=', '.join(f'({f(y)},{f(z)})' for z,y in [(3.67,-2.7),(3.67,2.7),(4.6,0)])
L.append(f'pediment = extrude2d([(-2.7,3.67),(2.7,3.67),(0,4.6)], -0.25, 0.3) | rot(90,0,90) | move(0,0,0) | {WHITE}')
L.append(f'tymp = extrude2d([(-2.3,3.75),(2.3,3.75),(0,4.45)], -0.2, 0.33) | rot(90,0,90) | {M("tymp","(0.86,0.8,0.7)",0.7)}')
# statues on the pediment: simple figures
st=[]
for y,z in [(0,4.62),(-2.6,3.7),(2.6,3.7)]:
  st.append(f'cyl(0.09,0.42, segs=16, at=(0.05,{f(y)},{f(z+0.21)}))')
  st.append(f'sphere(0.08, segs=16, at=(0.05,{f(y)},{f(z+0.5)}))')
L.append('statues = ['+', '.join(st)+f'] | {WHITE}')
# portal and niches
L.append(f'portal = box(0.06,0.9,1.5, at=(0.01,0,0.95)) | {WOOD}')
L.append(f'portal_fr = [box(0.08,1.1,0.12, at=(0.02,0,1.76)), box(0.08,0.12,1.5, at=(0.02,-0.51,0.95)), box(0.08,0.12,1.5, at=(0.02,0.51,0.95))] | {WHITE}')
L.append('niches = [box(0.04,0.5,0.9, at=(0.0,y,1.4)) for y in [-1.64,1.64]] | add([cyl(0.25,0.04, segs=24) | rot(0,90,0) | move(0.0,y,1.85) for y in [-1.64,1.64]]) | mat("niche", color=(0.55,0.52,0.47), roughness=0.95, metallic=0.0)')
L.append('nstat = [cyl(0.11,0.6, segs=16, at=(0.08,y,1.3)) for y in [-1.64,1.64]] | add([sphere(0.09, segs=16, at=(0.08,y,1.7)) for y in [-1.64,1.64]]) | add([box(0.16,0.3,0.06, at=(0.1,y,0.98)) for y in [-1.64,1.64]]) | '+WHITE)
# drum, dome, lantern behind
L.append(f'drum = cyl(1.25,1.0, segs=48, at=(-1.4,0,4.4)) | {PLAST}')
L.append('drum_pil = ['+', '.join(f'box(0.12,0.12,1.0) | move({f(-1.4+1.27*math.cos(2*math.pi*i/16))},{f(1.27*math.sin(2*math.pi*i/16))},4.4)' for i in range(16))+f'] | {WHITE}')
L.append('drum_win = ['+', '.join(f'box(0.1,0.24,0.5) | rot(0,0,{f(360*(i+.5)/16)}) | move({f(-1.4+1.24*math.cos(2*math.pi*(i+.5)/16))},{f(1.24*math.sin(2*math.pi*(i+.5)/16))},4.4)' for i in range(16))+f'] | {DARK}')
L.append(f'drum_c = cyl(1.36,0.1, segs=48, at=(-1.4,0,4.95)) | {WHITE}')
L.append(f'dome = revolve([(0,0)] + [(1.3*cos(pi/2*i/16), 1.3*1.05*sin(pi/2*i/16)) for i in range(17)], segs=48) | move(-1.4,0,4.98) | {LEAD}')
L.append('ribs = ['+', '.join(f'tube([' + ', '.join(f'({f(-1.4+1.31*math.cos(math.pi/2*k/8)*math.cos(2*math.pi*i/16))},{f(1.31*math.cos(math.pi/2*k/8)*math.sin(2*math.pi*i/16))},{f(4.98+1.365*math.sin(math.pi/2*k/8))})' for k in range(8)) + '], r=0.025)' for i in range(16))+f'] | {WHITE}')
L.append(f'lantern = [cyl(0.22,0.45, segs=24, at=(-1.4,0,6.55)), cone(0.26,0.02,0.4) | move(-1.4,0,6.95), sphere(0.07, segs=12, at=(-1.4,0,7.2))] | {PLAST}')
L.append(f'cross = [box(0.03,0.03,0.3, at=(-1.4,0,7.4)), box(0.03,0.16,0.03, at=(-1.4,0,7.45))] | {M("gold","(0.95,0.78,0.3)",0.3,0.9)}')
for nm,y in (('dome_s1',-2.0),('dome_s2',2.0)):
  L.append(f'{nm} = [cyl(0.45,0.4, segs=32, at=(-1.2,{y},3.85)), revolve([(0,0)] + [(0.47*cos(pi/2*i/10), 0.5*sin(pi/2*i/10)) for i in range(11)], segs=32) | move(-1.2,{y},4.05), cyl(0.07,0.2, at=(-1.2,{y},4.65))] | {LEAD}')
open('/tmp/sculta/m3/church.sculta','w').write('\n'.join(L)+'\n')

# ================= Castel dell'Ovo (origin at block centre (28,26.5); north face at y=+1.5) =================
TUFF=M('tuff','(0.78,0.66,0.48)',0.95); TUFF2=M('tuff_dk','(0.66,0.55,0.4)',0.95); PIP=M('piperno','(0.5,0.48,0.45)',0.8)
L=['smooth(40)']
# battered base (scarp) and walls around the whole block
L.append(f'scarp = loft([(0.0, [(-3.25,-1.75),(3.25,-1.75),(3.25,1.6),(-3.25,1.6)]), (0.9, [(-3.08,-1.58),(3.08,-1.58),(3.08,1.58),(-3.08,1.58)])], segs=8) | {TUFF2}')
L.append(f'walls = box(6.1,3.1,1.9, at=(0,0,1.8)) | {TUFF}')
L.append(f'string = box(6.25,3.25,0.08, at=(0,0,0.92)) | {PIP}')
# corbelled parapet with merlons
L.append(f'corbels = [box(6.3,3.3,0.18, at=(0,0,2.82))] | {TUFF2}')
mer=[]
for i in range(16):
  x=-3.05+i*0.4067
  mer.append(f'box(0.22,0.18,0.28, at=({f(x)},1.55,3.05))'); mer.append(f'box(0.22,0.18,0.28, at=({f(x)},-1.55,3.05))')
for i in range(8):
  y=-1.4+i*0.4
  mer.append(f'box(0.18,0.22,0.28, at=(3.05,{f(y)},3.05))'); mer.append(f'box(0.18,0.22,0.28, at=(-3.05,{f(y)},3.05))')
L.append('merlons = ['+', '.join(mer)+f'] | {TUFF}')
# Torre Maestra (tall square keep) and a round bastion
L.append(f'keep = box(1.4,1.3,1.6, at=(1.6,-0.2,3.7)) | {TUFF}')
L.append('keep_m = ['+', '.join(f'box(0.2,0.2,0.24, at=({f(0.95+i*0.43)},{f(sy*0.68-0.2)},4.62))' for i in range(4) for sy in (-1,1))+f'] | {TUFF}')
L.append(f'keep_c = box(1.55,1.45,0.14, at=(1.6,-0.2,4.45)) | {TUFF2}')
L.append(f'tower = [cyl(0.85,2.4, segs=40, at=(-2.4,1.0,1.2)), cyl(0.95,0.16, segs=40, at=(-2.4,1.0,2.48))] | {TUFF}')
L.append('tower_m = ['+', '.join(f'box(0.18,0.18,0.26) | move({f(-2.4+0.88*math.cos(2*math.pi*i/12))},{f(1.0+0.88*math.sin(2*math.pi*i/12))},2.69)' for i in range(12))+f'] | {TUFF}')
# slit windows
sl=[f'box(0.06,0.04,0.32, at=({f(x)},1.56,{f(z)}))' for x in (-1.6,-0.9,0.6,1.3,2.2) for z in (1.6,2.3)]
L.append('slits = ['+', '.join(sl)+f'] | {M("dark","(0.08,0.06,0.05)",0.95)}')
# gate at sculta x=-0.5 on the north face: piperno arch, wooden doors that open, warm light inside
gx=-0.5; gy=1.64
arc=', '.join(f'({f(gx+0.42*math.cos(math.pi*i/16))},{f(1.15+0.42*math.sin(math.pi*i/16))})' for i in range(17))
L.append(f'gate_fr = [box(0.16,0.2,1.15, at=({f(gx-0.5)},{f(gy)},0.62)), box(0.16,0.2,1.15, at=({f(gx+0.5)},{f(gy)},0.62)), arc_tube(center=({f(gx)},{f(gy)},1.15), rx=0.5, rz=0.5, start=0, end=180, r=0.08)] | {PIP}')
L.append(f'gate_key = box(0.14,0.22,0.2, at=({f(gx)},{f(gy)},1.66)) | {PIP}')
L.append(f'gate_bk = box(0.84,0.02,1.4, at=({f(gx)},{f(gy-0.06)},0.75)) | {M("dark","(0.08,0.06,0.05)",0.95)}')
L.append(f'glow_in = box(0.8,0.01,1.35, at=({f(gx)},{f(gy-0.04)},0.75)) | {M("glow","(1,0.85,0.5)",0.5,0.0,", emissive=(1.0,0.78,0.4), emissive_strength=3")}')
for side,sx in (('l',-1),('r',1)):
  hx=gx+sx*0.41; dc=hx-sx*0.205
  L.append(f'door_{side} = box(0.4,0.05,1.1, at=({f(dc)},{f(gy-0.02)},0.62)) | {WOOD} | add([box(0.36,0.06,0.03, at=({f(dc)},{f(gy-0.02)},{f(z)})) for z in [0.3,0.62,0.95]] | {M("iron","(0.12,0.12,0.13)",0.5,0.7)}) | pivot(({f(hx)},{f(gy-0.02)},0.07))')
# coat of arms over the gate and two torches
L.append(f'arms = box(0.36,0.05,0.42, at=({f(gx)},{f(gy+0.02)},2.05)) | {WHITE}')
L.append(f'torches = [box(0.07,0.07,0.16, at=({f(gx+sx*0.75)},{f(gy+0.12)},1.25)) for sx in [-1,1]] | {M("lamp","(1,0.8,0.4)",0.3,0.0,", emissive=(1,0.6,0.2), emissive_strength=3.5")}')
L.append(f'flag_pole = cyl(0.02,1.0, at=(1.6,-0.2,5.0)) | {M("iron","(0.12,0.12,0.13)",0.5,0.7)}')
L.append(f'flag = box(0.02,0.5,0.32, at=(1.6,0.05,5.32)) | {M("flag_blue","(0.25,0.6,0.95)",0.7)}')
open('/tmp/sculta/m3/castle.sculta','w').write('\n'.join(L)+'\n')
