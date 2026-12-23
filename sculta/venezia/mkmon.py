# Venezia monuments for Portici 2026 (Sculta). Local units = map cells; x east, y north (= -map y), z up.
# basilica : San Marco. origin = middle of the west facade (map 24,21), facade faces west (-x), body to x=4, y -2..2.
#            door_l/door_r/glow_in = the central portal, the exit.
# campanile: centred on its cell (map 20.5,23.5)
# ducale   : Palazzo Ducale. origin = SW corner (map 24,26): west facade on x=0 (y 0..3), south facade on y=0 (x 0..6)
# rialto   : centred (map 16,12.5), deck along y from -2.2 to 2.2, deck z = 0.75*cos(pi*y/4.4), walkway x -1..1, shops over the water
# ponte    : small brick bridge, centred, along y from -1.1 to 1.1, width 1, H 0.38
# accademia: wooden bridge, centred, along y -2.2..2.2, width 1, H 0.55
# colonne  : the columns of San Marco (lion, x=-1.4) and San Todaro (x=+1.4), origin map (22,26)
# sospiri  : Ponte dei Sospiri, centred on the rio (map 30.5,24), spans x -1..1
# orologio : Torre dell'Orologio, origin = middle of its south face (map 18.5,19), faces south (-y)
import os,math
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.85,m=0.0,e=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  return s+(f', emissive=({e[0]},{e[1]},{e[2]}))' if e else ')')
ISTRIA=M('istria',(0.93,0.91,0.86),0.6); MARBLE=M('marble',(0.88,0.84,0.78),0.4); PINK=M('pink',(0.92,0.72,0.66),0.8)
BRICK=M('brick',(0.62,0.3,0.2),0.95); BRICK2=M('brick2',(0.55,0.25,0.17),0.95); LEAD=M('lead',(0.5,0.53,0.55),0.5,0.4)
GOLD=M('gold',(1,0.78,0.3),0.25,1.0); MOSA=M('mosaic',(1,0.75,0.25),0.3,0.6,(0.55,0.35,0.05)); BLUE=M('mblue',(0.1,0.2,0.6),0.4,0.2,(0.02,0.05,0.2))
DARK=M('shadow',(0.08,0.07,0.07),0.95); BRONZE=M('bronze',(0.35,0.27,0.16),0.35,0.85); WOOD=M('door',(0.32,0.18,0.08),0.6)
GREEN=M('verdigris',(0.35,0.6,0.5),0.5,0.4); PORPH=M('porphyry',(0.55,0.2,0.2),0.4); IRON=M('iron',(0.1,0.1,0.11),0.5,0.6)
def W(name,L): open(f'{D}/{name}.sculta','w').write('smooth(30)\n'+'\n'.join(L)+'\n')
def grp(name,parts,mat):
  return f'{name} = ['+', '.join(parts)+f'] | {mat}'
def arch2d(w,h,n=10):
  # outline of a round-arched opening, base on y=0, centred on x=0 (2D for extrude2d)
  r=w/2;pts=[(-r,0),(r,0)]
  for i in range(n+1):
    a=math.pi*i/n;pts.append((round(r*math.cos(a),4),round(h-r+r*math.sin(a),4)))
  return pts
def ogee2d(w,h,n=6):
  # venetian gothic ogee arch outline
  r=w/2;pts=[(-r,0),(r,0),(r,h*0.62)]
  for i in range(1,n+1):
    t=i/n;pts.append((round(r*(1-t)*(1-0.3*math.sin(math.pi*t)),4),round(h*0.62+h*0.38*t,4)))
  for i in range(n-1,0,-1):
    t=i/n;pts.append((round(-r*(1-t)*(1-0.3*math.sin(math.pi*t)),4),round(h*0.62+h*0.38*t,4)))
  pts.append((-r,h*0.62));return pts
def P(pts): return '['+','.join(f'({x},{y})' for x,y in pts)+']'

# ---------------- Basilica di San Marco
def basilica():
  L=[]
  L.append(f'_body = box(4.0,4.0,2.4, at=(2.0,0,1.2)) | {BRICK}')
  L.append(f'_front = box(0.5,4.2,1.9, at=(0.05,0,0.95)) | {MARBLE}')
  # five portals: recessed round arches with golden mosaic lunettes, the central one bigger (it is the door)
  por=[];lun=[];cols=[]
  for y,w,h in [(-1.62,0.62,1.3),(-0.86,0.62,1.3),(0,1.15,1.7),(0.86,0.62,1.3),(1.62,0.62,1.3)]:
    por.append(f'extrude2d({P(arch2d(w,h))}, z0=0, z1=0.36) | rot(90,0,90) | move(-0.21,{y},0)')
    lun.append(f'extrude2d({P(arch2d(w*0.82,h*0.5))}, z0=0, z1=0.02) | rot(90,0,90) | move(-0.235,{y},{h*0.48})')
    for s in [-1,1]:
      for k in range(3): cols.append(f'cyl(0.03,{h*0.62}, segs=10, at=(-0.23+{k*0.06},{y+s*(w/2+0.04+k*0.025)},{h*0.31}))')
  L.append('_front2 = _front | cut(['+', '.join(por)+'])')
  L.append(grp('_lun',lun[:2]+lun[3:],MOSA))
  L.append(f'_mos = extrude2d({P(arch2d(0.95,0.85))}, z0=0, z1=0.02) | rot(90,0,90) | move(-0.235,0,0.85) | {MOSA}')
  L.append(grp('_pcol',cols,PORPH))
  L.append(f'_portal = extrude2d({P(arch2d(1.15,1.7))}, z0=0, z1=0.05) | rot(90,0,90) | move(-0.2,0,0) | cut(extrude2d({P(arch2d(0.95,1.5))}, z0=-0.1, z1=0.2) | rot(90,0,90) | move(-0.25,0,0)) | {MARBLE}')
  L.append(f'_recess = box(0.04,1.2,1.75, at=(0.17,0,0.87)) | {DARK}')
  # upper terrace with balustrade and the four bronze horses (gilded), above the central portal
  L.append(f'_terr = box(0.7,4.3,0.08, at=(-0.05,0,1.94)) | {ISTRIA} | add([cyl(0.025,0.2, segs=8, at=(-0.36,-2.1+i*0.21,2.08)) for i in range(21)] | {ISTRIA}) | add(box(0.06,4.3,0.04, at=(-0.36,0,2.2)) | {ISTRIA})')
  horses=[]
  for i,y in enumerate([-0.42,-0.14,0.14,0.42]):
    horses+=[f'sphere(0.11, segs=14) | scale(1.8,0.7,0.8) | move(-0.2,{y},2.2)',f'sphere(0.06, segs=12) | scale(1.4,0.7,0.9) | move(-0.42,{y},2.38) | rot(0,0,0)',
             f'tube([(-0.32,{y},2.25),(-0.38,{y},2.34)], r=0.045)']+[f'cyl(0.02,0.14, segs=8, at=({x},{y+d},2.06))' for x in [-0.33,-0.07] for d in [-0.03,0.03]]
    horses.append(f'tube([(-0.36,{y},2.12),(-0.44,{y},2.2),(-0.42,{y},2.12)], r=0.018)')
  L.append(grp('_horses',horses,GOLD))
  # the upper facade: five ogee lunettes with gold mosaics, crowned by gothic pinnacles and statues
  up=[];upm=[];pin=[]
  for y,w,h in [(-1.62,0.7,1.2),(-0.86,0.7,1.2),(0,1.1,1.55),(0.86,0.7,1.2),(1.62,0.7,1.2)]:
    up.append(f'extrude2d({P(ogee2d(w,h))}, z0=0, z1=0.2) | rot(90,0,90) | move(0.05,{y},1.95)')
    upm.append(f'extrude2d({P(arch2d(w*0.8,h*0.6))}, z0=0, z1=0.02) | rot(90,0,90) | move(-0.065,{y},1.99)')
    pin.append(f'cone(0.05,0.0,0.32, segs=8, z0={1.95+h}) | move(0.05,{y},0)')
    pin.append(f'sphere(0.045, segs=10, at=(0.05,{y},{1.95+h+0.34}))')
  for y in [-2.05,-1.25,-0.48,0.48,1.25,2.05]:
    pin.append(f'box(0.12,0.12,0.25, at=(0.0,{y},{2.15}))');pin.append(f'cone(0.07,0.0,0.45, segs=8, z0=2.27) | move(0.0,{y},0)')
  L.append(grp('_up',up,MARBLE));L.append(grp('_upm',upm,MOSA));L.append(grp('_pin',pin,ISTRIA))
  L.append(f'_lion = box(0.04,0.42,0.28, at=(-0.06,0,3.12)) | {BLUE} | add([sphere(0.015, segs=6, at=(-0.085,-0.18+i*0.06,3.12+0.1*sin(i))) for i in range(7)] | {GOLD}) | add(sphere(0.07, segs=12) | scale(1.4,1,0.8) | move(-0.09,0,3.08) | {GOLD})')
  # five domes on drums, lead covered, onion lanterns with gilded crosses
  domes=[];lant=[]
  for x,y,r in [(2.0,0,0.95),(0.9,0,0.7),(3.1,0,0.7),(2.0,-1.2,0.7),(2.0,1.2,0.7)]:
    domes.append(f'cyl({r*0.85},0.35, segs=28, at=({x},{y},{2.57}))')
    domes.append(f'sphere({r}, segs=28) | scale(1,1,1.15) | move({x},{y},{2.74}) | cut(box(3,3,2, at=({x},{y},1.74)))')
    lant+= [f'sphere({r*0.22}, segs=14) | scale(1,1,1.4) | move({x},{y},{2.74+r*1.15+0.1})',f'cone({r*0.12},0,{r*0.35}, segs=10, z0={2.74+r*1.15+0.22}) | move({x},{y},0)',
            f'box(0.02,0.02,0.22, at=({x},{y},{2.74+r*1.15+0.62}))',f'box(0.02,0.12,0.02, at=({x},{y},{2.74+r*1.15+0.66}))']
  L.append(grp('_domes',domes,LEAD));L.append(grp('_lant',lant,GOLD))
  # the central door, the exit: two leaves of bronze and a warm glow inside
  L.append(f'door_l = box(0.04,0.46,1.25, at=(0.12,0.23,0.63)) | {BRONZE} | add([box(0.02,0.38,0.02, at=(0.095,0.23,0.2+k*0.27)) for k in range(5)] | {GOLD}) | pivot((0.12,0.0,0.6)) | move(0,-0.46,0)')
  L.append(f'door_r = box(0.04,0.46,1.25, at=(0.12,-0.23,0.63)) | {BRONZE} | add([box(0.02,0.38,0.02, at=(0.095,-0.23,0.2+k*0.27)) for k in range(5)] | {GOLD}) | pivot((0.12,0.0,0.6)) | move(0,0.46,0)')
  L.append(f'glow_in = box(0.02,0.96,1.4, at=(0.145,0,0.7)) | {M("glow",(1,0.8,0.4),0.5,0,(1,0.7,0.3))}')
  L.append('basilica = _body | add(_front2) | add(_lun) | add(_mos) | add(_pcol) | add(_portal) | add(_recess) | add(_terr) | add(_horses) | add(_up) | add(_upm) | add(_pin) | add(_lion) | add(_domes) | add(_lant)')
  W('basilica',L)

# ---------------- Campanile
def campanile():
  L=[]
  L.append(f'_shaft = box(0.92,0.92,5.6, at=(0,0,2.8)) | {BRICK}')
  L.append('_pil = ['+', '.join(f'box(0.08,0.2,5.5, at=({sx*0.46},{k*0.3},2.75))' for sx in[-1,1] for k in[-1,0,1])+', '+', '.join(f'box(0.2,0.08,5.5, at=({k*0.3},{sy*0.46},2.75))' for sy in[-1,1] for k in[-1,0,1])+f'] | {BRICK2}')
  L.append(f'_base = box(1.0,1.0,0.25, at=(0,0,0.125)) | {ISTRIA}')
  L.append(f'_cell = box(0.98,0.98,0.08, at=(0,0,5.64)) | {ISTRIA} | add(box(0.98,0.98,0.08, at=(0,0,6.56)) | {ISTRIA}) | add([cyl(0.05,0.84, segs=12, at=(x,y,6.1)) for (x,y) in [(-0.45,-0.45),(0.45,-0.45),(-0.45,0.45),(0.45,0.45),(-0.15,-0.47),(0.15,-0.47),(-0.15,0.47),(0.15,0.47),(-0.47,-0.15),(-0.47,0.15),(0.47,-0.15),(0.47,0.15)]] | {ISTRIA})')
  L.append(f'_bells = [sphere(0.12, segs=14) | scale(1,1,1.2) | move(x,y,6.15) for (x,y) in [(-0.15,0),(0.15,0)]] | {BRONZE}')
  L.append(f'_attic = box(0.9,0.9,0.75, at=(0,0,6.98)) | {BRICK} | add([box(0.02,0.3,0.4, at=(s*0.455,0,6.98)) for s in [-1,1]] | {MOSA}) | add([box(0.3,0.02,0.4, at=(0,s*0.455,6.98)) for s in [-1,1]] | {MOSA}) | add(box(0.96,0.96,0.06, at=(0,0,7.38)) | {ISTRIA})')
  L.append(f'_spire = cone(0.62,0.02,1.9, segs=4, z0=7.4) | rot(0,0,45) | {GREEN}')
  L.append(f'_angel = sphere(0.06, segs=10) | scale(1,1,1.8) | move(0,0,9.42) | {GOLD} | add(cyl(0.025,0.18, at=(0,0,9.3)) | {GOLD}) | add([box(0.02,0.18,0.08) | rot(30*s,0,0) | move(-0.03,s*0.09,9.5) for s in [-1,1]] | {GOLD}) | add(sphere(0.035, segs=8, at=(0,0,9.58)) | {GOLD})')
  L.append(f'_logg = box(0.9,0.35,0.75, at=(0,0.62,0.38)) | {M("loggetta",(0.85,0.65,0.6),0.5)} | add([extrude2d({P(arch2d(0.18,0.45))}, z0=0, z1=0.02) | rot(90,0,0) | move(x,0.81,0.06) for x in [-0.27,0,0.27]] | {DARK})')
  L.append('campanile = _shaft | add(_pil) | add(_base) | add(_cell) | add(_bells) | add(_attic) | add(_spire) | add(_angel) | add(_logg)')
  W('campanile',L)

# ---------------- Palazzo Ducale
def ducale():
  L=[]
  # two facades: west (x=0, y 0..3) and south (y=0, x 0..6); hollow block behind
  L.append(f'_core = box(6.0,3.0,3.0, at=(3.0,1.5,1.5)) | {PINK}')
  # ground floor: short fat columns and pointed arches (relief, it is not walkable)
  ar=[];ar2=[];quat=[];win=[]
  def onW(u,z,h,w): return (0,u)      # west face, along y
  for face in ['s','w']:
    n=12 if face=='s' else 6
    span=6.0 if face=='s' else 3.0
    for i in range(n):
      u=(i+0.5)*span/n
      if face=='s': pos=f'move({u},-0.02,0)';rot='rot(90,0,0)';pos2=f'move({u},-0.05,0)'
      else: pos=f'move(-0.02,{u},0)';rot='rot(90,0,90)';pos2=f'move(-0.05,{u},0)'
      ar.append(f'extrude2d({P(ogee2d(span/n*0.78,0.95))}, z0=-0.03, z1=0.03) | {rot} | {pos}')
      ar2.append(f'extrude2d({P(ogee2d(span/n*0.39,0.62))}, z0=-0.03, z1=0.03) | {rot} | {pos.replace("move(","move(").replace(",0)",",1.08)")}')
      ar2.append(f'extrude2d({P(ogee2d(span/n*0.39,0.62))}, z0=-0.03, z1=0.03) | {rot} | {(f"move({u-span/n/4},-0.02,1.08)" if face=="s" else f"move(-0.02,{u-span/n/4},1.08)")}') if False else None
      quat.append(f'cyl(0.07,0.03, segs=12, axis={"y" if face=="s" else "x"}, at=({u if face=="s" else -0.03},{-0.03 if face=="s" else u},1.82))')
    for i in range(4 if face=='w' else 7):
      u=(i+0.5)*span/(4 if face=='w' else 7)
      win.append(f'extrude2d({P(ogee2d(0.34,0.62))}, z0=-0.04, z1=0.04) | {"rot(90,0,0)" if face=="s" else "rot(90,0,90)"} | {f"move({u},-0.02,2.15)" if face=="s" else f"move(-0.02,{u},2.15)"}')
  L.append(grp('_arch',ar,DARK)); L.append(grp('_logg',[a for a in ar2 if a],DARK)); L.append(grp('_quat',quat,DARK)); L.append(grp('_win',win,DARK))
  # white bands, columns of the two arcades and the lozenge pattern of the upper wall
  L.append(f'_band = box(6.1,0.12,0.12, at=(3.0,-0.03,1.0)) | add(box(0.12,3.0,0.12, at=(-0.03,1.5,1.0))) | add(box(6.1,0.14,0.1, at=(3.0,-0.03,1.9))) | add(box(0.14,3.0,0.1, at=(-0.03,1.5,1.9))) | {ISTRIA}')
  cols=[f'cyl(0.09,0.75, segs=14, at=({(i)*0.5},-0.0,0.38))' for i in range(13)]+[f'cyl(0.09,0.75, segs=14, at=(0,{i*0.5},0.38))' for i in range(1,7)]
  cols+=[f'cyl(0.04,0.75, segs=10, at=({i*0.25},-0.0,1.45))' for i in range(25)]+[f'cyl(0.04,0.75, segs=10, at=(0,{i*0.25},1.45))' for i in range(1,13)]
  L.append(grp('_cols',cols,ISTRIA))
  loz=[]
  for r in range(4):
    for i in range(23):
      x=0.15+i*0.26+(0.13 if r%2 else 0);z=2.05+r*0.24
      if x<6: loz.append(f'box(0.09,0.02,0.09) | rot(0,45,0) | move({x:.3f},-0.012,{z:.3f})')
    for i in range(11):
      y=0.15+i*0.26+(0.13 if r%2 else 0);z=2.05+r*0.24
      if y<3: loz.append(f'box(0.02,0.09,0.09) | rot(45,0,0) | move(-0.012,{y:.3f},{z:.3f})')
  L.append(grp('_loz',loz,M('rose',(0.98,0.9,0.86),0.7)))
  # crenellation: white merli along both roof edges, then the lead roof
  mer=[f'extrude2d([(-0.08,0),(0.08,0),(0.08,0.12),(0,0.22),(-0.08,0.12)], z0=-0.02, z1=0.02) | rot(90,0,0) | move({0.1+i*0.25},0,3.0)' for i in range(24)]
  mer+=[f'extrude2d([(-0.08,0),(0.08,0),(0.08,0.12),(0,0.22),(-0.08,0.12)], z0=-0.02, z1=0.02) | rot(90,0,90) | move(0,{0.1+i*0.25},3.0)' for i in range(12)]
  L.append(grp('_mer',mer,ISTRIA))
  L.append(f'_roof = extrude2d([(-0.05,0),(6.05,0),(6.05,3.05),(-0.05,3.05)], z0=3.0, z1=3.05) | {LEAD} | add(box(5.6,2.5,0.5, at=(3.1,1.6,3.25)) | {LEAD})')
  L.append(f'_balc = box(0.3,0.9,0.5, at=(-0.12,1.5,2.4)) | {ISTRIA} | add(box(0.06,0.6,0.8, at=(-0.2,1.5,2.75)) | {MARBLE}) | add(box(0.3,0.9,0.5, at=(3.0,-0.12,2.4)) | {ISTRIA})')
  L.append('ducale = _core | add(_arch) | add(_logg) | add(_quat) | add(_win) | add(_band) | add(_cols) | add(_loz) | add(_mer) | add(_roof) | add(_balc)')
  W('ducale',L)

# ---------------- bridges
def deck_pts(L_,H,n=16):
  return [(-L_/2+L_*i/n, H*math.cos(math.pi*(-L_/2+L_*i/n)/L_)) for i in range(n+1)]
def bridge(name,L_,H,Wd,mat_deck,mat_side,kind):
  P_=deck_pts(L_,H)
  L=[]
  # deck slab: polygon in (y,z) extruded along x
  top=[(y,z+0.0) for y,z in P_];bot=[(y,max(-0.45,z-0.14-(0.05 if kind!='wood' else 0))) for y,z in reversed(P_)]
  poly=[(y,z) for y,z in top]+bot
  L.append(f'_deck = extrude2d({P(poly)}, z0={-Wd/2}, z1={Wd/2}) | rot(90,0,90) | {mat_deck}')
  if kind=='wood':
    # wooden truss: two curved beams under the deck and posts with a handrail
    beams=[]
    for x in [-Wd/2+0.06,Wd/2-0.06]:
      beams.append('tube(['+','.join(f'({x},{y:.3f},{z-0.3:.3f})' for y,z in P_[2:-2])+'], r=0.04)')
      for y,z in P_[1:-1:2]: beams.append(f'box(0.05,0.05,0.42, at=({x},{y:.3f},{z+0.21:.3f}))')
      beams.append('tube(['+','.join(f'({x},{y:.3f},{z+0.42:.3f})' for y,z in P_[1:-1])+'], r=0.03)')
      for y,z in P_[3:-3:2]: beams.append(f'tube([({x},{y:.3f},{z-0.3:.3f}),({x},{y+0.27:.3f},{z-0.02:.3f})], r=0.02)')
    L.append(grp('_truss',beams,M('wood',(0.45,0.3,0.18),0.8)))
    for y in [-L_/2+0.25,L_/2-0.25]:
      L.append(f'_pier{"a" if y<0 else "b"} = box({Wd+0.1},0.3,0.7, at=(0,{y},-0.25)) | {ISTRIA}')
    L.append(f'{name} = _deck | add(_truss) | add(_piera) | add(_pierb)')
  else:
    # brick arch body with white istrian stone edges and steps, low parapets with a stone cap
    arch=[(y,z-0.12) for y,z in P_]+[(L_/2-0.05,-0.6),(L_*0.3,-0.6)]+[(L_*0.3*math.cos(math.pi*i/10),-0.6+(H*0.85)*math.sin(math.pi*i/10)) for i in range(1,10)]+[(-L_*0.3,-0.6),(-L_/2+0.05,-0.6)]
    L.append(f'_body = extrude2d({P(arch)}, z0={-Wd/2+0.03}, z1={Wd/2-0.03}) | rot(90,0,90) | {mat_side}')
    steps=[f'box({Wd},0.04,0.025, at=(0,{y:.3f},{z+0.005:.3f}))' for y,z in P_[1:-1]]
    L.append(grp('_steps',steps,ISTRIA))
    par=[]
    for x in [-Wd/2+0.05,Wd/2-0.05]:
      for (y0,z0),(y1,z1) in zip(P_[1:-1],P_[2:-1]):
        ym=(y0+y1)/2;zm=(z0+z1)/2;ang=math.degrees(math.atan2(z1-z0,y1-y0));ln=math.hypot(y1-y0,z1-z0)+0.02
        par.append(f'box(0.08,{ln:.3f},0.26) | rot({ang:.2f},0,0) | move({x},{ym:.3f},{zm+0.13:.3f})')
    L.append(grp('_par',par,mat_side))
    cap=[]
    for x in [-Wd/2+0.05,Wd/2-0.05]:
      cap.append('tube(['+','.join(f'({x},{y:.3f},{z+0.27:.3f})' for y,z in P_[1:-1])+'], r=0.05)')
    L.append(grp('_cap',cap,ISTRIA))
    L.append(f'_ring = [extrude2d({P([(L_*0.3*math.cos(math.pi*i/10)*1.06,-0.6+(H*0.85)*math.sin(math.pi*i/10)*1.06+0.0) for i in range(11)]+[(-L_*0.3,-0.6)])}, z0=0, z1=0.03) | rot(90,0,90) | move(s*{Wd/2-0.02},0,0) for s in [-1,1]] | {ISTRIA}')
    L.append(f'{name} = _body | add(_deck) | add(_steps) | add(_par) | add(_cap)')
  W(name,L)

def rialto():
  L_=4.4;H=0.75;Wd=2.0;P_=deck_pts(L_,H,20)
  L=[]
  top=[(y,z) for y,z in P_];bot=[(y,z-0.2) for y,z in reversed(P_)]
  L.append(f'_deck = extrude2d({P(top+bot)}, z0={-Wd/2-0.62}, z1={Wd/2+0.62}) | rot(90,0,90) | {ISTRIA}')
  # the single great arch
  arch=[(y,z-0.15) for y,z in P_]+[(L_/2,-0.6)]+[(2.05*math.cos(math.pi*i/14),-0.6+1.05*math.sin(math.pi*i/14)) for i in range(1,14)]+[(-L_/2,-0.6)]
  L.append(f'_arch = extrude2d({P(arch)}, z0={-Wd/2-0.6}, z1={Wd/2+0.6}) | rot(90,0,90) | {ISTRIA}')
  # an arched band around the opening, not a full half-disc: that one shut the arch like a wall and gondolas went through it
  band=[(2.12*math.cos(math.pi*i/14),-0.6+1.12*math.sin(math.pi*i/14)) for i in range(15)]+[(2.05*math.cos(math.pi*i/14),-0.6+1.05*math.sin(math.pi*i/14)) for i in range(14,-1,-1)]
  L.append(f'_ring = [extrude2d({P(band)}, z0=0, z1=0.04) | rot(90,0,90) | move(s*{Wd/2+0.62},0,0) for s in [-1,1]] | {MARBLE}')
  steps=[f'box({Wd},0.05,0.03, at=(0,{y:.3f},{z+0.01:.3f}))' for y,z in P_[1:-1]]
  L.append(grp('_steps',steps,M('step',(0.82,0.8,0.76),0.7)))
  # two rows of shops over the water, under lead roofs, with arches toward the central walkway
  shops=[];arcs=[];roofs=[]
  for s in [-1,1]:
    x=s*(Wd/2+0.3)
    for k in range(-3,4):
      if k==0: continue
      y=k*0.52;z=H*math.cos(math.pi*y/L_)
      shops.append(f'box(0.56,0.5,0.75, at=({x},{y},{z+0.375}))')
      arcs.append(f'extrude2d({P(arch2d(0.3,0.5))}, z0=0, z1=0.02) | rot(90,0,90) | move({x-s*0.29},{y},{z})')
      arcs.append(f'box(0.02,0.24,0.24, at=({x-s*0.291},{y},{z+0.62}))')
      roofs.append(f'extrude2d([(-0.32,0),(0.32,0),(0,0.18)], z0={y-0.26}, z1={y+0.26}) | rot(90,0,0) | rot(0,0,0) | move({x},0,{z+0.75})')
  L.append(grp('_shops',shops,ISTRIA)); L.append(grp('_arcs',arcs,M('shopin',(0.35,0.2,0.1),0.8,0,(0.35,0.18,0.05))))
  L.append(f'_roofs = [{", ".join(r.replace(" | rot(90,0,0) | rot(0,0,0)"," | rot(90,0,0) | rot(0,0,90)") if False else r for r in roofs)}] | {LEAD}')
  # the central portico at the crest: two arches and a pediment
  # the portico at the crest: open on all sides, columns, a lead roof and two pediments looking at the canal
  L.append(f'_crest = [cyl(0.07,1.15, segs=12, at=(sx*0.9,sy*0.32,{H+0.58})) for (sx,sy) in [(-1,-1),(-1,1),(1,-1),(1,1)]] | {ISTRIA} | add(box(2.1,0.8,0.18, at=(0,0,{H+1.24})) | {ISTRIA}) | add(extrude2d([(-0.42,0),(0.42,0),(0,0.32)], z0=-1.05, z1=1.05) | rot(90,0,90) | move(0,0,{H+1.33}) | {LEAD}) | add([extrude2d({P(arch2d(0.64,0.5))}, z0=0, z1=0.03) | rot(90,0,90) | move(s*1.05,0,{H+0.72}) | cut(extrude2d({P(arch2d(0.5,0.42))}, z0=-0.1, z1=0.1) | rot(90,0,90) | move(s*1.05,0,{H+0.72})) for s in [-1,1]] | {ISTRIA})')
  L.append(f'_rail = [box(0.1,{L_-0.4},0.3) | move(s*{Wd/2+0.6},0,0) for s in [-1,1]] | {ISTRIA}')
  L.append('rialto = _deck | add(_arch) | add(_ring) | add(_steps) | add(_shops) | add(_arcs) | add(_roofs) | add(_crest) | add(_rail)')
  W('rialto',L)

def colonne():
  L=[]
  for nm,x in [('leone',-1.4),('todaro',1.4)]:
    L.append(f'_{nm}c = cyl(0.17,3.6, segs=24, at=({x},0,2.0)) | {M("granite",(0.55,0.5,0.5),0.4)} | add(box(0.6,0.6,0.25, at=({x},0,0.12)) | {ISTRIA}) | add([box(0.5-k*0.08,0.5-k*0.08,0.1, at=({x},0,0.3+k*0.1)) for k in range(2)] | {ISTRIA}) | add(cone(0.18,0.3,0.25, z0=3.8) | move({x},0,0) | {ISTRIA}) | add(box(0.55,0.55,0.08, at=({x},0,4.08)) | {ISTRIA})')
  # the winged lion of St Mark, bronze, with an open book
  L.append(f'_lion = sphere(0.18, segs=18) | scale(1.7,0.75,0.8) | move(-1.4,0,4.32) | add(sphere(0.12, segs=16) | scale(1,1,1.05) | move(-1.13,0,4.48)) | add(sphere(0.15, segs=14) | scale(0.8,1.1,1.1) | move(-1.2,0,4.42)) | add([cyl(0.04,0.2, segs=8, at=(x,y,4.18)) for (x,y) in [(-1.6,-0.06),(-1.6,0.06),(-1.2,-0.06),(-1.2,0.06)]]) | add([extrude2d([(0,0),(0.35,0.05),(0.5,0.35),(0.3,0.25),(0.15,0.4),(0,0.2)], z0=-0.01, z1=0.01) | rot(90,0,0) | rot(0,-20,0) | move(-1.55,s*0.08,4.38) for s in [-1,1]]) | add(tube([(-1.7,0,4.3),(-1.82,0,4.5),(-1.78,0,4.62)], r=0.02)) | {BRONZE} | add(box(0.06,0.2,0.16) | rot(0,-20,0) | move(-1.05,0,4.3) | {M("book",(0.95,0.9,0.8),0.6)})')
  # San Todaro standing on his crocodile
  L.append(f'_tod = cone(0.1,0.14,0.42, z0=4.12) | move(1.4,0,0) | add(sphere(0.11, segs=12) | scale(1,0.8,1.2) | move(1.4,0,4.62)) | add(sphere(0.07, segs=12, at=(1.4,0,4.8))) | add(tube([(1.4,0.1,4.66),(1.45,0.25,4.9)], r=0.03)) | add(cyl(0.015,0.6, segs=6, at=(1.47,0.26,4.85))) | add(cyl(0.11,0.03, segs=14, axis=y, at=(1.38,-0.16,4.55))) | {MARBLE} | add(sphere(0.12, segs=12) | scale(2.4,0.55,0.4) | move(1.4,0.05,4.16) | {M("croc",(0.5,0.55,0.45),0.6)})')
  L.append('colonne = _leonec | add(_todaroc) | add(_lion) | add(_tod)')
  W('colonne',L)

def sospiri():
  L=[]
  prof=[(-1.0,2.05),(1.0,2.05),(1.0,1.0)]+[(round(math.cos(math.pi*i/12),3),round(1.0+0.32*math.sin(math.pi*i/12),3)) for i in range(1,12)]+[(-1.0,1.0)]
  L.append(f'_bridge = extrude2d({P(prof)}, z0=-0.31, z1=0.31) | rot(90,0,0) | {ISTRIA}')
  ring=[(round(1.0*math.cos(math.pi*i/12),3),round(1.0+0.32*math.sin(math.pi*i/12),3)) for i in range(13)]+[(round(0.88*math.cos(math.pi*i/12),3),round(1.12+0.26*math.sin(math.pi*i/12),3)) for i in range(12,-1,-1)]
  L.append(f'_sb = [extrude2d({P(ring)}, z0=0, z1=0.03) | rot(90,0,0) | move(0,s*0.33,0) for s in [-1,1]] | {MARBLE} | add([box(0.08,0.66,0.9, at=(x,0,1.55)) for x in [-0.98,0.98]] | {MARBLE})')
  bars=', '.join(f'box(0.015,0.05,0.2, at=({x+d},{s*0.32},1.72))' for x in [-0.35,0.35] for d in [-0.06,0,0.06] for s in [-1,1])
  L.append(f'_win = [box(0.2,0.04,0.2, at=(x,s*0.32,1.72)) for (x,s) in [(-0.35,-1),(-0.35,1),(0.35,-1),(0.35,1)]] | {DARK} | add([{bars}] | {IRON})')
  L.append(f'_top = extrude2d([(-1.0,0),(1.0,0),(0.8,0.2),(0,0.32),(-0.8,0.2)], z0=-0.33, z1=0.33) | rot(90,0,0) | move(0,0,2.05) | {ISTRIA} | add(sphere(0.06, segs=10, at=(0,0,2.42)) | {ISTRIA})')
  L.append('sospiri = _bridge | add(_sb) | add(_win) | add(_top)')
  W('sospiri',L)

def orologio():
  L=[]
  L.append(f'_tower = box(1.1,1.0,4.2, at=(0,0.5,2.1)) | {ISTRIA}')
  L.append(f'_arch = extrude2d({P(arch2d(0.6,1.0))}, z0=-0.02, z1=0.04) | rot(90,0,0) | move(0,0,0) | {DARK}')
  L.append(f'_clock = cyl(0.36,0.04, segs=32, axis=y, at=(0,-0.02,1.75)) | {BLUE} | add(torus(0.36,0.035, segs=32) | rot(90,0,0) | move(0,-0.03,1.75) | {GOLD}) | add([sphere(0.025, segs=8, at=(0.28*cos(i*pi/12),-0.04,1.75+0.28*sin(i*pi/12))) for i in range(24)] | {GOLD}) | add(sphere(0.06, segs=12, at=(0,-0.05,1.75)) | {GOLD}) | add(box(0.03,0.02,0.24, at=(0.08,-0.06,1.83)) | rot(0,-30,0) | {GOLD})')
  L.append(f'_mad = box(0.4,0.04,0.36, at=(0,-0.01,2.45)) | {BLUE} | add(sphere(0.08, segs=12) | scale(1,0.6,1.4) | move(0,-0.04,2.45) | {GOLD})')
  L.append(f'_lion = box(0.6,0.04,0.34, at=(0,-0.01,2.95)) | {BLUE} | add([sphere(0.02, segs=6, at=(-0.25+i*0.05,-0.04,3.08)) for i in range(11)] | {GOLD}) | add(sphere(0.08, segs=12) | scale(1.6,0.5,0.8) | move(0,-0.04,2.92) | {GOLD})')
  L.append(f'_terr = box(1.2,1.1,0.08, at=(0,0.5,4.24)) | {ISTRIA} | add(box(0.7,0.6,0.45, at=(0,0.5,4.5)) | {ISTRIA}) | add(sphere(0.25, segs=16) | scale(1,1,0.8) | move(0,0.5,4.95) | {BRONZE}) | add(cyl(0.02,0.4, at=(0,0.5,4.75)) | {IRON})')
  L.append(f'_mori = [cone(0.08,0.1,0.32, z0=4.28) | move(s*0.42,0.5,0) | add(sphere(0.07, segs=10, at=(s*0.42,0.5,4.68))) | add(tube([(s*0.42,0.5,4.55),(s*0.3,0.5,4.85)], r=0.025)) for s in [-1,1]] | {BRONZE}')
  L.append(f'_blue = box(1.02,0.02,4.0, at=(0,-0.005,2.1)) | cut(box(0.8,0.1,0.6, at=(0,0,1.75))) | {M("stone2",(0.85,0.83,0.78),0.6)}')
  L.append('orologio = _tower | add(_arch) | add(_clock) | add(_mad) | add(_lion) | add(_terr) | add(_mori)')
  W('orologio',L)

# ---------------- gondola (cell units: 4.2 long, bow towards +x, waterline z=0) and the rubber boot
def gondola():
  L=['def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])']
  BLACK=M('lacquer',(0.02,0.02,0.025),0.15,0.3)
  # hull: loft of half-ellipses along x; ends rise up like a banana, a bit asymmetric (wider on the left)
  secs=[]
  for i in range(15):
    t=i/14;x=-2.1+4.2*t;w=0.38*math.sin(math.pi*min(1,max(0.02,t)))**0.7+0.02;rise=-0.35*((2*t-1)**4);h=0.16
    secs.append(f'ell({x:.3f},{h},{w:.3f},{rise:.3f})')
  L.append(f'_hull = loft([{", ".join(secs)}]) | rot(0,90,0) | {BLACK}')
  L.append(f'_deck = box(2.4,0.6,0.02, at=(0.1,0.02,0.16)) | {M("deckw",(0.3,0.18,0.1),0.6)}')
  L.append(f'_seat = box(0.5,0.5,0.14, at=(-0.2,0.02,0.24)) | bevel(all,0.03,segs=2) | {M("velvet",(0.6,0.05,0.08),0.9)} | add(box(0.12,0.52,0.3, at=(-0.48,0.02,0.33)) | bevel(all,0.03,segs=2) | {M("velvet",(0.6,0.05,0.08),0.9)}) | add([cyl(0.02,0.24, segs=8, at=(-0.48,s*0.28,0.4)) for s in [-1,1]] | {GOLD})')
  L.append(f'_carpet = box(0.7,0.5,0.01, at=(0.45,0.02,0.175)) | {M("carpet",(0.55,0.08,0.1),0.95)}')
  # the ferro: steel prow blade with six teeth, and the stern risso
  L.append(f'_ferro = extrude2d([(0,0),(0.12,0.02),(0.18,0.3),(0.14,0.42),(0.04,0.46),(0.0,0.38),(0.05,0.3),(-0.02,0.24),(0.05,0.2),(-0.02,0.15),(0.05,0.11),(-0.02,0.06)], z0=-0.012, z1=0.012) | rot(90,0,0) | move(2.02,0,0.32) | {M("steel",(0.85,0.85,0.88),0.2,0.95)}')
  L.append(f'_risso = extrude2d([(0,0),(0.08,0.0),(0.06,0.1),(0.0,0.08)], z0=-0.01, z1=0.01) | rot(90,0,0) | move(-2.12,0,0.33) | {M("steel",(0.85,0.85,0.88),0.2,0.95)}')
  L.append(f'_horses = [sphere(0.04, segs=10) | scale(1,0.4,1.6) | move(0.05,s*0.33,0.27) for s in [-1,1]] | {GOLD}')
  L.append(f'_forc = extrude2d([(0,0),(0.06,0),(0.08,0.12),(0.03,0.18),(0.08,0.26),(0.02,0.3),(-0.02,0.2),(0.02,0.12),(-0.02,0.06)], z0=-0.025, z1=0.025) | rot(90,0,0) | move(-1.15,-0.3,0.16) | {M("walnut",(0.35,0.2,0.1),0.5)}')
  L.append(f'_stern = box(0.5,0.42,0.02, at=(-1.55,0,0.22)) | {M("deckw",(0.3,0.18,0.1),0.6)}')
  L.append('gondola = _hull | add(_deck) | add(_seat) | add(_carpet) | add(_ferro) | add(_risso) | add(_horses) | add(_forc) | add(_stern)')
  W('gondola',L)

def stivale():
  L=['def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])']
  Y=M('rubber',(1,0.78,0.05),0.25,0.0); BK=M('sole',(0.12,0.12,0.12),0.6)
  L.append(f'_shaft = loft([ell(0.08,0.1,0.085), ell(0.25,0.095,0.08), ell(0.42,0.1,0.085), ell(0.47,0.11,0.095)], segs=28) | cut(cyl(0.08,0.3, segs=24, at=(0,0,0.42))) | {Y}')
  L.append(f'_rim = torus(0.1,0.014, segs=28) | scale(1.08,0.92,1) | move(0,0,0.47) | {BK} | add(cyl(0.079,0.01, segs=24, at=(0,0,0.33)) | {M("inner",(0.15,0.12,0.05),0.8)})')
  L.append(f'_foot = loft([ell(0.0,0.1,0.085,0.07), ell(0.08,0.1,0.085,0.07), ell(0.14,0.085,0.08,0.03)], segs=28) | {Y} | add(sphere(0.085, segs=20) | scale(1.1,1,0.8) | move(0.15,0,0.07) | {Y})')
  L.append(f'_sole = box(0.36,0.18,0.03) | bevel(all,0.03,segs=2) | move(0.05,0,0.012) | {BK}')
  L.append(f'_lion = text3d("VE", height=0.06, depth=0.006) | rot(90,0,90) | move(0.1,0,0.3) | {M("red",(0.8,0.08,0.1),0.5)}')
  L.append('stivale = _shaft | add(_rim) | add(_foot) | add(_sole) | add(_lion)')
  W('stivale',L)

basilica();campanile();ducale();rialto();colonne();sospiri();orologio();gondola();stivale()
bridge('ponte',2.2,0.38,1.0,ISTRIA,BRICK,'brick')
bridge('accademia',4.4,0.55,1.0,M('planks',(0.5,0.34,0.2),0.85),None,'wood')
print('ok')
