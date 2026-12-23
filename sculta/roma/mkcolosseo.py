# Colosseo for Portici 2026 (Sculta). Local units = map cells; x east, y north, z up. Outer ellipse 5 x 4.2.
# The west tip (-x) holds the exit gate: door_l/door_r (iron gates, hinged), glow_in (warm light behind them).
import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.85,m=0.0,e=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  return s+(f', emissive=({e[0]},{e[1]},{e[2]}))' if e else ')')
TRAV=M('trav',(0.86,0.79,0.64)); TRAV2=M('trav2',(0.74,0.66,0.52)); BRICK=M('brick',(0.66,0.4,0.28),0.9); DARK=M('shadow',(0.18,0.14,0.11),0.95)
SAND=M('sand',(0.82,0.68,0.45),0.95); IRON=M('iron',(0.1,0.1,0.11),0.5,0.6)
N=36; ST=360/N; R=5.0; SY=0.84
T=[(0.0,1.3),(1.3,2.55),(2.55,3.8)]; TOP=5.0
L=['smooth(30)']
def arch(z0,z1,w,depth,r):
  h=z1-z0; hb=h*0.72; rr=w/2
  return f'(box({depth},{w},{hb-rr}, at=({r},0,{z0+0.12+(hb-rr)/2})) | add(cyl({rr},{depth}, axis=x, segs=16, at=({r},0,{z0+0.12+hb-rr}))))'
# outer ring with three tiers of arches and an attic with small windows
L.append(f'_outer = pipe({R},{R-0.42},{TOP}) | move(0,0,{TOP/2}) | {TRAV}')
for (z0,z1) in T:
  L.append(f'_outer = _outer | cut({arch(z0,z1,0.48,1.4,R)} | radial({N}, r=0))')
L.append(f'_outer = _outer | cut(box(1.4,0.2,0.32, at=({R},0,4.35)) | radial({N//2}, r=0) | rot(0,0,{ST/2}))')
# the famous broken south side: the outer ring loses the upper tiers in steps
L.append(f'_outer = _outer | cut(box(14,9,1.6, at=(0,-6.4,{TOP-0.4})) | rot(0,0,-18)) | cut(box(14,9,1.6, at=(0.6,-7.3,{3.8+0.6})) | rot(0,0,-18)) | cut(box(14,9,2.6, at=(1.2,-8.4,{2.55+1.3})) | rot(0,0,-18))')
# pilasters and cornices
L.append(f'_pil = [box(0.13,0.16,{z1-z0-0.16}, at=({R+0.03},0,{(z0+z1)/2})) | radial({N}, r=0) | rot(0,0,{ST/2}) for (z0,z1) in {T}] | {TRAV2}')
L.append(f'_pil4 = box(0.1,0.14,1.1, at=({R+0.02},0,4.4)) | radial({N}, r=0) | rot(0,0,{ST/2}) | {TRAV2}')
L.append(f'_cor = [pipe({R+0.09},{R-0.05},0.09) | move(0,0,z+0.045) for z in [1.24,2.49,3.74,{TOP-0.08}]] | {TRAV2}')
L.append(f'_pil = _pil | add(_pil4) | add(_cor) | cut(box(14,9,1.6, at=(0,-6.4,{TOP-0.4})) | rot(0,0,-18)) | cut(box(14,9,1.6, at=(0.6,-7.3,{3.8+0.6})) | rot(0,0,-18)) | cut(box(14,9,2.6, at=(1.2,-8.4,{2.55+1.3})) | rot(0,0,-18))')
# inner ring, lower, brick, with its own arches; dark ambulatory floor between the rings
L.append(f'_inner = pipe({R-1.0},{R-1.4},3.9) | move(0,0,1.95) | cut({arch(0,1.3,0.42,1.0,R-1.2)} | radial({N}, r=0)) | cut({arch(1.3,2.55,0.42,1.0,R-1.2)} | radial({N}, r=0) | rot(0,0,{ST/2})) | {BRICK}')
L.append(f'_amb = pipe({R-0.3},{R-1.1},0.04) | move(0,0,0.02) | {DARK}')
# cavea: stepped seating down to the arena
steps=[(R-1.4,3.5)]+[(R-1.4-0.22*i,3.5-0.36*i) for i in range(1,9)]+[(1.9,0.55),(0.0,0.55),(0.0,0.0),(R-1.4,0.0)]
pts=[]
for i,(r,z) in enumerate(steps[:9]):
  pts.append((r,z)); nr=steps[i+1][0]; pts.append((nr,z)) if i<8 else None
prof=[(R-1.4,0.0),(R-1.4,3.5)]
r=R-1.4;z=3.5
for i in range(9):
  r2=r-0.24; prof+= [(r2,z)] ; z2=z-0.33; prof+=[(r2,z2)]; r,z=r2,z2
prof+=[(1.95,z),(1.95,0.55),(0.0,0.55),(0.0,0.0)]
L.append(f'_cavea = revolve({[(round(a,3),round(b,3)) for a,b in prof]}, segs=48) | {TRAV2}')
L.append(f'_arena = cyl(1.94,0.04, segs=48, at=(0,0,0.57)) | {SAND}')
L.append(f'_hypo = [box(3.6,0.08,0.3, at=(0,y,0.5)) for y in [-0.9,-0.45,0,0.45,0.9]] | {BRICK}')
# main gate on the west: a taller arch through both rings
L.append(f'_gate = box(3.2,0.9,1.25, at=({-R+0.9},0,0.625)) | add(cyl(0.45,3.2, axis=x, segs=24, at=({-R+0.9},0,1.25)))')
L.append(f'_walls = _outer | add(_pil) | add(_inner) | add(_cavea) | cut(_gate) | add(_amb) | add(_arena) | add(_hypo) | scale(1,{SY},1)')
L.append(f'_frame = arc_tube(center=(0,0,1.25), rx=0.46, rz=0.46, start=-90, end=90, r=0.05) | rot(0,0,90) | scale(1,{SY},1) | move({-R-0.03},0,0) | {TRAV2}')
L.append(f'_label = text3d("COLOSSEO", height=0.28, depth=0.04) | rot(90,0,-90) | move({-R-0.06},0,2.05) | {M("ink",(0.3,0.24,0.18),0.9)}')
L.append('body = _walls | add(_frame)')
gw=0.45*SY
L.append(f'glow_in = box(0.05,{2*gw},1.6, at=({-R+1.2},0,0.8)) | {M("glowin",(1,0.7,0.3),0.6,0.0,(1,0.6,0.2))}')
for n,s in [('door_l',1),('door_r',-1)]:
  bars=', '.join(f'box(0.03,0.03,1.58, at=({-R-0.08},{s*(gw-0.04-k*0.085)},0.8))' for k in range(5))
  L.append(f'{n} = [{bars}, box(0.035,{gw},0.05, at=({-R-0.08},{s*gw/2},0.25)), box(0.035,{gw},0.05, at=({-R-0.08},{s*gw/2},1.0)), box(0.035,{gw},0.05, at=({-R-0.08},{s*gw/2},1.55)), sphere(0.05, segs=10, at=({-R-0.08},{s*0.03},1.63))] | {IRON} | pivot(({-R-0.08},{s*gw},0))')
open(f'{D}/colosseo.sculta','w').write('\n'.join(L)+'\n')
