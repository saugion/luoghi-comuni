import os
D=os.path.dirname(os.path.abspath(__file__))
def M(n,c,r=0.5,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
GL=M('glass',(0.08,0.1,0.13),0.05,0.3); TY=M('tyre',(0.05,0.05,0.05),0.8); RIM=M('rim',(0.75,0.76,0.78),0.25,0.9)
HL=M('headl',(1,0.97,0.85),0.1,0.0); TL=M('taill',(0.8,0.05,0.05),0.2); CH=M('chrome',(0.8,0.8,0.82),0.2,0.9); BK=M('trim',(0.06,0.06,0.07),0.6)
def car(name,L,W,H0,H1,cab0,cab1,col,wr=0.16,extra=[],met=0.4):
  P=M('paint',col,0.25,met)
  z0=wr*0.75
  s=[]
  s.append(f'_lo = box({L},{W},{H0}) | bevel(all,{min(0.08,H0*0.4)},segs=3) | move(0,0,{z0+H0/2}) | {P}')
  ch=H1-H0
  # cabin: tapered loft from body top
  t0=z0+H0-0.01; t1=z0+H1
  fx0,fx1=cab0+ch*0.9,cab1-ch*0.6
  s.append(f'_cab = loft([({t0}, [({cab0},{-W/2+0.03}),({cab1},{-W/2+0.03}),({cab1},{W/2-0.03}),({cab0},{W/2-0.03})]), ({t1-0.02}, [({fx0},{-W/2+0.08}),({fx1},{-W/2+0.08}),({fx1},{W/2-0.08}),({fx0},{W/2-0.08})])], segs=4) | {GL}')
  s.append(f'_roof = box({fx1-fx0+0.02},{W-0.14},0.03, at=({(fx0+fx1)/2},0,{t1-0.012})) | bevel(all,0.01,segs=1) | {P}')
  pil=[]
  for sy in [-1,1]:
    y0=sy*(W/2-0.035); y1=sy*(W/2-0.085)
    pil.append(f'tube([({cab1-0.01},{y0},{t0+0.01}),({fx1},{y1},{t1-0.02})], r=0.018)')
    pil.append(f'tube([({cab0+0.01},{y0},{t0+0.01}),({fx0},{y1},{t1-0.02})], r=0.022)')
    pil.append(f'tube([({(cab0+cab1)/2},{y0},{t0+0.01}),({(fx0+fx1)/2},{y1},{t1-0.02})], r=0.015)')
  s.append('_pil = ['+', '.join(pil)+f'] | {P}')
  s.append(f'_gl = box(0.01,0.01,0.01, at=(0,0,{z0+0.1})) | {P}')
  s.append(f'_hl = [box(0.03,{W*0.2},0.06, at=({L/2-0.005},sy*{W*0.33},{z0+H0*0.7})) for sy in [-1,1]] | {HL}')
  s.append(f'_tl = [box(0.03,{W*0.18},0.05, at=({-L/2+0.005},sy*{W*0.34},{z0+H0*0.72})) for sy in [-1,1]] | {TL}')
  s.append(f'_bump = [box(0.06,{W+0.02},0.06, at=(sx*{L/2},0,{z0+0.05})) for sx in [-1,1]] | {BK}')
  s.append(f'_grill = box(0.02,{W*0.4},0.06, at=({L/2+0.002},0,{z0+H0*0.45})) | {BK}')
  s.append(f'_mir = [box(0.04,0.05,0.035, at=({cab0+0.06},sy*{W/2+0.02},{z0+H0+0.05})) for sy in [-1,1]] | {P}')
  s.append(f'_plate = [box(0.012,0.13,0.035, at=(sx*{L/2+0.03},0,{z0+0.1})) for sx in [-1,1]] | {M("plate",(0.95,0.95,0.95),0.4)}')
  s.append('_handles = ['+', '.join(f'box(0.04,0.012,0.012, at=({x},{sy*(W/2+0.002)},{z0+H0*0.85}))' for x in [cab0*0.3+cab1*0.7, cab0*0.7+cab1*0.3] for sy in [-1,1])+f'] | {CH}')
  parts='_lo | add(_cab) | add(_roof) | add(_pil) | add(_gl) | add(_hl) | add(_tl) | add(_bump) | add(_grill) | add(_mir) | add(_plate) | add(_handles)'
  for i,e in enumerate(extra): s.append(f'_x{i} = {e}'); parts+=f' | add(_x{i})'
  s.append(f'body = {parts}')
  wx=L/2-wr*1.45
  for nm,x,y in [('fl',wx,1),('fr',wx,-1),('rl',-wx,1),('rr',-wx,-1)]:
    yy=y*(W/2-0.045)
    s.append(f'wheel_{nm} = cyl({wr},0.09, axis=y, segs=28, at=({x},{yy},{wr})) | {TY} | add(cyl({wr*0.62},0.095, axis=y, segs=20, at=({x},{yy},{wr})) | {RIM}) | add([box(0.02,0.1,{wr*1.1}, at=({x},{yy},{wr})) | rot(0,a,0) | move(0,0,0) for a in [0]] | {RIM}) | pivot(({x},{yy},{wr}))')
  open(f'{D}/{name}.sculta','w').write('smooth(30)\n'+'\n'.join(s)+'\n')
car('taxi',1.3,0.56,0.26,0.44,-0.35,0.28,(0.96,0.96,0.94),extra=[
 f'box(0.16,0.07,0.06) | bevel(all,0.02,segs=2) | move(-0.05,0,{0.16*0.75+0.46}) | {M("taxisign",(1,0.95,0.6),0.3)}',
 f'text3d("TAXI", height=0.035, depth=0.01) | rot(90,0,90) | move(0.031,0,{0.16*0.75+0.46}) | move(-0.05,0,0) | {BK}',
 f'box(0.5,0.005,0.03, at=(0,0.283,{0.16*0.75+0.12})) | {M("stripe",(0.1,0.55,0.35),0.4)}',
 f'box(0.5,0.005,0.03, at=(0,-0.283,{0.16*0.75+0.12})) | {M("stripe",(0.1,0.55,0.35),0.4)}'])
car('suv',1.42,0.62,0.34,0.6,-0.5,0.3,(0.04,0.04,0.05),wr=0.19,met=0.7,extra=[
 f'[box(0.6,0.02,0.02, at=(-0.12,y,{0.19*0.75+0.6+0.02})) for y in [-0.2,0.2]] | {CH}'])
car('panda',1.05,0.52,0.26,0.47,-0.38,0.2,(0.85,0.12,0.1),wr=0.14)
car('lambo',1.4,0.64,0.18,0.31,-0.32,0.22,(1.0,0.5,0.02),wr=0.15,met=0.5,extra=[
 f'box(0.1,0.58,0.03, at=(-0.66,0,{0.15*0.75+0.32})) | {BK}',
 f'[box(0.03,0.02,0.1, at=(-0.64,y,{0.15*0.75+0.25})) for y in [-0.22,0.22]] | {BK}'])
