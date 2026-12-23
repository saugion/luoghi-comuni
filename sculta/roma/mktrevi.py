# Fontana di Trevi for Portici 2026 (Sculta). Units = map cells. x east, y north, z up.
# Palace front at y=0 facing south (-y); the fountain spills towards -y into a basin 2 cells deep.
# Named nodes: water (basin surface), cascade (falling water) get animated materials in the game.
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
random.seed(7)
def M(n,c,r=0.85,m=0.0,e=None,a=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  if e: s+=f', emissive=({e[0]},{e[1]},{e[2]})'
  if a: s+=f', alpha={a}'
  return s+')'
TRAV=M('trav',(0.9,0.85,0.74)); TRAV2=M('trav2',(0.8,0.74,0.62)); MARB=M('marble',(0.95,0.94,0.9),0.5); ROCK=M('rock',(0.78,0.73,0.62),0.95)
WIN=M('window',(0.16,0.13,0.12),0.6); SHUT=M('shutter',(0.55,0.4,0.28),0.7); PAVE=M('pave',(0.36,0.33,0.3),0.95)
WAT=M('water',(0.25,0.62,0.7),0.05,0.1); CAS=M('cascade',(0.85,0.95,1.0),0.1,0.0)
L=['smooth(35)']
W=8.0; H=4.0
# palace block, slightly projecting central body
L.append(f'_pal = box({W},1.0,{H}, at=(0,0.5,{H/2})) | {TRAV}')
L.append(f'_cen = box(3.6,0.35,{H+0.05}, at=(0,-0.15,{(H+0.05)/2})) | {TRAV}')
L.append(f'_niche = cyl(0.72,1.0, axis=y, segs=32, at=(0,-0.3,2.6)) | add(box(1.44,1.0,1.7, at=(0,-0.3,1.75)))')
L.append(f'_pal = _pal | add(_cen) | cut(_niche)')
L.append(f'_nback = cyl(0.72,0.1, axis=y, segs=32, at=(0,0.2,2.6)) | add(box(1.44,0.1,1.7, at=(0,0.2,1.75))) | {TRAV2}')
L.append(f'_shellniche = [box(0.06,0.05,0.5) | rot(0,a,0) | move(0,0.2,2.6) | move(0.36*sin(a*pi/180),0,0.36*cos(a*pi/180)) for a in range(-80,81,20)] | {TRAV2}')
# columns: four in front of the central body, pilasters on the wings
cols=[-1.55,-0.95,0.95,1.55]
L.append(f'_cols = [cyl(0.13,2.3, segs=24, at=(x,-0.45,2.05)) for x in {cols}] | {TRAV}')
L.append(f'_caps = [box(0.36,0.36,0.2, at=(x,-0.45,3.3)) | bevel(all,0.04,segs=1) for x in {cols}] | {TRAV2}')
L.append(f'_bases = [box(0.34,0.34,0.12, at=(x,-0.45,0.96)) for x in {cols}] | {TRAV2}')
L.append(f'_ped = [box(0.4,0.42,0.12, at=(x,-0.42,0.84)) for x in {cols}] | {TRAV2}')
L.append(f'_pils = [box(0.22,0.06,2.4, at=(x,-0.03,2.1)) for x in [-3.85,-2.95,-2.05,2.05,2.95,3.85]] | {TRAV2}')
# entablature, attic with inscription and the papal arms on top
L.append(f'_ent = box({W+0.15},0.8,0.32, at=(0,-0.05,3.46)) | bevel(all,0.05,segs=1) | {TRAV2}')
L.append(f'_entc = box(3.9,0.4,0.32, at=(0,-0.47,3.46)) | bevel(all,0.04,segs=1) | {TRAV2}')
L.append(f'_attic = box(3.7,0.5,0.8, at=(0,-0.2,4.02)) | {TRAV}')
L.append(f'_insc = text3d("AQVA VIRGO", height=0.19, depth=0.03) | rot(90,0,0) | move(0,-0.46,4.0) | {M("ink",(0.25,0.22,0.18),0.9)}')
L.append(f'_arms = sphere(0.36, segs=20) | scale(1,0.3,1.2) | move(0,-0.25,4.65) | {MARB}')
L.append(f'_tiara = cone(0.14,0.04,0.32, segs=16) | move(0,-0.3,5.0) | {MARB}')
L.append(f'_fame = [sphere(0.16, segs=14) | scale(0.8,0.6,1.6) | rot(0,s*30,0) | move(s*0.55,-0.25,4.55) for s in [-1,1]] | {MARB}')
L.append(f'_bal = [box(1.95,0.5,0.28, at=(s*3.0,0.0,{H+0.14})) for s in [-1,1]] | {TRAV2}')
L.append('_balst = ['+', '.join(f'cyl(0.035,0.24, segs=8, at=({s*(2.15+k*0.18):.2f},-0.22,{H+0.14}))' for s in [-1,1] for k in range(10))+f'] | {TRAV}')
L.append(f'_tops = [sphere(0.11, segs=12) | scale(1,1,2.2) | move(x,-0.42,3.95) for x in {cols}] | {MARB}')
# windows on the wings: two floors, frames and shutters
wins=[(x,z) for x in [-3.4,-2.5,2.5,3.4] for z in [1.55,2.6]]
L.append(f'_wins = [box(0.4,0.1,0.62, at=(x,-0.01,z)) for (x,z) in {wins}] | {WIN}')
L.append(f'_wfr = [box(0.52,0.08,0.06, at=(x,-0.04,z+0.36)) for (x,z) in {wins}] + [box(0.5,0.12,0.05, at=(x,-0.05,z-0.33)) for (x,z) in {wins}] + [box(0.58,0.1,0.1, at=(x,-0.05,z+0.46)) | bevel(all,0.02,segs=1) for (x,z) in {wins}] | {TRAV2}')
L.append('_shut = ['+', '.join(f'box(0.16,0.04,0.6, at=({x+s*0.29:.2f},-0.06,{z}))' for (x,z) in wins for s in [-1,1])+f'] | {SHUT}')
# side niches with Abundance and Health, reliefs above
L.append(f'_snis = [cyl(0.22,0.4, axis=y, segs=20, at=(s*1.25,-0.25,1.9)) | add(box(0.44,0.4,0.6, at=(s*1.25,-0.25,1.6))) for s in [-1,1]]')
L.append(f'_pal = _pal | cut(_snis)')
def figure(x,y,z,s=1.0,arm=0):
  return (f'loft([ell(0,{0.1*s},{0.08*s}), ell({0.25*s},{0.09*s},{0.07*s}), ell({0.5*s},{0.1*s},{0.08*s}), ell({0.62*s},{0.06*s},{0.05*s})], segs=16) | move({x},{y},{z}) | add(sphere({0.06*s}, segs=14, at=({x},{y},{z+0.7*s}))) | add(cone({0.15*s},{0.09*s},{0.3*s}, segs=16) | move({x},{y},{z}))'
          + (f' | add(tube([({x+0.08*s},{y},{z+0.55*s}),({x+0.2*s},{y-0.05*s},{z+0.75*s}),({x+0.22*s},{y-0.05*s},{z+0.9*s})], r={0.025*s}))' if arm else ''))
L.insert(1,'def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/20)+dx, b*sin(2*pi*i/20)) for i in range(20)])')
L.append(f'_sstat = [{figure(-1.25,-0.22,1.32,0.9,1)}, {figure(1.25,-0.22,1.32,0.9,1)}] | {MARB}')
L.append(f'_rel = [box(0.7,0.06,0.42, at=(s*1.25,-0.36,2.85)) | bevel(all,0.03,segs=1) for s in [-1,1]] | {TRAV2}')
# Oceanus on his shell chariot, two sea horses with tritons
L.append(f'_ocea = loft([ell(0,0.18,0.14), ell(0.3,0.15,0.12), ell(0.6,0.17,0.13), ell(0.82,0.1,0.08)], segs=20) | move(0,-0.35,1.02) | {MARB}')
L.append(f'_drap = loft([ell(0,0.26,0.2), ell(0.35,0.2,0.16), ell(0.5,0.16,0.14)], segs=20) | move(0,-0.33,0.95) | {MARB}')
L.append(f'_ohead = sphere(0.1, segs=18, at=(0,-0.36,1.95)) | add(sphere(0.085, segs=14) | scale(1,0.9,1.1) | move(0,-0.42,1.88)) | {MARB}')
L.append(f'_oarm = tube([(0.15,-0.35,1.72),(0.32,-0.45,1.68),(0.4,-0.5,1.5)], r=0.045) | add(tube([(-0.15,-0.35,1.72),(-0.3,-0.4,1.85),(-0.35,-0.45,2.05)], r=0.045)) | add(cyl(0.02,0.6, segs=8, at=(0.4,-0.5,1.4))) | {MARB}')
L.append(f'_shell = sphere(0.55, segs=24) | scale(1,0.7,0.45) | cut(box(2,2,1, at=(0,0,0.5))) | rot(-15,0,0) | move(0,-0.55,0.98) | {MARB}')
L.append(f'_ribs = [box(0.04,0.5,0.03) | rot(0,0,a) | move(0.25*sin(a*pi/180),-0.55-0.25*cos(a*pi/180),0.97) for a in range(-60,61,20)] | {TRAV2}')
def horse(s):
  x=s*0.95; y=-1.05
  return (f'sphere(0.28, segs=18) | scale(1.4,0.8,0.8) | rot(0,-20,{s*-30}) | move({x},{y},0.85) | add(tube([({x-s*0.15},{y-0.12},0.95),({x-s*0.2},{y-0.3},1.25),({x-s*0.15},{y-0.38},1.4)], r=0.09)) | add(sphere(0.09, segs=12) | scale(1.6,0.8,0.8) | rot(0,25,{s*-60}) | move({x-s*0.12},{y-0.5},1.42))'
          + f' | add(tube([({x+s*0.1},{y-0.15},0.8),({x+s*0.05},{y-0.4},0.95),({x},{y-0.5},0.8)], r=0.045)) | add(tube([({x-s*0.1},{y-0.15},0.8),({x-s*0.2},{y-0.4},1.0),({x-s*0.25},{y-0.48},0.85)], r=0.045))'
          + f' | add(tube([({x+s*0.3},{y+0.05},0.85),({x+s*0.55},{y+0.15},0.7),({x+s*0.65},{y+0.05},0.95),({x+s*0.72},{y-0.05},1.1)], r=0.07))'
          + f' | add(sphere(0.12, segs=10) | scale(0.4,1,1.4) | move({x+s*0.75},{y-0.06},1.18)) | add(sphere(0.06, segs=10) | scale(1,1.2,0.5) | move({x-s*0.15},{y-0.28},1.44))')
L.append(f'_horses = [{horse(-1)}, {horse(1)}] | {MARB}')
L.append(f'_tritons = [{figure(-1.35,-0.85,0.75,0.75,1)}, {figure(1.35,-0.85,0.75,0.75,1)}] | {MARB}')
L.append(f'_horn = cone(0.04,0.0,0.25, segs=10) | rot(0,60,0) | move(1.5,-0.87,1.35) | {TRAV2}')
# scogliera: the rocks the whole thing grows out of
rocks=[]
for i in range(46):
  x=random.uniform(-3.6,3.6); y=random.uniform(-1.55,-0.1); z=random.uniform(0.05,0.55 if abs(x)>1.8 else 0.75)
  r=random.uniform(0.17,0.33); rocks.append(f'icosphere({r:.2f}, subdiv=1) | scale({random.uniform(0.9,1.6):.2f},{random.uniform(0.7,1.1):.2f},{random.uniform(0.6,1.0):.2f}) | rot(0,0,{random.randint(0,90)}) | move({x:.2f},{y:.2f},{z:.2f})')
L.append('_rocks = ['+', '.join(rocks)+f'] | {ROCK}')
L.append(f'_base = box({W},0.5,0.9, at=(0,-0.2,0.45)) | {ROCK}')
L.append('body = _pal | add(_nback) | add(_shellniche) | add(_cols) | add(_caps) | add(_bases) | add(_ped) | add(_pils) | add(_ent) | add(_entc) | add(_attic) | add(_insc) | add(_arms) | add(_tiara) | add(_fame) | add(_bal) | add(_balst) | add(_tops) | add(_wins) | add(_wfr) | add(_shut) | add(_sstat) | add(_rel) | add(_ocea) | add(_drap) | add(_ohead) | add(_oarm) | add(_shell) | add(_ribs) | add(_horses) | add(_tritons) | add(_horn) | add(_rocks) | add(_base)')
# basin: a curved rim bulging into the piazza, pavement under the whole basin area
N=28
outer=[(-3.0+6.0*i/N, -(1.25+0.8*math.sin(math.pi*i/N))) for i in range(N+1)]
inner=[(x*0.97, y+0.16) for (x,y) in outer]
rim=[(round(x,3),round(y,3)) for x,y in outer]+[(round(x,3),round(y,3)) for x,y in reversed(inner)]
L.append(f'_rim = extrude2d({rim}, z0=0.0, z1=0.28) | {TRAV}')
L.append(f'_rimcap = extrude2d({[(round(x,3),round(y-0.02,3)) for x,y in outer]+[(round(x,3),round(y+0.03,3)) for x,y in reversed(inner)]}, z0=0.28, z1=0.33) | {TRAV2}')
L.append(f'_endc = [box(0.3,1.4,0.33, at=(s*3.05,-0.6,0.165)) for s in [-1,1]] | {TRAV}')
L.append(f'_pave = box(6.4,2.1,0.02, at=(0,-1.05,0.0)) | {PAVE}')
L.append('rim = _rim | add(_rimcap) | add(_endc) | add(_pave)')
L.append(f'water = extrude2d({[(round(x,3),round(y,3)) for x,y in inner]+[(3.0,0.0),(-3.0,0.0)]}, z0=0.1, z1=0.27) | {WAT}')
# cascades: sheets of water from the rocks and from the shell
cas=['box(0.9,0.05,0.75) | rot(-25,0,0) | move(0,-0.95,0.55)']
for x in [-2.6,-1.9,-0.9,0.9,1.9,2.6]:
  cas.append(f'box(0.32,0.04,0.45) | rot(-30,0,0) | move({x},-1.35,0.32)')
L.append('cascade = ['+', '.join(cas)+f'] | {CAS}')
open(f'{D}/trevi.sculta','w').write('\n'.join(L)+'\n')
