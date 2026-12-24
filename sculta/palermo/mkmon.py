# Palermo monuments for Portici 2026 (Sculta). Local units = map cells; x east, y north, z up.
# teatro: Teatro Massimo (exit: door_l/door_r/glow_in), origin = middle of its front line, facade faces south (-y)
# qcanti: one concave corner of the Quattro Canti, chord on the x axis from -0.707 to 0.707, faces south (-y)
# pretoria: Fontana Pretoria, centred on the origin (water node kept for animation)
# pnuova: Porta Nuova, origin on the wall face, faces east (+x), arch over the road y in [-1,1]
# pfelice: Porta Felice, two pylons, origin on the wall face, faces west (-x), open between y -1..1
import os,math
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.85,m=0.0,e=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  return s+(f', emissive=({e[0]},{e[1]},{e[2]}))' if e else ')')
TUFO=M('tufo',(0.86,0.74,0.52)); TUFO2=M('tufo2',(0.76,0.63,0.43)); WHITE=M('marble',(0.93,0.91,0.86),0.5); DARK=M('shadow',(0.1,0.08,0.07),0.95)
BRONZE=M('bronze',(0.32,0.25,0.15),0.35,0.85); IRON=M('iron',(0.08,0.08,0.09),0.5,0.6); WOOD=M('door',(0.32,0.18,0.08),0.6)
def U(name,parts):
  return f'{name} = '+' | add('.join(parts)+')'*(len(parts)-1)
def statue(x,y,z,s=1.0,mat=WHITE,pose=0,rz=0):
  # a small standing marble figure, faces -y unless rotated (rotation about its own axis)
  p=[f'cone({0.07*s},{0.1*s},{0.3*s}, z0=0)',
     f'sphere({0.08*s}, segs=10) | scale(1,0.8,1.3) | move(0,0,{0.38*s})',
     f'sphere({0.045*s}, segs=8, at=(0,0,{0.53*s}))',
     f'tube([({-0.07*s},0,{0.46*s}),({-0.11*s},{-0.04*s},{0.33*s}),({-0.1*s},{-0.06*s},{(0.22 if pose==0 else 0.6)*s})], r={0.022*s})',
     f'tube([({0.07*s},0,{0.46*s}),({0.12*s},{-0.05*s},{(0.58 if pose==1 else 0.36)*s}),({0.1*s},{-0.08*s},{(0.7 if pose==1 else 0.26)*s})], r={0.022*s})']
  return '('+' | add('.join(p)+')'*(len(p)-1)+f' | rot(0,0,{rz}) | move({x},{y},{z}))'

# ---------------- Teatro Massimo
def teatro():
  L=['smooth(30)']
  # Everything above stands on the podium and under its own cornice: nothing may hang past the walls below it.
  # podium (wider than the wings) and the great stairs (six steps up to the portico)
  L.append(f'_pod = box(13.0,4.8,0.45, at=(0,3.5,0.225)) | {TUFO2}')
  st=[f'box({7.2-i*0.12},{0.95-i*0.15},0.075, at=(0,{0.475+i*0.075},{0.0375+i*0.075}))' for i in range(6)]
  L.append('_stairs = ['+', '.join(st)+f'] | {TUFO}')
  L.append(f'_cheeks = [box(0.9,1.3,0.55, at=(s*3.95,0.75,0.275)) for s in [-1,1]] | {TUFO2}')
  # pedestals and the two bronze lions with their riders (Tragedy and Lyric poetry)
  lion=[]
  for s in [-1,1]:
    x=s*3.95
    lion+= [f'box(0.75,1.0,0.12, at=({x},0.75,0.61))',
      f'sphere(0.26, segs=20) | scale(1.6,0.9,0.85) | move({x},0.75,0.92)',
      f'sphere(0.2, segs=18) | scale(1,1,1.05) | move({x},0.32,1.12)',
      f'sphere(0.24, segs=18) | scale(0.8,1.05,1.05) | move({x},0.42,1.1)',
      f'sphere(0.09, segs=12) | scale(1,1.2,0.8) | move({x},0.16,1.06)',
      f'cyl(0.06,0.28, at=({x-0.15},0.5,0.81))',f'cyl(0.06,0.28, at=({x+0.15},0.5,0.81))',
      f'cyl(0.07,0.2, at=({x-0.16},1.05,0.76))',f'cyl(0.07,0.2, at=({x+0.16},1.05,0.76))',
      f'tube([({x},1.15,0.95),({x+0.2*s},1.35,0.85),({x+0.25*s},1.3,0.7)], r=0.03)',
      f'cone(0.14,0.2,0.32, z0=1.08) | move({x},0.8,0)',
      f'sphere(0.11, segs=14) | scale(1,0.85,1.2) | move({x},0.8,1.48)',
      f'sphere(0.06, segs=12) | move({x},0.78,1.62)',
      f'tube([({x+0.1*s},0.75,1.48),({x+0.3*s},0.6,1.72),({x+0.35*s},0.55,1.95)], r=0.03)']
  L.append('_lions = ['+', '.join(lion)+f'] | {BRONZE}')
  # hexastyle Corinthian portico
  cols=[]
  for i in range(6):
    x=-2.75+i*1.1
    cols+= [f'cyl(0.2,0.14, segs=24, at=({x},1.25,0.52))', f'cyl(0.17,2.0, segs=24, at=({x},1.25,1.59))',
            f'cone(0.17,0.25,0.22, segs=24, z0=2.59) | move({x},1.25,0)', f'box(0.52,0.52,0.06, at=({x},1.25,2.84))']
  L.append('_cols = ['+', '.join(cols)+f'] | {WHITE}')
  L.append(f'_floor = box(6.8,1.1,0.06, at=(0,1.5,0.48)) | {TUFO}')
  L.append(f'_entab = box(6.9,1.5,0.5, at=(0,1.55,3.12)) | {TUFO} | add(box(7.1,1.6,0.08, at=(0,1.55,3.4)) | {TUFO2})')
  L.append(f'_frieze = text3d("TEATRO MASSIMO", height=0.24, depth=0.04) | rot(90,0,0) | move(0,0.79,3.1) | {M("ink",(0.35,0.26,0.16),0.9)}')
  L.append(f'_ped = extrude2d([(-3.5,0),(3.5,0),(0,1.0)], z0=0, z1=1.55) | rot(90,0,0) | move(0,2.32,3.44) | {TUFO}')
  L.append(f'_pedc = extrude2d([(-3.6,0),(3.6,0),(0,1.05)], z0=0, z1=0.1) | rot(90,0,0) | move(0,0.76,3.42) | {TUFO2}')
  L.append(f'_tymp = extrude2d([(-2.6,0.12),(2.6,0.12),(0,0.8)], z0=0, z1=0.05) | rot(90,0,0) | move(0,0.74,3.44) | {M("tymp",(0.72,0.6,0.42),0.9)}')
  # back wall of the portico with three arched doors; the middle one opens
  L.append(f'_pwall = box(7.0,0.4,2.6, at=(0,2.1,1.81)) | cut([box(1.0,1.0,1.55, at=(x,1.9,1.28)) | add(cyl(0.5,1.0, axis=y, segs=20, at=(x,1.9,2.05))) for x in [-2.2,0,2.2]]) | {TUFO}')
  L.append(f'_dframes = [arc_tube(center=(x,1.88,2.05), rx=0.55, rz=0.55, start=0, end=180, r=0.05) for x in [-2.2,0,2.2]] | {TUFO2}')
  L.append(f'_sdoors = [box(1.0,0.06,1.55, at=(x,2.05,1.28)) | add(cyl(0.5,0.06, axis=y, segs=20, at=(x,2.05,2.05))) for x in [-2.2,2.2]] | {WOOD}')
  # main body: rusticated base, windows, pilasters, cornice; lower side wings
  L.append(f'_main = box(10.0,3.4,3.6, at=(0,4.0,2.25)) | {TUFO}')
  L.append(f'_wings = [box(1.6,3.9,2.8, at=(s*5.6,3.75,1.85)) for s in [-1,1]] | {TUFO2}')
  win=[]
  for x in [-4.4,-3.5,3.5,4.4]:
    for z in [1.4,2.6]:
      win.append(f'box(0.42,0.1,0.75, at=({x},2.27,{z}))')
  for x in [-5.8,-5.3,5.3,5.8]:
    win.append(f'box(0.32,0.1,0.65, at=({x},1.78,1.6))')
  L.append('_wins = ['+', '.join(win)+f'] | {DARK}')
  L.append(f'_wfr = [box(0.56,0.08,0.1, at=(x,2.24,z)) for (x,z) in [(-4.4,1.86),(-3.5,1.86),(3.5,1.86),(4.4,1.86),(-4.4,3.06),(-3.5,3.06),(3.5,3.06),(4.4,3.06)]] | {WHITE}')
  L.append(f'_pil = [box(0.18,0.08,3.4, at=(x,2.28,2.15)) for x in [-4.9,-3.95,-3.05,3.05,3.95,4.9]] | {TUFO2}')
  L.append(f'_corn = box(10.4,3.7,0.18, at=(0,3.95,4.1)) | {TUFO2} | add([box(1.8,4.1,0.14, at=(s*5.6,3.75,3.3)) for s in [-1,1]] | {TUFO2})')
  # the dome on its drum, no deeper than the roof it sits on
  L.append(f'_drum = cyl(1.9,0.9, segs=48, at=(0,3.9,4.6)) | {TUFO} | add(cyl(2.0,0.12, segs=48, at=(0,3.9,5.07)) | {TUFO2})')
  L.append(f'_dwin = [box(0.12,0.25,0.5, at=(1.89,0,4.6)) | rot(0,0,a) | move(0,3.9,0) for a in range(0,360,20)] | {DARK}')
  L.append(f'_dome = sphere(1.86, segs=48) | scale(1,1,0.73) | cut(box(5,5,3, at=(0,0,-1.5))) | move(0,3.9,5.12) | {M("domecu",(0.55,0.6,0.55),0.45,0.5)}')
  L.append(f'_ribs = [arc_tube(center=(0,0,0), rx=1.88, rz=1.38, start=0, end=90, r=0.035) | rot(0,0,a) | move(0,3.9,5.12) for a in range(0,360,30)] | {M("ribs",(0.85,0.78,0.6),0.6)}')
  L.append(f'_lant = cyl(0.3,0.5, segs=16, at=(0,3.9,6.62)) | add(cone(0.34,0.02,0.45, z0=6.86) | move(0,3.9,0)) | {TUFO2}')
  L.append(U('body',['_pod','_stairs','_cheeks','_lions','_cols','_floor','_entab','_frieze','_ped','_pedc','_tymp','_pwall','_dframes','_sdoors','_main','_wings','_wins','_wfr','_pil','_corn','_drum','_dwin','_dome','_ribs','_lant']))
  L.append(f'glow_in = box(0.95,0.05,1.5, at=(0,2.28,1.27)) | add(cyl(0.48,0.05, axis=y, segs=16, at=(0,2.28,2.03))) | {M("glowin",(1,0.75,0.35),0.6,0.0,(1,0.65,0.25))}')
  for n,s in [('door_l',-1),('door_r',1)]:
    L.append(f'{n} = box(0.5,0.07,1.55, at=({s*0.25},2.0,1.28)) | add(box(0.36,0.075,0.5, at=({s*0.25},2.0,1.55)) | {M("doorp",(0.42,0.24,0.1),0.55)}) | add(sphere(0.035, segs=8, at=({s*0.06},1.96,1.3)) | {M("brass",(0.9,0.7,0.3),0.3,0.9)}) | {WOOD} | pivot(({s*0.5},2.0,0))')
  return '\n'.join(L)+'\n'

# ---------------- Quattro Canti: one concave baroque corner, three orders, fountain, king, patron saint
def qcanti():
  L=['smooth(30)']
  R=1.125; cy=-0.875; th=math.degrees(math.asin(0.707/R))
  def arc(r,n=14):
    return [(round(r*math.sin(math.radians(-th+2*th*i/n)),4),round(cy+r*math.cos(math.radians(-th+2*th*i/n)),4)) for i in range(n+1)]
  outer=arc(R); back=arc(R+0.25)[::-1]
  poly=outer+back
  L.append(f'_wall = extrude2d({poly}, z0=0, z1=3.7) | {TUFO}')
  # cornices between orders, following the curve
  for z,h in [(1.15,0.1),(2.35,0.1),(3.55,0.14)]:
    co=arc(R-0.07)+arc(R+0.01)[::-1]
    L.append(f'_c{round(z*100)} = extrude2d({co}, z0={z}, z1={z+h}) | {TUFO2}')
  # columns at the two ends and the middle pair of each order
  cols=[]
  for k,(z0,z1) in enumerate([(0,1.15),(1.25,2.35),(2.45,3.55)]):
    for a in [-0.8,-0.35,0.35,0.8]:
      ang=math.radians(th*a); x=round((R-0.06)*math.sin(ang),3); y=round(cy+(R-0.06)*math.cos(ang),3)
      cols.append(f'cyl(0.045,{z1-z0-0.04}, segs=14, at=({x},{y},{(z0+z1)/2}))')
  L.append('_cols = ['+', '.join(cols)+f'] | {WHITE}')
  # niches with statues: season fountain (ground), Spanish king (middle), patron saint (top)
  L.append(f'_niche = [cyl(0.2,0.12, axis=y, segs=18, at=(0,0.17,z)) | add(box(0.4,0.12,{h}, at=(0,0.17,z-{h}/2))) for (z,h) in [(0.75,0.55),(1.95,0.6),(3.15,0.6)]] | {M("niche",(0.55,0.45,0.32),0.9)}')
  L.append(f'_statues = [{statue(0,0.1,0.22,1.1,WHITE,0)}, {statue(0,0.12,1.38,1.15,WHITE,1)}, {statue(0,0.12,2.58,1.15,WHITE,1)}] | {WHITE}')
  L.append(f'_crown = [sphere(0.05, segs=10, at=(0,0.08,2.04)), box(0.1,0.04,0.05, at=(0,0.08,2.0))] | {M("gold",(1,0.8,0.3),0.25,1.0)}')
  L.append(f'_basin = cyl(0.36,0.18, segs=24, at=(0,-0.05,0.09)) | cut(cyl(0.31,0.2, segs=24, at=(0,-0.05,0.17))) | {WHITE}')
  L.append(f'_bwater = cyl(0.31,0.02, segs=24, at=(0,-0.05,0.15)) | {M("water",(0.35,0.62,0.72),0.08,0.2)}')
  L.append(f'_spout = sphere(0.05, segs=10, at=(0,0.07,0.32)) | {WHITE}')
  L.append(f'_arms = box(0.36,0.06,0.3, at=(0,0.08,3.78)) | add(sphere(0.1, segs=12, at=(0,0.06,3.98))) | {WHITE}')
  bal=[f'cyl(0.025,0.18, segs=8, at=({round((R-0.02)*math.sin(math.radians(-th+2*th*i/10)),3)},{round(cy+(R-0.02)*math.cos(math.radians(-th+2*th*i/10)),3)},3.78))' for i in range(11)]
  L.append('_bal = ['+', '.join(bal)+f'] | {TUFO2}')
  L.append(U('body',['_wall','_c115','_c235','_c355','_cols','_niche','_statues','_crown','_basin','_bwater','_spout','_arms','_bal']))
  return '\n'.join(L)+'\n'

# ---------------- Fontana Pretoria ("della Vergogna"): stepped platform, balustrade with statues, moat, central tiers
def pretoria():
  L=['smooth(30)']
  L.append(f'_plat = cyl(2.35,0.12, segs=64, at=(0,0,0.06)) | {TUFO2} | add(cyl(2.25,0.1, segs=64, at=(0,0,0.17)) | {WHITE})')
  # outer balustrade with four gaps (the staircases)
  bal=[]
  for i in range(48):
    a=i*7.5
    if any(abs(((a-g+180)%360)-180)<11 for g in [0,90,180,270]): continue
    x=round(2.12*math.cos(math.radians(a)),3); y=round(2.12*math.sin(math.radians(a)),3)
    bal.append(f'cyl(0.04,0.32, segs=6, at=({x},{y},0.38))')
  L.append('_bal = ['+', '.join(bal)+f'] | {WHITE}')
  L.append(f'_rail = torus(2.12,0.045, segs=72, rings=8) | move(0,0,0.56) | cut([box(0.9,0.9,0.4, at=(2.12*cos(g*pi/180),2.12*sin(g*pi/180),0.56)) for g in [0,90,180,270]]) | {WHITE}')
  # statues on pedestals all around the outer ring
  sts=[]
  for i in range(16):
    a=i*22.5+11.25; x=round(2.0*math.cos(math.radians(a)),3); y=round(2.0*math.sin(math.radians(a)),3)
    sts.append(f'box(0.22,0.22,0.3, at=({x},{y},0.37))')
    sts.append(statue(x,y,0.52,1.25,WHITE,i%2,a+90))
  L.append('_statues = ['+', '.join(sts)+f'] | {WHITE}')
  # moat with monster heads spouting water, inner platform with its own balustrade
  L.append(f'_moatw = cyl(1.9,0.24, segs=64, at=(0,0,0.24)) | cut(cyl(1.35,0.4, segs=48, at=(0,0,0.24))) | {WHITE}')
  L.append(f'_inner = cyl(1.35,0.6, segs=48, at=(0,0,0.3)) | {TUFO2}')
  heads=[]
  for i in range(8):
    a=i*45; x=round(1.37*math.cos(math.radians(a)),3); y=round(1.37*math.sin(math.radians(a)),3)
    heads.append(f'sphere(0.09, segs=12, at=({x},{y},0.45))')
  L.append('_heads = ['+', '.join(heads)+f'] | {WHITE}')
  ib=[]
  for i in range(32):
    a=i*11.25; ib.append(f'cyl(0.03,0.22, segs=6, at=({round(1.28*math.cos(math.radians(a)),3)},{round(1.28*math.sin(math.radians(a)),3)},0.71))')
  L.append('_ibal = ['+', '.join(ib)+f'] | {WHITE} | add(torus(1.28,0.035, segs=48, rings=8) | move(0,0,0.83) | {WHITE})')
  # the tiers
  L.append(f'_t1 = revolve([(0,0.6),(0.95,0.6),(1.0,0.72),(0.9,0.76),(0.3,0.7),(0.2,1.2),(0,1.2)], segs=48) | {WHITE}')
  L.append(f'_t2 = revolve([(0,1.2),(0.6,1.25),(0.64,1.34),(0.55,1.36),(0.15,1.3),(0.12,1.7),(0,1.7)], segs=40) | {WHITE}')
  L.append(f'_t3 = revolve([(0,1.7),(0.34,1.74),(0.37,1.8),(0.3,1.82),(0.08,1.8),(0.06,2.0),(0,2.0)], segs=32) | {WHITE}')
  L.append(f'_top = {statue(0,0,2.0,1.4,WHITE,1)} | {WHITE}')
  L.append(U('body',['_plat','_bal','_rail','_statues','_moatw','_inner','_heads','_ibal','_t1','_t2','_t3','_top']))
  L.append(f'water = cyl(1.88,0.02, segs=64, at=(0,0,0.32)) | cut(cyl(1.36,0.1, segs=48, at=(0,0,0.32))) | add(cyl(0.9,0.02, segs=40, at=(0,0,0.72))) | add(cyl(0.56,0.02, segs=32, at=(0,0,1.32))) | add(cyl(0.3,0.02, segs=24, at=(0,0,1.79))) | {M("water",(0.4,0.7,0.8),0.05,0.2)}')
  return '\n'.join(L)+'\n'

# ---------------- Porta Nuova: the arch over the road, four Moors (telamons), loggia, majolica pyramid
def pnuova():
  L=['smooth(30)']
  W=4.2
  L.append(f'_mass = box(1.4,{W},3.4, at=(-0.7,0,1.7)) | cut(box(3,2.0,1.9, at=(0,0,0.95))) | cut(cyl(1.0,3, axis=x, segs=32, at=(0,0,1.9))) | {TUFO}')
  L.append(f'_tunnel = box(1.2,2.0,2.8, at=(-0.9,0,1.4)) | {DARK}')
  L.append(f'_rust = [box(0.06,{W},0.05, at=(0.0,0,z)) for z in [0.4,0.8,1.2,1.6,2.0,2.4]] | cut(box(1,2.1,2.95, at=(0,0,1.45))) | {TUFO2}')
  L.append(f'_archf = arc_tube(center=(0.02,0,1.9), rx=1.05, rz=1.05, start=0, end=180, r=0.07) | rot(0,0,90) | {WHITE}')
  L.append(f'_corn = box(0.25,{W+0.2},0.16, at=(0.0,0,3.4)) | {TUFO2} | add(box(0.2,{W+0.1},0.12, at=(0.0,0,2.95)) | {TUFO2})')
  moors=[]
  for y in [-1.75,-1.25,1.25,1.75]:
    moors+= [f'cone(0.09,0.13,1.2, z0=0.9) | move(0.08,{y},0)', f'sphere(0.12, segs=14) | scale(0.8,1,1.2) | move(0.08,{y},2.2)', f'sphere(0.09, segs=12, at=(0.1,{y},2.42))',
             f'sphere(0.11, segs=12) | scale(1,1,0.6) | move(0.08,{y},2.52)', f'tube([(0.12,{y-0.12},2.25),(0.18,{y},2.15),(0.12,{y+0.12},2.25)], r=0.04)', f'box(0.3,0.42,0.12, at=(0.05,{y},2.68))']
  L.append('_moors = ['+', '.join(moors[0::6]+moors[1::6]+moors[3::6]+moors[4::6])+f'] | {M("moor",(0.95,0.93,0.88),0.5)} | add(['+', '.join(moors[2::6])+f'] | {M("moorf",(0.35,0.22,0.15),0.6)}) | add(['+', '.join(moors[5::6])+f'] | {WHITE})')
  L.append(f'_ped = [box(0.4,0.45,0.9, at=(0.0,y,0.45)) for y in [-1.5,1.5]] | {TUFO2}')
  # loggia with arched windows above, balcony
  L.append(f'_log = box(1.2,3.2,1.5, at=(-0.75,0,4.2)) | cut([box(0.3,0.42,0.8, at=(-0.15,y,4.15)) | add(cyl(0.21,0.3, axis=x, segs=16, at=(-0.15,y,4.55))) for y in [-1.1,-0.37,0.37,1.1]]) | {TUFO}')
  L.append(f'_logd = [box(0.05,0.42,1.0, at=(-0.35,y,4.25)) for y in [-1.1,-0.37,0.37,1.1]] | {DARK}')
  L.append(f'_balc = box(0.4,3.4,0.08, at=(-0.05,0,3.5)) | add([cyl(0.02,0.3, segs=6, at=(0.1,y*0.17,3.68)) for y in range(-9,10)]) | add(box(0.05,3.4,0.04, at=(0.12,0,3.84))) | {IRON}')
  L.append(f'_eagle = sphere(0.22, segs=16) | scale(0.4,1.4,1.0) | move(0.02,0,2.65) | add(sphere(0.08, segs=10, at=(0.06,0,2.92))) | {M("eagle",(0.12,0.12,0.14),0.4,0.6)}')
  # pyramid roof with green-white majolica, an eagle on top
  L.append(f'_roof = cone(1.85,0.05,2.1, segs=4, z0=4.95) | rot(0,0,45) | scale(0.42,1,1) | move(-0.75,0,0) | {M("majolica",(0.18,0.55,0.35),0.25,0.1)}')
  L.append(f'_roofw = [cone(1.87-0.32*k,1.78-0.32*k,0.06, segs=4, z0=5.15+k*0.36) | rot(0,0,45) | scale(0.42,1,1) | move(-0.75,0,0) for k in range(5)] | {M("majw",(0.95,0.95,0.9),0.3)}')
  L.append(f'_top = sphere(0.12, segs=12, at=(-0.75,0,7.1)) | {M("gold",(1,0.8,0.3),0.25,1.0)}')
  L.append(U('body',['_mass','_tunnel','_rust','_archf','_corn','_moors','_ped','_log','_logd','_balc','_eagle','_roof','_roofw','_top']))
  return '\n'.join(L)+'\n'

# ---------------- Porta Felice: two baroque pylons, open sky between them (the sea is behind)
def pfelice():
  L=['smooth(30)']
  py=[]
  for s in [-1,1]:
    y=s*1.65
    py+= [f'box(1.2,1.3,3.0, at=(0.6,{y},1.5))', f'box(1.0,1.1,1.2, at=(0.6,{y},3.6))', f'box(1.3,1.4,0.15, at=(0.6,{y},3.05))', f'box(1.1,1.2,0.12, at=(0.6,{y},4.25))']
  L.append('_py = ['+', '.join(py)+f'] | {TUFO}')
  det=[]
  for s in [-1,1]:
    y=s*1.65
    det+= [f'box(0.05,0.25,2.6, at=(0.0,{y-0.45},1.5))', f'box(0.05,0.25,2.6, at=(0.0,{y+0.45},1.5))', f'box(0.05,0.5,0.8, at=(-0.02,{y},1.6))',
           f'sphere(0.14, segs=14, at=(0.0,{y},3.6))', f'cone(0.2,0.02,0.5, segs=16, z0=4.31) | move(0.6,{y-0.4},0)', f'cone(0.2,0.02,0.5, segs=16, z0=4.31) | move(0.6,{y+0.4},0)']
  L.append('_det = ['+', '.join(det)+f'] | {WHITE}')
  L.append(f'_pils = [box(0.08,0.12,2.7, at=(-0.02,s*1.65+d,1.45)) for (s,d) in [(-1,-0.55),(-1,0.55),(1,-0.55),(1,0.55)]] | {TUFO2} | add([box(1.2,0.06,2.7, at=(0.6,s*1.0,1.45)) for s in [-1,1]] | {TUFO2})')
  L.append(f'_nich = [box(0.06,0.4,0.7, at=(-0.03,s*1.65,2.2)) | add(cyl(0.2,0.06, axis=x, segs=16, at=(-0.03,s*1.65,2.55))) for s in [-1,1]] | {DARK}')
  L.append(f'_fount = [cyl(0.25,0.12, segs=16, at=(-0.15,s*1.65,0.25)) | add(box(0.2,0.3,0.5, at=(0.0,s*1.65,0.4))) for s in [-1,1]] | {WHITE}')
  L.append(f'_statues = [{statue(-0.05,1.65,3.72,1.3,WHITE,1,-90)}, {statue(-0.05,-1.65,3.72,1.3,WHITE,1,-90)}] | {WHITE}')
  L.append(U('body',['_py','_det','_pils','_nich','_fount','_statues']))
  return '\n'.join(L)+'\n'
for n,f in [('teatro',teatro),('qcanti',qcanti),('pretoria',pretoria),('pnuova',pnuova),('pfelice',pfelice)]:
  open(f'{D}/{n}.sculta','w').write(f())
