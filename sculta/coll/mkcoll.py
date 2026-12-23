import os,math
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.5,m=0.0,e=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  if e: s+=f', emissive=({e[0]},{e[1]},{e[2]}), emissive_strength=1.5'
  return s+')'
def W(name,lines): open(f'{D}/{name}.sculta','w').write('smooth(30)\n'+'\n'.join(lines)+'\n')
# ---------- bicicletta rubata (Bologna): city bike with front basket ----------
FR=M('frame',(0.1,0.55,0.55),0.3,0.5); TY=M('tyre',(0.05,0.05,0.05),0.8); CH=M('chrome',(0.85,0.85,0.88),0.2,0.95)
SD=M('saddle',(0.35,0.2,0.1),0.6); BS=M('basket',(0.75,0.55,0.3),0.7); BK=M('black',(0.08,0.08,0.09),0.5)
R=0.3; wx=0.52; z=R
L=[]
for nm,x in [('f',wx),('r',-wx)]:
  sp=', '.join(f'tube([({x},0,{z}),({x+R*0.92*math.cos(a)},0,{z+R*0.92*math.sin(a)})], r=0.004)' for a in [i*math.pi/8 for i in range(16)])
  L.append(f'_w{nm} = torus({R},0.028, segs=40, rings=10) | rot(90,0,0) | move({x},0,{z}) | {TY} | add(torus({R-0.03},0.012, segs=40, rings=6) | rot(90,0,0) | move({x},0,{z}) | {CH}) | add([{sp}] | {CH}) | add(cyl(0.035,0.08, axis=y, at=({x},0,{z})) | {CH})')
bb=(0.0,0,0.28); st=(-0.12,0,0.78); hd=(0.4,0,0.8)
fr=[(bb,st),(bb,(0.42,0,0.62)),((0.42,0,0.62),hd),(st,(-wx,0,z+0.02)),(bb,(-wx,0,z))]
L.append('_fr = ['+', '.join(f'tube([{a},{b}], r=0.024)' for a,b in fr)+f', tube([{hd},({wx},0.04,{z})], r=0.018), tube([{hd},({wx},-0.04,{z})], r=0.018)] | {FR}')
L.append(f'_seat = tube([{st},(-0.14,0,0.88)], r=0.016) | {CH} | add(loft([(0.88,[(-0.26,-0.05),(-0.06,-0.02),(-0.06,0.02),(-0.26,0.05)]),(0.92,[(-0.25,-0.07),(-0.07,-0.025),(-0.07,0.025),(-0.25,0.07)])], segs=4) | {SD})')
L.append(f'_bar = tube([(0.38,0,0.8),(0.38,0,0.95)], r=0.016) | {CH} | add(tube([(0.33,-0.25,0.97),(0.38,-0.1,0.95),(0.38,0.1,0.95),(0.33,0.25,0.97)], r=0.014) | {CH}) | add([cyl(0.02,0.1, axis=y, at=(0.33,s*0.27,0.97)) for s in [-1,1]] | {BK})')
L.append(f'_bask = box(0.24,0.32,0.18, at=(0.56,0,0.84)) | bevel(all,0.02,segs=2) | {BS} | add(box(0.2,0.28,0.02, at=(0.56,0,0.935)) | {M("inside",(0.3,0.2,0.1),0.8)})')
L.append(f'_crank = cyl(0.07,0.03, axis=y, at=(0,0.06,0.28)) | {CH} | add(tube([(0,0.06,0.28),({-wx},0.06,{z})], r=0.008) | {BK}) | add([box(0.03,0.02,0.17, at=(0.0,s*0.1,0.28+s*0.06)) for s in [-1,1]] | {BK})')
L.append('_fend = ['+', '.join('tube(['+','.join(f'({round(x+(R+0.05)*math.cos(a),4)},0,{round(z+(R+0.05)*math.sin(a),4)})' for a in [math.radians(d) for d in range(30,151,20)])+'], r=0.02)' for x in [wx,-wx])+'] | '+FR+' | add(tube([(0.42,0,0.66),(0.5,0,0.76)], r=0.012) | '+CH+')')
L.append(f'_lock = torus(0.07,0.012, segs=20, rings=6) | rot(90,0,0) | move(-0.3,0,0.56) | {M("lock",(1,0.8,0.05),0.3,0.6)}')
L.append('bici = _wf | add(_wr) | add(_fr) | add(_seat) | add(_bar) | add(_bask) | add(_crank) | add(_fend) | add(_lock)')
W('bici',L)
# ---------- cornetto rosso (Napoli) ----------
RD=M('red',(0.85,0.03,0.04),0.12,0.1); GD=M('gold',(1,0.78,0.25),0.2,1.0)
pts=[(0,0,-0.05)]
for i in range(13):
  t=i/12; a=t*t*1.7
  pts.append((round(0.3*(1-math.cos(a)),4),0,round(0.02+0.6*t,4)))
circ=', '.join(f'({round(0.1*math.cos(i*math.pi/10),4)},{round(0.1*math.sin(i*math.pi/10),4)})' for i in range(20))
L=[f'_horn = sweep([{circ}], [{", ".join(str(p) for p in pts)}], scale_end=0.05, twist=90) | {RD}',
   f'_cap = cyl(0.115,0.1, z0=-0.1) | bevel(all,0.01,segs=2) | {GD} | add(torus(0.11,0.015, segs=32, rings=6) | move(0,0,0.0) | {GD}) | add(torus(0.11,0.015, segs=32, rings=6) | move(0,0,-0.1) | {GD})',
   f'_ring = torus(0.04,0.01, segs=20, rings=6) | rot(90,0,0) | move(0,0,-0.14) | {GD}',
   'cornetto = _horn | add(_cap) | add(_ring)']
W('cornetto',L)
# ---------- borsa rubata (Milano): luxury handbag ----------
LE=M('leather',(0.55,0.05,0.12),0.35,0.1); GD2=M('gold',(1,0.8,0.3),0.2,1.0); LN=M('lining',(0.95,0.88,0.7),0.6)
L=[f'_body = loft([(0.0,[(-0.25,-0.1),(0.25,-0.1),(0.25,0.1),(-0.25,0.1)]),(0.34,[(-0.2,-0.08),(0.2,-0.08),(0.2,0.08),(-0.2,0.08)])], segs=4) | bevel(all,0.03,segs=3) | {LE}',
   f'_flap = box(0.41,0.02,0.2, at=(0,-0.085,0.24)) | bevel(all,0.008,segs=2) | {LE}',
   f'_clasp = box(0.08,0.02,0.05, at=(0,-0.1,0.16)) | bevel(all,0.01,segs=2) | {GD2} | add(cyl(0.018,0.02, axis=y, at=(0,-0.112,0.16)) | {GD2})',
   f'_hand = tube([(-0.13,0,0.33),(-0.12,0,0.45),(-0.06,0,0.53),(0.06,0,0.53),(0.12,0,0.45),(0.13,0,0.33)], r=0.018) | {GD2}',
   f'_stitch = [box(0.42,0.004,0.004, at=(0,-0.091,z)) for z in [0.06,0.12]] | {LN}',
   f'_tag = box(0.08,0.004,0.05, at=(0.16,-0.13,0.38)) | {LN} | add(tube([(0.13,0,0.45),(0.16,-0.13,0.40)], r=0.003) | {GD2})',
   '_feet = ['+', '.join(f'sphere(0.015, at=({x},{y},0.0))' for x in [-0.2,0.2] for y in [-0.07,0.07])+f'] | {GD2}',
   'borsa = _body | add(_flap) | add(_clasp) | add(_hand) | add(_stitch) | add(_tag) | add(_feet)']
W('borsa',L)
