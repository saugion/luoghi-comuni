def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
# head with face, looking +x; origin at neck base
def head(skin, hair, cap, glasses=1) = [
  cyl(0.05, 0.1, z0=-0.02) | mat("skin", color=skin, roughness=0.6, metallic=0.0),
  sphere(0.11, segs=32) | scale(1.0,0.88,1.12) | move(0.0,0,0.15) | mat("skin", color=skin, roughness=0.6, metallic=0.0),
  sphere(0.03, segs=16) | scale(1.2,0.9,1) | move(0.105,0,0.14) | mat("skin", color=skin, roughness=0.6, metallic=0.0),
  [sphere(0.028, segs=12) | scale(0.5,1,1.2) | move(0,s*0.097,0.15) for s in [-1,1]] | mat("skin", color=skin, roughness=0.6, metallic=0.0),
  box(0.03,0.1,0.028) | bevel(all,0.012,segs=2) | move(0.1,0,0.105) | mat("hair", color=hair, roughness=0.9, metallic=0.0),
  box(0.02,0.07,0.012) | move(0.1,0,0.07) | mat("mouth", color=(0.45,0.12,0.12), roughness=0.6, metallic=0.0),
  sphere(0.112, segs=28) | scale(1.0,0.9,0.7) | move(-0.01,0,0.19) | mat("hair", color=hair, roughness=0.9, metallic=0.0),
  cyl(0.118, 0.07, segs=32, z0=0.2) | scale(1.02,0.92,1) | mat("cap", color=cap, roughness=0.7, metallic=0.0),
  sphere(0.118, segs=28) | scale(1.02,0.92,0.45) | move(0,0,0.27) | mat("cap", color=cap, roughness=0.7, metallic=0.0),
  extrude2d([(0.0,-0.1),(0.1,-0.09),(0.17,-0.05),(0.19,0),(0.17,0.05),(0.1,0.09),(0.0,0.1)], 0.205, 0.22) | mat("cap", color=cap, roughness=0.7, metallic=0.0),
  box(0.035,0.2,0.04) | bevel(all,0.01,segs=2) | move(0.1,0,0.165) | mat("shades", color=(0.03,0.03,0.04), roughness=0.08, metallic=0.6)]
# standing torso (no arms/legs); origin at the feet
def torso(shirt, vest, pants, belly=0.0) = [
  loft([ell(0.9,0.12,0.17), ell(1.05,0.14+belly,0.18), ell(1.2,0.13+belly*0.6,0.19), ell(1.36,0.12,0.21), ell(1.46,0.09,0.17)], segs=28) | mat("shirt", color=shirt, roughness=0.8, metallic=0.0),
  loft([ell(1.0,0.155+belly,0.195), ell(1.2,0.145+belly*0.6,0.205), ell(1.38,0.13,0.225), ell(1.44,0.11,0.2)], segs=28) | mat("vest", color=vest, roughness=0.5, metallic=0.0),
  [loft([ell(z-0.015,0.158+belly*(1.5-z),0.208), ell(z+0.015,0.158+belly*(1.5-z),0.208)], segs=28) for z in [1.1,1.25]] | mat("reflect", color=(0.85,0.88,0.9), roughness=0.2, metallic=0.8),
  loft([ell(0.82,0.13,0.18), ell(0.95,0.13,0.18)], segs=28) | mat("pants", color=pants, roughness=0.85, metallic=0.0),
  torus(0.075, 0.007, segs=32, rings=8) | scale(1,1.1,1) | rot(0,-20,0) | move(0.02,0,1.45) | mat("gold", color=(1,0.8,0.3), roughness=0.25, metallic=1.0)]
def arm(s, shirt, skin, ang=0) = [
  tube([(0,s*0.215,1.42),(0.01,s*0.235,1.2)], r=0.055) | mat("shirt", color=shirt, roughness=0.8, metallic=0.0),
  cone(0.034, 0.042, 0.32, z0=0.88) | move(0.01,s*0.235,0) | mat("skin", color=skin, roughness=0.6, metallic=0.0),
  sphere(0.045, segs=16) | scale(1,0.7,1.2) | move(0.015,s*0.235,0.86) | mat("skin", color=skin, roughness=0.6, metallic=0.0)]
def leg(s, pants, shoe) = [
  cone(0.058, 0.075, 0.84, z0=0.08) | move(0,s*0.095,0) | mat("pants", color=pants, roughness=0.85, metallic=0.0),
  box(0.27,0.11,0.085) | bevel(all,0.03,segs=2) | move(0.05,s*0.095,0.045) | mat("shoe", color=shoe, roughness=0.35, metallic=0.1)]
