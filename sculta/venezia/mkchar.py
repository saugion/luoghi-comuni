# Venezia characters for Portici 2026 (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# murano   - enemy: pushy vendor of fake Murano glass (striped shirt, fake gondolier hat, tray of glass)
# ambulante- enemy: pushy vendor of light-up gondolas and plastic masks "made in China"
# turista / turista2 / guida - harmless tourists (pests, not targets); the "shirt" material gets tinted in game
# maschera / dama - harmless carnival masks
# gondoliere - rows a gondola (arm_row = both arms + oar, animated)
import os,math,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
def M(n,c,r=0.7,m=0.0,e=None,es=1.0):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  if e: s+=f', emissive=({e[0]},{e[1]},{e[2]})'
  return s+')'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
smooth(45)
'''
GOLD=M("gold",(1,0.8,0.3),0.22,1.0)
SHADES=M("shades",(0.02,0.02,0.03),0.05,0.8)
STRAW=M("straw",(0.93,0.8,0.48),0.85)
def face(skin,grin=False,eyes=True):
  S=M('skin',skin,0.6)
  L=[f'_neck = cyl(0.06, 0.1, z0=-0.02) | {S}',
     f'_skull = sphere(0.11, segs=32) | scale(1.0,0.9,1.1) | move(0.0,0,0.15) | {S}',
     f'_jowl = sphere(0.1, segs=24) | scale(0.95,1.0,0.7) | move(0.02,0,0.075) | {S}',
     f'_nose = sphere(0.032, segs=16) | scale(1.4,0.9,1.1) | move(0.108,0,0.13) | {S}',
     f'_ears = [sphere(0.027, segs=12) | scale(0.5,1,1.25) | move(-0.005,s*0.098,0.15) for s in [-1,1]] | {S}']
  if grin: L.append(f'_mouth = box(0.02,0.075,0.022, at=(0.1,0,0.085)) | bevel(all,0.008,segs=1) | {M("mouth",(0.35,0.08,0.08),0.6)} | add(box(0.022,0.06,0.008, at=(0.104,0,0.092)) | {M("teeth",(0.97,0.96,0.9),0.3)})')
  else: L.append(f'_mouth = box(0.012,0.05,0.008, at=(0.103,0,0.088)) | {M("mouth",(0.5,0.18,0.18),0.6)}')
  if eyes:
    L.append(f'_eyes = [sphere(0.014, segs=12, at=(0.096,s*0.037,0.16)) for s in [-1,1]] | {M("eyew",(0.95,0.95,0.95),0.3)}')
    L.append(f'_pup = [sphere(0.008, segs=10, at=(0.107,s*0.037,0.16)) for s in [-1,1]] | {M("pupil",(0.08,0.05,0.03),0.2)}')
  return L
FACE='_neck | add(_skull) | add(_jowl) | add(_nose) | add(_ears) | add(_mouth)'
FACEE=FACE+' | add(_eyes) | add(_pup)'
# torso profile (z, half-depth a, half-width b): shoulders at 1.42
TP=[(0.86,0.14,0.185),(1.0,0.145,0.19),(1.15,0.15,0.2),(1.3,0.135,0.215),(1.42,0.1,0.18)]
def tprof(z):
  for (z0,a0,b0),(z1,a1,b1) in zip(TP,TP[1:]):
    if z0<=z<=z1:
      t=(z-z0)/(z1-z0); return a0+(a1-a0)*t,b0+(b1-b0)*t
  return TP[-1][1],TP[-1][2]
def torso(name,col,stripes=None,belly=1.0):
  L=[f'{name} = loft(['+', '.join(f'ell({z},{a*(belly if 0.95<z<1.25 else 1):.3f},{b})' for z,a,b in TP)+f'], segs=28) | {M("shirt",col,0.75)}']
  if stripes:
    bands=[]
    for z in [0.9+i*0.07 for i in range(8)]:
      a0,b0=tprof(z);a1,b1=tprof(z+0.032)
      bands.append(f'loft([ell({z:.3f},{a0*(belly if 0.95<z<1.25 else 1)+0.005:.3f},{b0+0.005:.3f}), ell({z+0.032:.3f},{a1*(belly if 0.95<z<1.25 else 1)+0.005:.3f},{b1+0.005:.3f})], segs=28)')
    L.append(f'{name}s = ['+', '.join(bands)+f'] | {M("stripe",stripes,0.75)}')
  return L
def legs(pants,shoe,sock=None,shorts=False,sandal=False):
  L=[]
  for n,s in [('leg_l',1),('leg_r',-1)]:
    if shorts:
      p=f'cone(0.075, 0.085, 0.28, z0=0.64) | move(0,{s}*0.095,0) | {M("pants",pants,0.85)} | add(cone(0.042, 0.055, 0.56, z0=0.1) | move(0.01,{s}*0.095,0) | {M("skin",SKIN_T,0.6)})'
    else:
      p=f'cone(0.06, 0.08, 0.78, z0=0.14) | move(0,{s}*0.095,0) | {M("pants",pants,0.85)}'
    if sock: p+=f' | add(cone(0.046,0.048,0.14, z0=0.04) | move(0.01,{s}*0.095,0) | {M("sock",sock,0.9)})'
    if sandal: p+=f' | add(box(0.27,0.11,0.035) | bevel(all,0.012,segs=1) | move(0.05,{s}*0.095,0.018) | {M("sandal",(0.4,0.26,0.14),0.7)}) | add(box(0.2,0.1,0.05) | bevel(all,0.02,segs=1) | move(0.06,{s}*0.095,0.05) | {M("sock",sock or (1,1,1),0.9)}) | add(box(0.03,0.112,0.03, at=(0.08,{s}*0.095,0.06)) | {M("sandal",(0.4,0.26,0.14),0.7)})'
    else: p+=f' | add(box(0.29,0.11,0.09) | bevel(all,0.04,segs=2) | move(0.06,{s}*0.095,0.045) | {M("shoe",shoe,0.4)})'
    L.append(f'{n} = {p} | pivot((0,{s}*0.095,0.92))')
  return L
SKIN_T=(0.95,0.62,0.5)   # tourists: sunburnt

# ---------------- the Murano vendor and the other people, on the shared caricature body (../personaggi.py)
# The other cities still load the helpers above this line, up to here, from this file.
# The foes (vetraio, ambulante) walk with arm_l swung forward by the game: what they must show upright is in arm_r.
STRAWC=(0.86,0.66,0.28)

def murano():
  skin=(0.78,0.52,0.36); hair=(0.06,0.05,0.05); white=(0.95,0.95,0.93); red=(0.8,0.05,0.08)
  body=P.Part(); P.torso(body,white,(0.04,0.04,0.055),1.25); P.shirt_stripes(body,(0.05,0.09,0.42),1.25)
  P.head(body,skin,hair,'smug'); P.moustache(body,hair,1.25)
  P.cap_hair(body,hair,0.5,(0.95,1.02,0.72)); P.brim_hat(body,STRAWC,red)
  body.add('torus(0.1,0.032, segs=24, rings=8) | scale(1,1.15,1) | move(0.01,0,1.22)',P.M("scarf",red,0.7))
  body.add(P.pipe([(0.1,0.05,1.21),(0.17,0.07,1.09),(0.165,0.08,1.0)],0.03),P.M("scarf",red,0.7))
  # thrown vase
  a=P.Part(); hand=P.arm(a,1,'down',white,skin)
  blue=P.M("glassb",(0.08,0.45,0.95),0.05,0.2,(0.02,0.14,0.45)); x,y,z=hand
  a.add(P.ball(0.075,(x+0.04,y,z-0.07),(1,1,1.1),14),blue)
  a.add(f'cyl(0.028,0.13, segs=12, at={P.V((x+0.04,y,z-0.17))})',blue)
  a.add(f'torus(0.04,0.013, segs=16, rings=8) | move{P.V((x+0.04,y,z-0.235))}',blue)
  # the tray of "Murano" glass
  t=P.Part(); hand=P.arm(t,-1,'low',white,skin); x,y,z=hand; wood=P.M("tray",(0.24,0.14,0.08),0.5)
  cx,cy,cz=x+0.05,y-0.03,z+0.075
  t.add(f'box(0.34,0.36,0.03, at={P.V((cx,cy,cz))})',wood)
  for dy in (-0.175,0.175): t.add(f'box(0.34,0.014,0.06, at={P.V((cx,cy+dy,cz+0.025))})',wood)
  cols=[(0.95,0.12,0.3),(0.1,0.85,0.35),(1.0,0.7,0.08),(0.7,0.2,0.95),(0.1,0.55,0.95),(1.0,0.4,0.05)]
  for i,c in enumerate(cols):
    gx,gy=cx-0.085+0.17*(i//3),cy-0.11+0.11*(i%3); g=P.M(f"glass{i}",c,0.05,0.2,tuple(v*0.4 for v in c))
    t.add(P.ball(0.043,(gx,gy,cz+0.052),(1,1,1),10),g)
    t.add(f'cone(0.012,0.028,0.07, segs=10, z0={cz+0.08:.3f}) | move{P.V((gx,gy,0))}',g)
  return body,{1:a,-1:t},P.legs_pair((0.04,0.04,0.055),(0.06,0.045,0.04))

def ambulante():
  skin=(0.55,0.36,0.24); hair=(0.04,0.03,0.03); white=(0.95,0.95,0.93); red=(0.75,0.05,0.08); khaki=(0.5,0.42,0.24)
  body=P.Part(); P.torso(body,white,khaki); P.shirt_stripes(body,red)
  P.head(body,skin,hair,'happy'); P.cap_hair(body,hair,0.5,(0.95,1.02,0.72)); P.brim_hat(body,STRAWC,(0.08,0.16,0.55))
  body.add('box(0.09,0.26,0.11, at=(0.16,0,0.84)) | bevel(all,0.035,segs=2)',P.M("bag",(0.85,0.7,0.06),0.4))
  body.add('box(0.008,0.2,0.018, at=(0.207,0,0.865))',P.M("zip",(0.08,0.08,0.08),0.4))
  # the board of plastic masks on his back
  body.add('box(0.04,0.52,0.54, at=(-0.22,0,1.03))',P.M("board",(0.45,0.29,0.15),0.8))
  for i,c in enumerate([(0.95,0.8,0.15),(0.9,0.1,0.15),(0.95,0.95,0.95),(0.1,0.3,0.9),(0.1,0.7,0.3),(0.85,0.3,0.85)]):
    y,z=-0.17+(i%3)*0.17,0.92+(i//3)*0.23
    body.add(P.ball(0.075,(-0.25,y,z),(0.45,1,1.1),10),P.M(f"mask{i}",c,0.25,0.3))
    for s in (-1,1): body.add(P.ball(0.017,(-0.283,y+s*0.028,z+0.015),segs=8),P.M("hole",(0.02,0.02,0.02),0.8))
  # selfie stick, waved in your face
  a=P.Part(); hand=P.arm(a,1,'down',white,skin); x,y,z=hand
  a.add(P.pipe([(x,y,z+0.02),(x+0.02,y,z-0.45)],0.014),P.M("stick",(0.1,0.1,0.11),0.35,0.6))
  a.add(f'box(0.09,0.13,0.03, at={P.V((x+0.03,y,z-0.47))}) | bevel(all,0.008,segs=1)',P.M("phone",(0.3,0.75,1.0),0.15,0.3,(0.1,0.3,0.5)))
  # a bunch of light-up gondolas
  g=P.Part(); hand=P.arm(g,-1,'low',white,skin); x,y,z=hand
  for i,c in enumerate([(1,0.2,0.7),(0.2,0.6,1),(0.3,1,0.4),(1,0.85,0.2)]):
    tx,ty,tz=x+0.04+0.02*(i%2),y-0.25+i*0.095,z+0.21+0.045*(i%3)
    g.add(P.pipe([(x,y,z),(tx,ty,tz)],0.008),P.M("rod",(0.9,0.9,0.9),0.4))
    led=P.M(f"led{i}",c,0.3,0.0,c)
    g.add(P.pipe([(tx-0.1,ty,tz+0.075),(tx-0.06,ty,tz+0.012),(tx,ty,tz),(tx+0.06,ty,tz+0.012),(tx+0.11,ty,tz+0.1)],0.024),led)
  return body,{1:a,-1:g},P.legs_pair(khaki,(0.92,0.92,0.94))

def tourist_arm(s,pose,skin,shirt):
  """Bare arm with a short sleeve in the shirt material, which the game recolours."""
  a=P.Part(); hand=P.arm(a,s,pose,skin,skin,cuff=False)
  elbow={'down':(0.008,s*0.275,0.98),'low':(0.022,s*0.275,0.98),'raised':(0.04,s*0.3,1.135),'high':(0.02,s*0.32,1.3)}[pose]
  a.add(P.pipe([(0,s*0.2,1.17),elbow],0.082),P.M("shirt",shirt,0.85))
  return a,hand

def turista():
  skin=SKIN_T; hair=(0.45,0.25,0.1); shirt=(0.95,0.4,0.15); khaki=(0.72,0.62,0.4)
  body=P.Part(); P.torso(body,shirt,khaki,1.35)
  P.head(body,skin,hair,'happy'); P.shades(body); P.brim_hat(body,(0.95,0.95,0.9),(0.15,0.3,0.5),0.29,0.19,0.12)
  for y,z in [(-0.12,0.9),(0.13,0.98),(-0.02,1.16),(-0.15,1.08),(0.16,1.14),(0.05,0.87)]:
    body.add(P.ball(0.033,(0.158 if abs(y)<0.1 else 0.13,y,z),(0.5,1,1),8),P.M("flower",(1,0.9,0.25),0.6))
  body.add('box(0.09,0.15,0.1, at=(0.205,0,1.03)) | bevel(all,0.02,segs=1)',P.M("camera",(0.07,0.07,0.08),0.3,0.4))
  body.add('cyl(0.038,0.05, axis=x, segs=14, at=(0.265,0,1.03))',P.M("lens",(0.2,0.35,0.55),0.05,0.6))
  body.add('box(0.18,0.34,0.38, at=(-0.23,0,1.02)) | bevel(all,0.07,segs=2)',P.M("pack",(0.1,0.35,0.75),0.7))
  # the map, held open
  a,hand=tourist_arm(1,'low',skin,shirt); x,y,z=hand
  a.add(f'box(0.02,0.36,0.28) | rot(0,-30,0) | move{P.V((x+0.07,y-0.13,z+0.06))}',P.M("map",(0.96,0.93,0.8),0.8))
  for dy,dz,c in [(-0.07,0.02,(0.2,0.5,0.9)),(0.05,-0.03,(0.3,0.65,0.3)),(0.0,0.06,(0.85,0.15,0.1))]:
    a.add(f'box(0.024,0.11,0.02) | rot(0,-30,0) | move{P.V((x+0.066-dz*0.5,y-0.13+dy,z+0.06+dz))}',P.M("ink"+str(int(c[0]*10)),c,0.7))
  g,hand=tourist_arm(-1,'low',skin,shirt); x,y,z=hand
  g.add(f'cone(0.012,0.05,0.15, segs=12, z0={z-0.04:.3f}) | move({x+0.02:.3f},{y:.3f},0)',P.M("wafer",(0.85,0.55,0.2),0.8))
  for k,c in enumerate([(0.95,0.55,0.65),(0.7,0.9,0.55)]): g.add(P.ball(0.055-k*0.006,(x+0.02,y,z+0.14+k*0.075),segs=12),P.M(f"gelato{k}",c,0.5))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,khaki,(0.4,0.26,0.14),sandal=True)
  return body,{1:a,-1:g},legs

def turista2():
  skin=SKIN_T; hair=(0.92,0.68,0.26); shirt=(0.15,0.7,0.72); pink=(0.95,0.35,0.62)
  body=P.Part(); P.torso(body,shirt,shirt,0.95,buckle=False)
  body.add(f'loft([{P.oval(0.54,0.2,0.25)}, {P.oval(0.82,0.155,0.195)}], segs=20)',P.M("shirt",shirt,0.85))
  P.head(body,skin,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.08,0.85))
  for s in (-1,1): body.add(P.pipe([(-0.08,s*0.19,P.HZ+0.05),(-0.1,s*0.215,P.HZ-0.14),(-0.11,s*0.19,P.HZ-0.24)],0.062),P.M("hair",hair,0.6))
  P.shades(body,0.035); P.brim_hat(body,pink,(0.97,0.97,0.97),0.4,0.18,0.1,0.19)
  body.add(P.pipe([(0.1,-0.19,1.2),(0.17,0.0,1.04),(0.12,0.2,0.86)],0.016),P.M("strap",pink,0.5))
  body.add('box(0.09,0.14,0.17, at=(0.08,0.25,0.82)) | bevel(all,0.02,segs=1)',P.M("bag",(0.96,0.96,0.96),0.6))
  body.add('text3d("I LOVE VE", height=0.026, depth=0.006) | rot(90,0,180) | move(0.08,0.323,0.82)',P.M("red",(0.85,0.05,0.1),0.6))
  a,hand=tourist_arm(1,'down',skin,shirt)
  # selfie stick held up, the phone looking back at her
  r,hand=tourist_arm(-1,'raised',skin,shirt); x,y,z=hand
  r.add(P.pipe([(x,y,z),(x+0.3,y,z+0.34)],0.012),P.M("stick",(0.85,0.85,0.88),0.3,0.7))
  r.add(f'box(0.025,0.11,0.19) | rot(0,35,0) | move{P.V((x+0.33,y,z+0.39))}',P.M("phone",pink,0.2,0.3))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,skin,skin,(0.96,0.96,0.96))
  return body,{1:a,-1:r},legs

def guida():
  skin=(0.88,0.62,0.46); hair=(0.22,0.09,0.04); yellow=(0.98,0.8,0.05); navy=(0.08,0.12,0.3)
  body=P.Part(); P.torso(body,yellow,navy,0.95)
  P.head(body,skin,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.05,0.85))
  body.add(P.ball(0.1,(-0.16,0,P.HZ+0.22),segs=12),P.M("hair",hair,0.6))
  body.add(P.pipe([(0.02,0.215,P.HZ),(0.15,0.19,P.HZ-0.1),(0.235,0.07,P.HZ-0.13)],0.009),P.M("mic",(0.08,0.08,0.08),0.4))
  body.add(P.ball(0.03,(0.237,0.065,P.HZ-0.13),segs=8),P.M("mic",(0.08,0.08,0.08),0.4))
  body.add(P.pipe([(0.1,0.12,1.21),(0.17,0.05,1.07),(0.1,-0.1,1.21)],0.008),P.M("ribbon",(0.85,0.06,0.08),0.6))
  body.add('box(0.012,0.09,0.11, at=(0.168,0.05,1.01))',P.M("badge",(0.98,0.98,0.98),0.6))
  a=P.Part(); P.arm(a,1,'down',yellow,skin)
  # the closed umbrella held high, with a flag and a rubber duck: "follow me!"
  r=P.Part(); x,y,z=P.arm(r,-1,'high',yellow,skin)
  r.add(f'cyl(0.012,0.55, segs=8, at={P.V((x,y,z+0.2))})',P.M("stick",(0.15,0.15,0.16),0.3,0.6))
  r.add(f'cone(0.065,0.012,0.36, segs=10, z0={z+0.16:.3f}) | move({x},{y},0)',P.M("umb",(0.92,0.1,0.5),0.5))
  r.add(f'box(0.008,0.24,0.15, at={P.V((x,y-0.12,z+0.43))})',P.M("flag",(0.1,0.7,0.95),0.6))
  duck=P.M("duck",(1,0.82,0.05),0.4)
  r.add(P.ball(0.065,(x,y,z+0.57),(1.3,1,0.9)),duck)
  r.add(P.ball(0.045,(x+0.055,y,z+0.65),segs=10),duck)
  r.add(f'cone(0.018,0,0.05, segs=6) | rot(0,90,0) | move{P.V((x+0.115,y,z+0.645))}',P.M("beak",(1,0.4,0.03),0.4))
  return body,{1:a,-1:r},P.legs_pair(navy,(0.95,0.95,0.95))

# ---------------- carnival masks: bauta with tricorn and tabarro; dama in a gown with a feathered mask
def maschera():
  L=[COMMON]
  W=M("bauta",(0.97,0.96,0.92),0.25,0.1)
  L.append(f'_face = sphere(0.12, segs=28) | scale(1.0,0.92,1.25) | move(0.03,0,0.15) | {W} | add(box(0.06,0.14,0.08, at=(0.1,0,0.045)) | bevel(all,0.03,segs=2) | {W}) | add(sphere(0.03, segs=12) | scale(1.4,0.8,1.2) | move(0.14,0,0.15) | {W})')
  L.append(f'_holes = [sphere(0.018, segs=10) | scale(0.6,1.3,0.8) | move(0.135,s*0.04,0.19) for s in [-1,1]] | {M("hole",(0.02,0.02,0.02),0.9)}')
  L.append(f'_gold = [tube([(0.13,s*0.02,0.225),(0.12,s*0.065,0.215),(0.1,s*0.09,0.19)], r=0.006) for s in [-1,1]] | {GOLD}')
  L.append(f'_veil = loft([ell(0.0,0.1,0.11,-0.04), ell(0.15,0.12,0.13,-0.04), ell(0.25,0.11,0.12,-0.03)], segs=24) | {M("black",(0.03,0.03,0.035),0.6)}')
  tri=[(0.17,0),(-0.12,0.16),(-0.12,-0.16)]
  L.append(f'_tric = extrude2d([(0.17,0),(0.06,0.12),(-0.14,0.17),(-0.17,0),(-0.14,-0.17),(0.06,-0.12)], z0=0.24, z1=0.33) | {M("black",(0.03,0.03,0.035),0.6)} | add(cyl(0.1,0.05, segs=24, at=(-0.02,0,0.35)) | {M("black",(0.03,0.03,0.035),0.6)}) | add([tube([a,b], r=0.007) for (a,b) in [((0.17,0,0.33),(-0.14,0.17,0.33)),((0.17,0,0.33),(-0.14,-0.17,0.33)),((-0.14,0.17,0.33),(-0.14,-0.17,0.33))]] | {GOLD}) | add(sphere(0.02, segs=8, at=(0.12,0,0.34)) | {M("feather",(0.85,0.1,0.15),0.6)})')
  L.append('_head = _face | add(_holes) | add(_gold) | add(_veil) | add(_tric) | scale(1.25,1.25,1.25) | move(0,0,1.43)')
  # tabarro: a long black cloak, a short cape over the shoulders, lined in red, gold clasp
  L.append(f'_cloak = loft([ell(0.05,0.32,0.36), ell(0.5,0.26,0.3), ell(1.0,0.2,0.26), ell(1.3,0.17,0.26), ell(1.44,0.1,0.18)], segs=32) | {M("black",(0.03,0.03,0.035),0.6)}')
  L.append(f'_cape = loft([ell(1.12,0.27,0.34), ell(1.3,0.22,0.31), ell(1.46,0.11,0.19)], segs=32) | {M("black",(0.03,0.03,0.035),0.6)} | add(loft([ell(1.1,0.275,0.345), ell(1.13,0.275,0.345)], segs=32) | {M("lining",(0.6,0.03,0.06),0.6)})')
  L.append(f'_clasp = sphere(0.025, segs=12, at=(0.12,0,1.4)) | {GOLD} | add(tube([(0.11,-0.08,1.4),(0.12,0,1.4),(0.11,0.08,1.4)], r=0.005) | {GOLD})')
  L.append('body = _cloak | add(_cape) | add(_clasp) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.22,1.4),(0.06,0.27,1.18),(0.18,0.2,1.05)], r=0.055) | {M("black",(0.03,0.03,0.035),0.6)} | add(sphere(0.04, segs=14, at=(0.2,0.19,1.04)) | {M("glove",(0.95,0.95,0.95),0.5)}) | pivot((0,0.22,1.4))''')
  L.append(f'''arm_r = tube([(0,-0.22,1.4),(0.05,-0.26,1.18),(0.12,-0.25,1.0)], r=0.055) | {M("black",(0.03,0.03,0.035),0.6)} | add(sphere(0.04, segs=14, at=(0.13,-0.25,0.97)) | {M("glove",(0.95,0.95,0.95),0.5)}) | add(cyl(0.012,0.9, segs=8, at=(0.14,-0.25,0.6)) | {M("cane",(0.1,0.06,0.04),0.3)}) | add(sphere(0.03, segs=10, at=(0.14,-0.25,1.05)) | {GOLD}) | pivot((0,-0.22,1.4))''')
  return '\n'.join(L)+'\n'

def dama():
  L=[COMMON]+face((0.95,0.86,0.8),eyes=False)
  G=M("gilt",(1,0.78,0.3),0.2,1.0)
  L.append(f'_mask = sphere(0.115, segs=24) | scale(0.5,1.02,0.55) | move(0.075,0,0.165) | {G} | add([sphere(0.016, segs=10) | scale(0.6,1.4,0.8) | move(0.126,s*0.038,0.165) for s in [-1,1]] | {M("hole",(0.02,0.02,0.02),0.9)})')
  L.append(f'_hair = sphere(0.118, segs=24) | scale(1.0,0.98,0.95) | move(-0.025,0,0.17) | {M("wig",(0.95,0.93,0.9),0.9)} | add([sphere(0.05, segs=12, at=(-0.06,s*0.1,0.12)) for s in [-1,1]] | {M("wig",(0.95,0.93,0.9),0.9)})')
  fe=[f'loft([ell(0,0.012,0.03), ell(0.25,0.006,0.045), ell(0.33,0.002,0.01)], segs=10) | rot({a},{-20},0) | move(-0.02,{0.04*math.sin(math.radians(a))},0.25)' for a in [-40,-15,10,35]]
  L.append(f'_feath = [{", ".join(fe)}] | {M("plume",(0.55,0.1,0.75),0.7)} | add(sphere(0.03, segs=12, at=(0.02,0,0.27)) | {M("jewel",(0.1,0.85,0.6),0.1,0.3,(0.05,0.4,0.3))})')
  L.append(f'_head = {FACE} | add(_mask) | add(_hair) | add(_feath) | scale(1.22,1.22,1.22) | move(0,0,1.43)')
  L.append(f'_gown = loft([ell(0.02,0.42,0.46), ell(0.3,0.36,0.4), ell(0.7,0.24,0.28), ell(0.92,0.12,0.15), ell(1.15,0.13,0.16), ell(1.32,0.12,0.19), ell(1.42,0.08,0.15)], segs=32) | {M("gown",(0.65,0.08,0.18),0.45,0.1)}')
  L.append(f'_lace = [loft([ell(z,a,b), ell(z+0.03,a,b)], segs=32) for (z,a,b) in [(0.06,0.425,0.465),(0.33,0.36,0.4),(0.62,0.27,0.31)]] | {G}')
  L.append(f'_coll = loft([ell(1.38,0.13,0.2), ell(1.5,0.2,0.27), ell(1.53,0.21,0.28)], segs=28) | cut(box(0.5,0.6,0.3, at=(0.3,0,1.5))) | {M("lacew",(0.97,0.95,0.9),0.8)}')
  L.append('body = _gown | add(_lace) | add(_coll) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.2,1.4),(0.04,0.25,1.18),(0.16,0.22,1.06)], r=0.045) | {M("gown",(0.65,0.08,0.18),0.45,0.1)} | add(extrude2d([(0,0),(0.12,0.1),(0.16,0),(0.12,-0.1)], z0=0, z1=0.004) | rot(0,-70,0) | move(0.2,0.2,1.1) | {M("fan",(0.95,0.85,0.5),0.5)}) | pivot((0,0.2,1.4))''')
  L.append(f'''arm_r = tube([(0,-0.2,1.4),(0.04,-0.25,1.18),(0.14,-0.22,1.04)], r=0.045) | {M("gown",(0.65,0.08,0.18),0.45,0.1)} | add(sphere(0.035, segs=12, at=(0.16,-0.22,1.03)) | {M("glove",(0.95,0.95,0.95),0.5)}) | pivot((0,-0.2,1.4))''')
  return '\n'.join(L)+'\n'

# ---------------- gondoliere (stands on the stern; arm_row = arms + long oar, pivot at the shoulders)
def gondoliere():
  skin=(0.8,0.55,0.4); hair=(0.1,0.07,0.05); white=(0.96,0.96,0.95); red=(0.82,0.05,0.08); black=(0.035,0.035,0.045)
  body=P.Part(); P.torso(body,white,black,buckle=False); P.shirt_stripes(body,(0.05,0.09,0.42))
  body.add(f'loft([{P.oval(0.79,0.162,0.204)}, {P.oval(0.87,0.168,0.208)}], segs=20)',P.M("sash",red,0.6))
  P.head(body,skin,hair,'smug'); P.cap_hair(body,hair,0.5,(0.95,1.02,0.72)); P.brim_hat(body,STRAWC,red)
  # both hands on the remo, which goes down on his right into the water
  arms=P.Part(); SL=P.M("sleeve",white,0.85); SK=P.M("skin",skin,0.62)
  for s,elbow,hand in [(1,(0.14,0.25,0.93),(0.32,0.02,0.94)),(-1,(0.07,-0.3,0.93),(0.27,-0.18,0.85))]:
    arms.add(P.pipe([(0,s*0.2,1.17),elbow,hand],0.062),SL)
    arms.add(P.ball(0.074,hand,segs=12),SK)
  oar=P.M("oar",(0.66,0.42,0.18),0.6)
  arms.add(P.pipe([(0.42,0.14,1.04),(0.27,-0.18,0.85),(-0.4,-0.85,-0.3)],0.024),oar)
  arms.add('box(0.25,0.016,0.13) | rot(0,-40,-48) | move(-0.45,-0.9,-0.38)',oar)
  legs=P.legs_pair(black,(0.07,0.05,0.04))
  lines=['smooth(50)']+body.code('body')+arms.code('arm_row',(0,0,1.17))
  for s,n in ((1,'l'),(-1,'r')): lines+=legs[s].code(f'leg_{n}',(0,s*0.095,0.74))
  open(f'{D}/gondoliere.sculta','w').write('\n'.join(lines)+'\n')

for n,f in [('murano',murano),('ambulante',ambulante),('turista',turista),('turista2',turista2),('guida',guida)]:
  P.build(D,n,*f())
gondoliere()
for n,f in [('maschera',maschera),('dama',dama)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
