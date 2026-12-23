f=lambda v:f'{v:.3f}'
L=[]
W=9.0; H=4.4; MB=1.47
M=lambda n,c,r=0.6,m=0.0,extra='':f'mat("{n}", color={c}, roughness={r}, metallic={m}{extra})'
WHITE=M('marble_w','(0.93,0.9,0.86)',0.35); PINK=M('marble_p','(0.82,0.55,0.52)',0.35); RED=M('marble_r','(0.62,0.32,0.3)',0.35)
BRICK=M('brick','(0.6,0.34,0.22)',0.9); DARK=M('holes','(0.1,0.06,0.05)',0.95); WOOD=M('wood','(0.32,0.18,0.09)',0.7); BRONZE=M('bronze','(0.55,0.42,0.2)',0.35,0.85)
L.append('smooth(40)')
# steps across the whole front and a sagrato platform
L.append(f'steps = [box({W},0.5,0.06, at=(0,0.25,0.03)), box({W},0.36,0.06, at=(0,0.18,0.09)), box({W},0.22,0.06, at=(0,0.11,0.15))] | {M("stone","(0.8,0.76,0.7)",0.8)}')
# plinth
L.append(f'plinth = box({W},0.1,0.22, at=(0,0.05,0.29)) | {WHITE}')
# pilasters in the marble band
px=[-4.4,-3.25,-1.95,-0.95,0.95,1.95,3.25,4.4]
L.append('pil = ['+', '.join(f'box(0.24,0.12,{f(MB-0.4)}, at=({x},0.06,{f(0.4+(MB-0.4)/2)}))' for x in px)+f'] | {WHITE}')
L.append('pilb = ['+', '.join(f'box(0.3,0.16,0.08, at=({x},0.08,0.44)) | bevel(all,0.015)' for x in px)+', '+', '.join(f'box(0.3,0.16,0.08, at=({x},0.08,{f(MB-0.04)})) | bevel(all,0.015)' for x in px)+f'] | {WHITE}')
# marble panels between pilasters: pink frames with red insets and white lozenges
bays=[(-3.825,0.9),(-1.45,0.76),(1.45,0.76),(3.825,0.9)]
pan=[];ins=[];loz=[]
for cx,w in bays:
  for z0,h in ((0.45,0.5),(0.98,0.4)):
    pan.append(f'box({f(w-0.12)},0.04,{f(h)}, at=({f(cx)},0.02,{f(z0+h/2)}))')
    ins.append(f'box({f(w-0.26)},0.055,{f(h-0.14)}, at=({f(cx)},0.025,{f(z0+h/2)}))')
    loz.append(f'box({f(min(w,h)*0.32)},0.07,{f(min(w,h)*0.32)}) | rot(0,45,0) | move({f(cx)},0.03,{f(z0+h/2)})')
L.append('panels = ['+', '.join(pan)+f'] | {PINK}')
L.append('insets = ['+', '.join(ins)+f'] | {RED}')
L.append('lozenges = ['+', '.join(loz)+f'] | {WHITE}')
# cornice over the marble band
L.append(f'cornice = [box({W+0.1},0.16,0.07, at=(0,0.08,{f(MB+0.035)})), box({W+0.04},0.11,0.06, at=(0,0.055,{f(MB-0.02)}))] | {WHITE}')
# portals: central big, side ones smaller
def portal(name,cx,ow,oh,depth,doors):
  out=[]
  fw=ow+0.36; top=oh
  # jambs with stacked relief panels
  out.append(f'_{name}_j = [box(0.18,{f(depth)},{f(oh)}, at=({f(cx-ow/2-0.09)},{f(depth/2)},{f(0.3+oh/2)})), box(0.18,{f(depth)},{f(oh)}, at=({f(cx+ow/2+0.09)},{f(depth/2)},{f(0.3+oh/2)}))] | {WHITE}')
  rel=[]
  for k in range(5):
    z=0.38+k*(oh-0.1)/5+(oh-0.1)/10
    for sx in (-1,1):
      rel.append(f'box(0.11,0.03,{f((oh-0.1)/5-0.05)}, at=({f(cx+sx*(ow/2+0.09))},{f(depth+0.01)},{f(z)}))')
  out.append(f'_{name}_r = [{", ".join(rel)}] | {PINK}')
  # architrave and lunette with archivolts
  out.append(f'_{name}_a = box({f(fw+0.1)},{f(depth+0.03)},0.1, at=({f(cx)},{f((depth+0.03)/2)},{f(0.3+oh+0.05)})) | {WHITE}')
  rz=ow/2+0.12
  arcs=[]
  for i,(r,t) in enumerate(((rz,0.05),(rz+0.08,0.045),(rz+0.16,0.04))):
    arcs.append(f'arc_tube(center=({f(cx)},{f(depth*0.6-i*0.03)},{f(0.3+oh+0.1)}), rx={f(r)}, rz={f(r*0.95)}, start=0, end=180, r={f(t)})')
  out.append(f'_{name}_v = [{", ".join(arcs)}] | {WHITE}')
  # lunette: half disc recessed, with a gilded relief medallion
  import math
  half=[(cx+rz*0.95*math.cos(math.pi*i/24), (0.3+oh+0.1)+rz*0.9*math.sin(math.pi*i/24)) for i in range(25)]
  pts=', '.join(f'({f(x)},{f(z)})' for x,z in half)
  out.append(f'_{name}_l = extrude2d([{pts}], 0, 0.02) | rot(90,0,0) | move(0,{f(depth*0.35)},0) | {PINK}')
  out.append(f'_{name}_m = sphere({f(rz*0.32)}, segs=20) | scale(1,0.3,1) | move({f(cx)},{f(depth*0.4)},{f(0.3+oh+0.1+rz*0.38)}) | {BRONZE}')
  out.append(f'{name} = _{name}_j | add(_{name}_r) | add(_{name}_a) | add(_{name}_v) | add(_{name}_l) | add(_{name}_m)')
  # doors
  for side,sx in (('l',-1),('r',1)):
    hx=cx+sx*ow/2
    dw=ow/2-0.01
    dc=hx-sx*dw/2
    nm=f'door_{side}' if doors else f'_{name}_d{side}'
    studs=', '.join(f'sphere(0.012, segs=8, at=({f(dc+u*dw*0.35)},{f(depth*0.3+0.03)},{f(0.3+v*oh/4+oh/8)}))' for u in (-1,1) for v in range(4))
    out.append(f'{nm} = box({f(dw)},0.04,{f(oh)}, at=({f(dc)},{f(depth*0.3)},{f(0.3+oh/2)})) | {WOOD} | add([box({f(dw*0.36)},0.02,{f(oh*0.38)}, at=({f(dc-dw*0.2)},{f(depth*0.3+0.02)},{f(0.3+oh*0.27)})), box({f(dw*0.36)},0.02,{f(oh*0.38)}, at=({f(dc+dw*0.2)},{f(depth*0.3+0.02)},{f(0.3+oh*0.27)})), box({f(dw*0.36)},0.02,{f(oh*0.38)}, at=({f(dc-dw*0.2)},{f(depth*0.3+0.02)},{f(0.3+oh*0.72)})), box({f(dw*0.36)},0.02,{f(oh*0.38)}, at=({f(dc+dw*0.2)},{f(depth*0.3+0.02)},{f(0.3+oh*0.72)}))] | {M("wood_dk","(0.22,0.12,0.06)",0.7)}) | add([{studs}] | {BRONZE})' + (f' | pivot(({f(hx)},{f(depth*0.3)},0.3))' if doors else ''))
  if doors:
    out.append(f'glow_in = box({f(ow-0.02)},0.01,{f(oh)}, at=({f(cx)},{f(depth*0.3-0.04)},{f(0.3+oh/2)})) | {M("glow","(1,0.85,0.5)",0.5,0.0,", emissive=(1.0,0.78,0.4), emissive_strength=3")}')
  # dark recess backing
  out.append(f'_{name}_bk = box({f(ow)},0.02,{f(oh)}, at=({f(cx)},{f(depth*0.3-0.06)},{f(0.3+oh/2)})) | {DARK}')
  out.append(f'{name}_bk = _{name}_bk')
  return out
L+=portal('portal_c',0,0.9,1.15,0.22,True)
L+=portal('portal_w',-2.6,0.5,0.75,0.16,False)
L+=portal('portal_e',2.6,0.5,0.75,0.16,False)
# upper brick part: pilaster strips, putlog holes, little windows; stepped crown
L.append('bpil = ['+', '.join(f'box(0.26,0.08,{f(H-MB-0.05)}, at=({x},0.04,{f(MB+0.07+(H-MB-0.05)/2)}))' for x in [-4.4,-3.25,-1.95,1.95,3.25,4.4])+f'] | {BRICK}')
import random;random.seed(3)
holes=[]
for x in [-3.82,-2.6,-1.45,1.45,2.6,3.82,-0.5,0,0.5]:
  for z in [2.0,2.4,2.8,3.2,3.6,4.0]:
    if random.random()<0.55: holes.append(f'box(0.06,0.02,0.06, at=({f(x+random.uniform(-0.25,0.25))},0.005,{f(z+random.uniform(-0.08,0.08))}))')
L.append('holes = ['+', '.join(holes)+f'] | {DARK}')
# gothic rose window above the central portal
L.append(f'rose_f = torus(0.42,0.05, segs=40, rings=10) | rot(90,0,0) | move(0,0.03,3.15) | {M("stone","(0.8,0.76,0.7)",0.8)}')
L.append(f'rose_g = cyl(0.4,0.02, axis=y, segs=40, at=(0,0.01,3.15)) | {M("rose_glass","(0.25,0.15,0.35)",0.1,0.3,", emissive=(0.9,0.5,0.2), emissive_strength=0.6")}')
L.append('rose_s = ['+', '.join(f'box(0.8,0.025,0.03) | rot(0,{a},0) | move(0,0.035,3.15)' for a in range(0,180,30))+f'] | {M("stone","(0.8,0.76,0.7)",0.8)}')
# crown: unfinished, stepped silhouette in brick, with the nave higher than the aisles
crown=[(-4.55,H),(-4.55,H+0.25),(-2.2,H+0.25),(-2.2,H+0.7),(-1.5,H+0.7),(0,H+1.35),(1.5,H+0.7),(2.2,H+0.7),(2.2,H+0.25),(4.55,H+0.25),(4.55,H)]
pts=', '.join(f'({f(x)},{f(z)})' for x,z in crown)
L.append(f'crown = extrude2d([{pts}], -0.55, 0.0) | rot(90,0,0) | move(0,0.0,0) | {BRICK}')
L.append(f'crown_c = [box(9.2,0.12,0.06, at=(0,0.03,{f(H+0.03)}))] | {M("stone","(0.8,0.76,0.7)",0.8)}')
# two wrought lanterns flanking the main portal
L.append('lanterns = ['+', '.join(f'box(0.08,0.08,0.14, at=({x},0.2,1.25)) | bevel(all,0.01)' for x in (-0.75,0.75))+f'] | {M("lamp","(1,0.85,0.5)",0.3,0.0,", emissive=(1,0.75,0.35), emissive_strength=3")}')
L.append('lantern_arms = ['+', '.join(f'tube([({x},0.0,1.22),({x},0.2,1.22)], r=0.012)' for x in (-0.75,0.75))+f'] | {M("iron","(0.1,0.1,0.1)",0.5,0.6)}')
open('/tmp/sculta/m2/petronio.sculta','w').write('\n'.join(L)+'\n')
