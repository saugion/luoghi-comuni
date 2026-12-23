f=lambda v:f'{v:.3f}'
out=[]
# sirens at the 4 corners of the lower tier, with water jets
sir=[];jets=[];putti=[]
for sx in (-1,1):
  for sy in (-1,1):
    cx,cy=sx*0.47,sy*0.47; ox,oy=sx*0.12,sy*0.12  # outward
    sir.append(f'loft([ell(0.42,0.06,0.05,{f(cy)},{f(cx)}), ell(0.52,0.065,0.05,{f(cy+oy*0.15)},{f(cx+ox*0.15)}), ell(0.62,0.055,0.045,{f(cy+oy*0.25)},{f(cx+ox*0.25)})], segs=20)')
    sir.append(f'sphere(0.045, segs=18, at=({f(cx+ox*0.3)},{f(cy+oy*0.3)},0.68))')
    sir.append(f'tube([({f(cx)},{f(cy)},0.42),({f(cx+ox*0.8)},{f(cy+oy*0.8)},0.38),({f(cx+ox*1.2)},{f(cy+oy*0.4)},0.44),({f(cx+ox*1.0)},{f(cy)},0.52)], r=0.03)')
    sir.append(f'sphere(0.03, segs=12, at=({f(cx+ox*0.25-sy*0.02*0)},{f(cy+oy*0.25)},0.585))')
    jets.append(f'tube([({f(cx+ox*0.5)},{f(cy+oy*0.5)},0.58),({f(cx+ox*1.6)},{f(cy+oy*1.6)},0.6),({f(cx+ox*2.6)},{f(cy+oy*2.6)},0.45),({f(cx+ox*3.2)},{f(cy+oy*3.2)},0.3)], r=0.012)')
    # putto with dolphin on the middle tier corner
    px,py=sx*0.33,sy*0.33
    putti.append(f'loft([ell(1.36,0.035,0.035,{f(py)},{f(px)}), ell(1.45,0.04,0.04,{f(py)},{f(px)}), ell(1.5,0.03,0.03,{f(py)},{f(px)})], segs=16)')
    putti.append(f'sphere(0.035, segs=14, at=({f(px)},{f(py)},1.54))')
    putti.append(f'tube([({f(px-sx*0.05)},{f(py)},1.37),({f(px+sx*0.07)},{f(py+sy*0.04)},1.36),({f(px+sx*0.11)},{f(py+sy*0.09)},1.42)], r=0.022)')
out.append('sirens = ['+', '.join(sir)+'] | mat("bronze", color=(0.36,0.32,0.2), roughness=0.35, metallic=0.85)')
out.append('putti = ['+', '.join(putti)+'] | mat("bronze", color=(0.36,0.32,0.2), roughness=0.35, metallic=0.85)')
out.append('jets = ['+', '.join(jets)+'] | mat("jet", color=(0.75,0.9,1.0), roughness=0.05, metallic=0.0, alpha=0.5, emissive=(0.3,0.45,0.55), emissive_strength=0.8)')
# Neptune, 1.0 tall, facing +y, on top at z0=1.57
Z=1.57
def P(x,y,z): return f'({f(-x)},{f(y)},{f(z+Z)})'
nep=[]
nep.append(f'tube([{P(-0.06,0,0.5)},{P(-0.065,0,0.27)}], r=0.058)')
nep.append(f'tube([{P(-0.065,0,0.27)},{P(-0.07,-0.01,0.05)}], r=0.043)')
nep.append(f'tube([{P(0.065,0,0.5)},{P(0.09,0.07,0.28)}], r=0.058)')
nep.append(f'tube([{P(0.09,0.07,0.28)},{P(0.1,0.03,0.05)}], r=0.043)')
for x,y in ((-0.065,0),(0.09,0.07)): nep.append(f'sphere(0.043, segs=16, at={P(x,y,0.275)})')
for x,y in ((-0.07,0.02),(0.1,0.05)): nep.append(f'box(0.07,0.13,0.04) | bevel(all,0.015,segs=2) | move({f(-x)},{f(y)},{f(Z+0.03)})')
nep.append(f'sphere(0.1, segs=24) | scale(1.15,0.8,0.7) | move(0,0,{f(Z+0.52)})')
nep.append(f'loft([ell({f(Z+0.5)},0.105,0.07), ell({f(Z+0.6)},0.1,0.065), ell({f(Z+0.7)},0.115,0.075), ell({f(Z+0.79)},0.155,0.09), ell({f(Z+0.85)},0.12,0.07)], segs=28)')
for sx in (-1,1):
  nep.append(f'sphere(0.055, segs=16) | scale(1,0.6,0.8) | move({f(-sx*0.055)},0.045,{f(Z+0.75)})')
  nep.append(f'sphere(0.055, segs=16, at={P(sx*0.135,0,0.81)})')
nep.append(f'cyl(0.036, 0.08, at={P(0,0,0.88)})')
nep.append(f'sphere(0.062, segs=24) | scale(0.95,1.0,1.15) | move(0,0.005,{f(Z+0.96)})')
nep.append(f'sphere(0.05, segs=18) | scale(1,0.8,1.1) | move(0,0.035,{f(Z+0.9)})')
nep.append(f'sphere(0.064, segs=20) | scale(1.0,1.02,0.75) | move(0,-0.008,{f(Z+0.985)})')
nep.append(f'loft([ell({f(Z+0.47)},0.125,0.09), ell({f(Z+0.52)},0.13,0.095), ell({f(Z+0.56)},0.12,0.085)], segs=28)')
# left arm: the famous outstretched hand, palm down
nep.append(f'tube([{P(0.135,0,0.81)},{P(0.22,0.12,0.79)},{P(0.32,0.22,0.77)}], r=0.04)')
nep.append(f'box(0.07,0.06,0.016) | bevel(all,0.006) | rot(0,0,-45) | move(-0.35,0.25,{f(Z+0.765)})')
# right arm down to the trident
nep.append(f'tube([{P(-0.135,0,0.81)},{P(-0.2,0.03,0.66)},{P(-0.235,0.07,0.58)}], r=0.04)')
nep.append(f'sphere(0.03, segs=12, at={P(-0.24,0.075,0.57)})')
out.append('neptune = ['+', '.join(nep)+'] | mat("bronze_n", color=(0.33,0.3,0.19), roughness=0.32, metallic=0.88)')
tri=[f'cyl(0.012, 1.45, at=(0.245,0.075,{f(Z+0.6)}))',
     f'box(0.17,0.02,0.025, at=(0.245,0.075,{f(Z+1.32)}))',
     f'cyl(0.009, 0.18, at=(0.245,0.075,{f(Z+1.42)}))',
     f'cyl(0.009, 0.14, at=(0.165,0.075,{f(Z+1.4)}))', f'cyl(0.009, 0.14, at=(0.325,0.075,{f(Z+1.4)}))',
     f'cone(0.02,0.001,0.05) | move(0.245,0.075,{f(Z+1.53)})', f'cone(0.018,0.001,0.045) | move(0.165,0.075,{f(Z+1.49)})', f'cone(0.018,0.001,0.045) | move(0.325,0.075,{f(Z+1.49)})']
out.append('trident = ['+', '.join(tri)+'] | mat("bronze_n", color=(0.33,0.3,0.19), roughness=0.32, metallic=0.88)')
open('neptune.sculta','a').write('\n'.join(out)+'\n')
