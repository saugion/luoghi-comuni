# Duomo di Milano for Portici 2026: facade faces +x, origin at facade base centre; nave toward -x
import math,os
D=os.path.dirname(os.path.abspath(__file__))
f=lambda v:f'{v:.3f}'
def M(n,c,r=0.6,m=0.0,e=None): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
MAR=M('marble',(0.93,0.9,0.86),0.55); MAR2=M('marble2',(0.84,0.8,0.76),0.6); DARK=M('recess',(0.22,0.2,0.2),0.9)
WOOD=M('bronze',(0.36,0.25,0.14),0.4,0.5); GLASS=M('stained',(0.18,0.22,0.35),0.15,0.2); GOLD=M('gold',(1.0,0.78,0.3),0.2,1.0)
ROOF=M('roofmarble',(0.8,0.78,0.74),0.7); GLOW=M('glow',(1.0,0.82,0.5),0.9)
L=['smooth(35)']
parts=[]
def P(name,expr): L.append(f'{name} = {expr}')
def arch(w,hs,ht,n=10):
  # pointed (gothic) arch outline in (u,v): width w, springing at hs, apex at ht
  pts=[(-w/2,0),(w/2,0),(w/2,hs)]
  R=w*0.9; 
  # right arc centre at (w/2-R, hs)
  cx=w/2-R; ang_end=math.acos((0-cx)/R) if R>abs(cx) else math.pi/2
  for i in range(1,n+1):
    a=ang_end*i/n; pts.append((cx+R*math.cos(a), hs+R*math.sin(a)*(ht-hs)/(R*math.sin(ang_end))))
  for i in range(n-1,-1,-1):
    a=ang_end*i/n; pts.append((-(cx+R*math.cos(a)), hs+R*math.sin(a)*(ht-hs)/(R*math.sin(ang_end))))
  pts.append((-w/2,hs))
  # dedupe apex
  out=[]
  for p in pts:
    if not out or abs(out[-1][0]-p[0])+abs(out[-1][1]-p[1])>1e-4: out.append(p)
  return out
def pts2(ps): return '['+', '.join(f'({f(u)},{f(v)})' for u,v in ps)+']'
def yz_shape(ps,x0,x1,y,z):
  # extrude a (u,v) outline into the facade plane: u->y, v->z, thickness along x from x0 to x1
  return f'extrude2d({pts2(ps)}, z0={f(x0)}, z1={f(x1)}) | rot(90,0,90) | move(0,{f(y)},{f(z)})'
W=9.0; T=0.35
# ---- facade wall: stepped "capanna" silhouette (outer bays lower, central gable)
sil=[(-4.5,0),(4.5,0),(4.5,5.0),(2.55,5.0),(1.05,6.3),(0,7.3),(-1.05,6.3),(-2.55,5.0),(-4.5,5.0)]
P('wall', yz_shape(sil,-T,0,0,0)+' | '+MAR)
# ---- crest of little triangular "merletti" along the top edges
cr=[]
def crest_line(y0,z0,y1,z1,n):
  for i in range(n):
    t=(i+0.5)/n; y=y0+(y1-y0)*t; z=z0+(z1-z0)*t
    cr.append(f'cone(0.07,0.0,0.22, segs=4, z0={f(z)}) | move(-0.12,{f(y)},0)')
crest_line(-4.5,5.0,-2.55,5.0,6);crest_line(2.55,5.0,4.5,5.0,6);crest_line(-2.55,5.0,-1.05,6.3,6);crest_line(1.05,6.3,2.55,5.0,6);crest_line(-1.05,6.3,0,7.3,4);crest_line(0,7.3,1.05,6.3,4)
P('crest','['+', '.join(cr)+'] | '+MAR)
# ---- piers (buttresses) with tall spires and statues
piers=[-4.35,-2.55,-1.05,1.05,2.55,4.35]
pl=[];sp=[];st=[]
for y in piers:
  top={4.35:5.6,2.55:5.6,1.05:6.9}[abs(y)]
  pl.append(f'box(0.42,0.38,{f(top)}, at=(0.08,{f(y)},{f(top/2)}))')
  pl.append(f'box(0.48,0.44,0.12, at=(0.08,{f(y)},{f(top)}))')
  for z in [1.6,3.0,4.3]:
    if z<top-0.3: pl.append(f'box(0.47,0.43,0.07, at=(0.08,{f(y)},{f(z)}))')
  # spire: octagonal shaft + needle + statue
  sp.append(f'cyl(0.15,1.0, segs=8, z0={f(top+0.06)}) | move(0.08,{f(y)},0)')
  sp.append(f'cone(0.15,0.0,1.3, segs=8, z0={f(top+1.06)}) | move(0.08,{f(y)},0)')
  for a in range(4):
    ang=a*90+45; dx=0.17*math.cos(math.radians(ang)); dy=0.17*math.sin(math.radians(ang))
    sp.append(f'cone(0.045,0.0,0.45, segs=6, z0={f(top+0.9)}) | move({f(0.08+dx)},{f(y+dy)},0)')
  st.append(f'cyl(0.06,0.22, segs=10, z0={f(top+2.36)}) | move(0.08,{f(y)},0)')
  st.append(f'sphere(0.05, segs=10, at=(0.08,{f(y)},{f(top+2.63)}))')
  # statues in niches on the pier front
  for z in [2.2,3.6]:
    st.append(f'cyl(0.06,0.3, segs=10, z0={f(z)}) | move(0.33,{f(y)},0)')
    st.append(f'sphere(0.05, segs=10, at=(0.33,{f(y)},{f(z+0.36)}))')
    st.append(f'box(0.12,0.2,0.03, at=(0.33,{f(y)},{f(z-0.02)}))')
P('piers','['+', '.join(pl)+'] | '+MAR)
P('spires','['+', '.join(sp)+'] | '+MAR)
P('statues','['+', '.join(st)+'] | '+M('statue',(0.97,0.96,0.94),0.5))
# ---- portals: central (doors that open) + 4 side portals, baroque frames
bays=[(-3.45,0.78,1.9),(-1.8,0.78,1.9),(1.8,0.78,1.9),(3.45,0.78,1.9)]
fr=[];rc=[];dr=[]
for y,w,h in bays:
  rc.append(f'box(0.05,{f(w)},{f(h)}, at=(0.01,{f(y)},{f(h/2)}))')
  dr.append(f'box(0.03,{f(w-0.06)},{f(h-0.05)}, at=(0.04,{f(y)},{f(h/2)}))')
  fr.append(f'box(0.12,{f(w+0.24)},0.12, at=(0.05,{f(y)},{f(h+0.06)}))')
  fr.extend((f'box(0.12,0.12,{f(h)}, at=(0.05,{f(y+s*(w/2+0.06))},{f(h/2)}))' for s in [-1,1]))
  fr.append(yz_shape([(-w/2-0.16,0),(w/2+0.16,0),(0,0.35)],0.0,0.12,y,h+0.12))
CW=1.25;CH=2.55
rc.append(f'box(0.02,{f(CW+0.1)},{f(CH)}, at=(-0.07,0,{f(CH/2)}))')
fr.append(f'box(0.16,{f(CW+0.4)},0.16, at=(0.06,0,{f(CH+0.08)}))')
fr.extend((f'box(0.16,0.18,{f(CH)}, at=(0.06,{f(s*(CW/2+0.09))},{f(CH/2)}))' for s in [-1,1]))
fr.extend((f'cyl(0.07,{f(CH)}, segs=14, z0=0) | move(0.17,{f(s*(CW/2+0.09))},0)' for s in [-1,1]))
fr.append(yz_shape([(-CW/2-0.3,0),(CW/2+0.3,0),(0,0.5)],0.0,0.16,0,CH+0.16))
P('frames','['+', '.join(fr)+'] | '+MAR)
P('recess','['+', '.join(rc)+'] | '+DARK)
P('sidedoors','['+', '.join(dr)+'] | '+WOOD)
P('glow_in', f'box(0.02,{f(CW)},{f(CH-0.05)}, at=(-0.02,0,{f(CH/2)})) | '+'mat("glow", color=(1,0.85,0.5), roughness=0.5, metallic=0.0, emissive=(1.0,0.78,0.4), emissive_strength=3)')
for nm,s in [('door_l',1),('door_r',-1)]:
  y=s*CW/4
  P(nm, f'box(0.05,{f(CW/2-0.01)},{f(CH-0.06)}, at=(0.03,{f(y)},{f((CH-0.06)/2)})) | {WOOD} | add([box(0.02,{f(CW/2-0.12)},0.4, at=(0.065,{f(y)},z)) for z in [0.45,1.05,1.65,2.2]] | {M("bronze2",(0.5,0.36,0.18),0.3,0.7)}) | pivot((0.03,{f(s*(CW/2))},0))')
# ---- windows: baroque rectangles above portals, gothic pointed windows above, big central window
wn=[];wf=[]
for y,w,h in bays+[(0,1.2,0)]:
  ww=0.55 if y else 0.8
  wn.append(f'box(0.03,{f(ww)},0.85, at=(0.005,{f(y)},3.25))')
  wf.append(f'box(0.08,{f(ww+0.18)},0.08, at=(0.03,{f(y)},2.78))')
  wf.append(yz_shape([(-ww/2-0.14,0),(ww/2+0.14,0),(0,0.25)],0.0,0.08,y,3.72))
for y in [-3.45,-1.8,1.8,3.45]:
  wn.append(yz_shape(arch(0.6,0.5,1.0),-0.02,0.01,y,4.0-0.3))
  wf.append(yz_shape(arch(0.76,0.5,1.15),-0.03,0.04,y,3.62))
wn.append(yz_shape(arch(1.2,0.9,1.9),-0.02,0.01,0,4.3))
wf.append(yz_shape(arch(1.46,0.9,2.15),-0.03,0.05,0,4.18))
P('winframe','['+', '.join(wf)+'] | '+MAR2)
P('windows','['+', '.join(wn)+'] | '+GLASS)
# ---- nave behind the facade: aisles, clerestory, roof, rows of pinnacles
NL=6.6
P('nave', f'box({NL},8.8,4.7, at=({f(-NL/2-0.3)},0,2.35)) | {MAR2} | add(box({NL},4.2,1.2, at=({f(-NL/2-0.3)},0,5.3)) | {MAR2})')
P('roof', f'extrude2d([(-2.2,0),(2.2,0),(0,0.7)], z0=0, z1={NL}) | rot(90,0,90) | move({f(-NL-0.3)},0,5.9) | {ROOF} | add(box({NL},8.9,0.12, at=({f(-NL/2-0.3)},0,4.76)) | {ROOF})')
pn=[]
for i in range(9):
  x=-0.6-i*0.72
  for y in [-4.4,4.4,-2.1,2.1]:
    zb=4.8 if abs(y)>3 else 6.0
    pn.append(f'cyl(0.09,0.5, segs=6, z0={f(zb)}) | move({f(x)},{f(y)},0)')
    pn.append(f'cone(0.09,0.0,0.7, segs=6, z0={f(zb+0.5)}) | move({f(x)},{f(y)},0)')
  # flying buttress arches (simple slanted bars) from outer to inner rows
  for s in [-1,1]:
    pn.append(f'tube([({f(x)},{f(s*4.35)},5.0),({f(x)},{f(s*2.15)},5.95)], r=0.04)')
P('pinnacles','['+', '.join(pn)+'] | '+MAR)
# ---- tiburio (octagonal crossing tower) and the main spire with the golden Madonnina
TX=-4.6
P('tiburio', f'cyl(1.15,1.4, segs=8, z0=6.0) | move({TX},0,0) | {MAR} | add(cone(1.15,0.55,0.9, segs=8, z0=7.4) | move({TX},0,0) | {MAR})')
tb=[]
for a in range(8):
  ang=math.radians(a*45+22.5); x=TX+1.2*math.cos(ang); y=1.2*math.sin(ang)
  tb.append(f'cyl(0.08,0.6, segs=6, z0=7.4) | move({f(x)},{f(y)},0)'); tb.append(f'cone(0.08,0.0,0.6, segs=6, z0=8.0) | move({f(x)},{f(y)},0)')
P('tib_spires','['+', '.join(tb)+'] | '+MAR)
P('guglia', f'cyl(0.32,1.6, segs=8, z0=8.3) | move({TX},0,0) | {MAR} | add(cone(0.32,0.05,1.9, segs=8, z0=9.9) | move({TX},0,0) | {MAR})')
P('madonnina', f'cone(0.11,0.05,0.42, segs=12, z0=11.75) | move({TX},0,0) | {GOLD} | add(sphere(0.06, segs=12, at=({TX},0,12.22)) | {GOLD}) | add(cone(0.015,0.0,0.18, segs=6, z0=12.28) | move({TX},0,0) | {GOLD}) | add([box(0.02,0.04,0.12, at=({TX},s*0.09,12.08)) for s in [-1,1]] | {GOLD})')

sw=[];sb=[]
for i in range(8):
  x=-0.9-i*0.75
  for sgn in [-1,1]:
    sb.append(f'box(0.22,0.18,4.7, at=({f(x+0.37)},{f(sgn*4.45)},2.35))')
    sw.append(f'extrude2d({pts2(arch(0.36,1.3,1.75))}, z0=-0.03, z1=0.03) | rot(90,0,0) | move({f(x)},{f(sgn*4.41)},2.2)')
P('sidebut','['+', '.join(sb)+'] | '+MAR)
P('sidewin','['+', '.join(sw)+'] | '+GLASS)
# small horizontal cornice bands across the facade
P('bands', f'box(0.1,{W},0.08, at=(0.02,0,1.6)) | add(box(0.1,{W},0.06, at=(0.02,0,4.75))) | {MAR2}')
open(f'{D}/duomo.sculta','w').write('\n'.join(L)+'\n')
