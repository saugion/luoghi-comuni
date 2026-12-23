# Venezia characters for Portici 2026 (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# murano   - enemy: pushy vendor of fake Murano glass (striped shirt, fake gondolier hat, tray of glass)
# ambulante- enemy: pushy vendor of light-up gondolas and plastic masks "made in China"
# turista / turista2 / guida - harmless tourists (pests, not targets); "shirt"/"pants"/"hat" materials get tinted in game
# maschera / dama - harmless carnival masks
# gondoliere - rows a gondola (arm_row = both arms + oar, animated)
import os,math
D=os.path.dirname(os.path.abspath(__file__))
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

# ---------------- the Murano vendor: "Murano, Murano, amico!"
def murano():
  skin=(0.72,0.52,0.38);hair=(0.06,0.05,0.05)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_tache = loft([ell(0.0,0.018,0.06), ell(0.025,0.022,0.065)], segs=20) | rot(0,90,0) | move(0.1,0,0.112) | {M("hair",hair,0.9)}')
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.0,0.94,0.8) | move(-0.02,0,0.17) | {M("hair",hair,0.9)}')
  L.append(f'_sg = box(0.025,0.17,0.03) | bevel(all,0.01,segs=1) | move(0.06,0,0.255) | {SHADES}')
  # fake gondolier boater: straw, red ribbon, a little too big
  L.append(f'_hat = cyl(0.21,0.012, segs=36, at=(0,0,0.24)) | {STRAW} | add(cyl(0.115,0.085, segs=32, at=(0,0,0.29)) | {STRAW}) | add(cyl(0.118,0.03, segs=32, at=(0,0,0.265)) | {M("ribbon",(0.85,0.06,0.08),0.6)}) | add(box(0.02,0.03,0.12, at=(-0.115,0.04,0.22)) | {M("ribbon",(0.85,0.06,0.08),0.6)}) | add(box(0.02,0.03,0.12, at=(-0.115,-0.03,0.21)) | rot(0,0,0) | {M("ribbon",(0.85,0.06,0.08),0.6)})')
  L.append(f'_head = {FACEE} | add(_tache) | add(_hair) | add(_sg) | add(_hat) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',(0.96,0.96,0.95),stripes=(0.1,0.16,0.5),belly=1.25)
  L.append(f'_scarf = torus(0.09,0.025, segs=24) | scale(1,1.15,1) | move(0.02,0,1.44) | {M("scarf",(0.85,0.06,0.08),0.7)} | add(box(0.02,0.05,0.12, at=(0.13,0.03,1.36)) | rot(0,0,15) | {M("scarf",(0.85,0.06,0.08),0.7)})')
  L.append(f'_chain = torus(0.085, 0.006, segs=32) | scale(1,1.2,1) | rot(0,-30,0) | move(0.04,0,1.4) | {GOLD}')
  L.append(f'_belt = loft([ell(0.86,0.15,0.19), ell(0.9,0.15,0.19)], segs=28) | {M("belt",(0.08,0.06,0.05),0.4)} | add(box(0.02,0.07,0.045, at=(0.16,0,0.88)) | {GOLD})')
  L.append(f'_pouch = box(0.1,0.2,0.1, at=(0.16,0,0.86)) | bevel(all,0.03,segs=2) | {M("pouch",(0.15,0.12,0.1),0.5)}')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",(0.96,0.96,0.95),0.75)}')
  L.append('body = _shirt | add(_shirts) | add(_scarf) | add(_chain) | add(_belt) | add(_pouch) | add(_sh) | add(_head)')
  # left: a tray of "Murano" glass (clowns, fish, vases), right: one vase held up to throw
  glass=[((0.95,0.15,0.3),(0.5,0.02,0.1)),((0.1,0.5,0.95),(0.02,0.15,0.5)),((0.1,0.85,0.35),(0.02,0.4,0.1)),((1,0.7,0.1),(0.5,0.3,0)),((0.7,0.2,0.9),(0.3,0.05,0.45))]
  tray=[f'box(0.34,0.24,0.02, at=(0.2,0.33,0.9)) | {M("tray",(0.2,0.14,0.1),0.5)}',
        f'box(0.34,0.012,0.05, at=(0.2,0.45,0.92)) | {M("tray",(0.2,0.14,0.1),0.5)}',f'box(0.34,0.012,0.05, at=(0.2,0.21,0.92)) | {M("tray",(0.2,0.14,0.1),0.5)}',
        f'box(0.01,0.2,0.06, at=(0.375,0.33,0.88)) | {M("label",(0.98,0.95,0.85),0.6)}']
  k=0
  for ix in range(3):
    for iy in range(2):
      c,e=glass[k%5];k+=1;x=0.1+ix*0.1;y=0.27+iy*0.12
      if k%3==0: tray.append(f'revolve([(0.0,0),(0.03,0),(0.035,0.03),(0.02,0.07),(0.028,0.1),(0.0,0.1)], segs=16) | move({x},{y},0.91) | {M(f"glass{k%5}",c,0.05,0.1,e)}')
      elif k%3==1: tray.append(f'sphere(0.035, segs=14) | scale(1.6,0.8,1) | move({x},{y},0.945) | {M(f"glass{k%5}",c,0.05,0.1,e)} | add(cone(0.025,0.0,0.04, segs=8) | rot(0,-90,0) | move({x-0.07},{y},0.945) | {M(f"glass{k%5}",c,0.05,0.1,e)})')
      else: tray.append(f'cone(0.035,0.015,0.08, segs=14, z0=0.91) | move({x},{y},0) | {M(f"glass{k%5}",c,0.05,0.1,e)} | add(sphere(0.025, segs=12, at=({x},{y},1.0)) | {M("glassw",(0.98,0.98,0.98),0.05,0.1,(0.4,0.4,0.4))}) | add(cone(0.02,0,0.05, segs=8, z0=1.02) | move({x},{y},0) | {M(f"glass{(k+1)%5}",glass[(k+1)%5][0],0.05,0.1,glass[(k+1)%5][1])})')
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.06,0.245,1.18),(0.18,0.3,0.98)], r=0.05) | {M("shirt",(0.96,0.96,0.95),0.75)} | add(sphere(0.045, segs=16, at=(0.2,0.31,0.93)) | {M("skin",skin,0.6)}) | add([{', '.join(tray)}]) | pivot((0,0.215,1.42))''')
  c,e=glass[1]
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.05,-0.25,1.2),(0.12,-0.26,1.02)], r=0.05) | {M("shirt",(0.96,0.96,0.95),0.75)} | add(sphere(0.046, segs=16, at=(0.14,-0.26,0.98)) | {M("skin",skin,0.6)}) | add(revolve([(0.0,0),(0.04,0),(0.06,0.06),(0.03,0.13),(0.045,0.18),(0.0,0.18)], segs=20) | move(0.17,-0.26,0.97) | {M("glassb",c,0.05,0.1,e)}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.08,0.08,0.1),(0.05,0.04,0.04))
  return '\n'.join(L)+'\n'

# ---------------- the gadget vendor: light-up gondolas, plastic masks "made in China", selfie sticks
def ambulante():
  skin=(0.55,0.38,0.27);hair=(0.04,0.03,0.03)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.0,0.94,0.8) | move(-0.02,0,0.17) | {M("hair",hair,0.9)}')
  L.append(f'_stub = sphere(0.1, segs=24) | scale(1.04,0.92,0.62) | move(0.015,0,0.08) | {M("stub",(0.2,0.15,0.12),0.95)}')
  L.append(f'_hat = cyl(0.2,0.012, segs=36, at=(0,0,0.235)) | {STRAW} | add(cyl(0.11,0.08, segs=32, at=(0,0,0.28)) | {STRAW}) | add(cyl(0.113,0.028, segs=32, at=(0,0,0.258)) | {M("ribbon2",(0.1,0.2,0.75),0.6)})')
  L.append(f'_head = {FACEE} | add(_hair) | add(_stub) | add(_hat) | rot(0,0,8) | scale(1.28,1.28,1.28) | move(0,0,1.45)')
  L+=torso('_shirt',(0.96,0.96,0.95),stripes=(0.75,0.06,0.08))
  L.append(f'_bag = box(0.12,0.24,0.1, at=(0.15,0,0.9)) | bevel(all,0.03,segs=2) | {M("pouch",(0.7,0.62,0.1),0.4)} | add(box(0.005,0.2,0.02, at=(0.21,0,0.92)) | {M("zip",(0.1,0.1,0.1),0.4)})')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",(0.96,0.96,0.95),0.75)}')
  # a board of plastic masks strapped on the back
  masks=[]
  cols=[(0.95,0.8,0.2),(0.9,0.1,0.15),(0.95,0.95,0.95),(0.1,0.3,0.9),(0.1,0.7,0.3),(0.85,0.3,0.85)]
  for i in range(6):
    y=-0.14+(i%3)*0.14;z=1.15+(i//3)*0.2;c=cols[i]
    masks.append(f'sphere(0.06, segs=14) | scale(0.35,1.1,0.8) | move(-0.235,{y},{z}) | {M(f"mask{i}",c,0.25,0.3)}')
    masks.append(f'[sphere(0.013, segs=8, at=(-0.255,{y}+s*0.025,{z+0.01})) for s in [-1,1]] | {M("hole",(0.02,0.02,0.02),0.8)}')
  L.append(f'_board = box(0.03,0.46,0.5, at=(-0.2,0,1.2)) | {M("board",(0.55,0.4,0.25),0.8)} | add([{", ".join(masks)}]) | add(box(0.006,0.3,0.05, at=(-0.255,0,0.98)) | {M("label",(0.98,0.95,0.85),0.6)})')
  L.append('body = _shirt | add(_shirts) | add(_bag) | add(_sh) | add(_board) | add(_head)')
  # left hand: a bunch of LED gondolas on sticks, glowing; right: a selfie stick waved in your face
  led=[(1,0.2,0.7),(0.2,0.6,1),(0.3,1,0.4),(1,0.85,0.2)]
  gs=[]
  for i,c in enumerate(led):
    a=(i-1.5)*14;x=0.25+0.03*math.cos(math.radians(a));y=0.29+0.18*math.sin(math.radians(a));z=1.25+0.03*i
    gs.append(f'tube([(0.2,0.29,0.98),({x},{y},{z})], r=0.006) | {M("stick",(0.9,0.9,0.9),0.4)}')
    gs.append(f'loft([ell(0,0.1,0.022), ell(0.02,0.11,0.026)], segs=20) | scale(1,1,1) | move({x},{y},{z}) | {M(f"led{i}",c,0.3,0.0,c)} | add(cone(0.012,0,0.05, segs=6) | rot(0,-60,0) | move({x+0.1},{y},{z+0.03}) | {M(f"led{i}",c,0.3,0.0,c)}) | add(cone(0.012,0,0.05, segs=6) | rot(0,60,0) | move({x-0.1},{y},{z+0.03}) | {M(f"led{i}",c,0.3,0.0,c)})')
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.05,0.25,1.18),(0.17,0.29,1.0)], r=0.05) | {M("shirt",(0.96,0.96,0.95),0.75)} | add(sphere(0.045, segs=16, at=(0.2,0.29,0.97)) | {M("skin",skin,0.6)}) | add([{', '.join(gs)}]) | pivot((0,0.215,1.42))''')
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.05,-0.25,1.2),(0.14,-0.26,1.02)], r=0.05) | {M("shirt",(0.96,0.96,0.95),0.75)} | add(sphere(0.046, segs=16, at=(0.16,-0.26,0.98)) | {M("skin",skin,0.6)}) | add(tube([(0.16,-0.26,0.98),(0.5,-0.28,1.4)], r=0.009) | {M("stick",(0.15,0.15,0.16),0.3,0.6)}) | add(box(0.012,0.06,0.11) | rot(0,-40,0) | move(0.52,-0.28,1.43) | {M("phone",(0.05,0.05,0.06),0.2,0.5)}) | add(box(0.003,0.05,0.095) | rot(0,-40,0) | move(0.528,-0.28,1.432) | {M("screen",(0.4,0.7,1.0),0.2,0.0,(0.3,0.5,0.8))}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.6,0.55,0.45),(0.9,0.9,0.92))
  return '\n'.join(L)+'\n'

# ---------------- tourists
def turista():
  L=[COMMON]+face(SKIN_T)
  L.append(f'_hat = loft([ell(0.2,0.118,0.112), ell(0.27,0.115,0.11), ell(0.3,0.08,0.08)], segs=28) | {M("hat",(0.95,0.95,0.92),0.8)} | add(loft([ell(0.2,0.2,0.19), ell(0.215,0.19,0.18)], segs=28) | {M("hat",(0.95,0.95,0.92),0.8)})')
  L.append(f'_sg = box(0.03,0.2,0.04) | bevel(all,0.012,segs=1) | move(0.1,0,0.165) | {SHADES}')
  L.append(f'_head = {FACE} | add(_hat) | add(_sg) | scale(1.28,1.28,1.28) | move(0,0,1.45)')
  L+=torso('_shirt',(0.95,0.4,0.2),belly=1.35)
  # hawaiian flowers
  fl=[f'sphere(0.022, segs=8, at=({0.2*math.cos(a)*1.0:.3f},{0.2*math.sin(a):.3f},{z}))' for a,z in [(-0.5,1.0),(0.6,1.1),(0.1,1.25),(-1.0,1.2),(1.1,0.95),(-0.2,0.93),(0.9,1.3)]]
  L.append(f'_fl = [{", ".join(fl)}] | {M("flower",(1,0.92,0.3),0.6)}')
  L.append(f'_cam = box(0.07,0.12,0.08, at=(0.2,0,1.12)) | bevel(all,0.015,segs=1) | {M("camera",(0.08,0.08,0.09),0.3,0.4)} | add(cyl(0.03,0.05, axis=x, segs=16, at=(0.25,0,1.12)) | {M("lens",(0.1,0.1,0.12),0.1,0.8)}) | add(tube([(0.17,0.06,1.14),(0.12,0.1,1.38)], r=0.006) | {M("strap",(0.1,0.1,0.1),0.7)}) | add(tube([(0.17,-0.06,1.14),(0.12,-0.1,1.38)], r=0.006) | {M("strap",(0.1,0.1,0.1),0.7)})')
  L.append(f'_pack = box(0.16,0.3,0.36, at=(-0.24,0,1.14)) | bevel(all,0.05,segs=2) | {M("pack",(0.2,0.45,0.75),0.7)} | add(box(0.06,0.24,0.14, at=(-0.33,0,1.06)) | bevel(all,0.03,segs=1) | {M("pack",(0.2,0.45,0.75),0.7)}) | add(cyl(0.035,0.16, segs=12, at=(-0.24,0.18,1.05)) | {M("bottle",(0.6,0.85,1.0),0.1)})')
  L.append(f'_sh = [sphere(0.075, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",(0.95,0.4,0.2),0.75)}')
  L.append('body = _shirt | add(_fl) | add(_cam) | add(_pack) | add(_sh) | add(_head)')
  # left: an open map; right: gelato
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.06,0.245,1.18),(0.2,0.26,1.05)], r=0.05) | {M("skin",SKIN_T,0.6)} | add(box(0.02,0.3,0.24) | rot(0,-35,0) | move(0.26,0.14,1.1) | {M("map",(0.95,0.92,0.8),0.8)}) | add(box(0.003,0.2,0.012) | rot(0,-35,0) | move(0.275,0.14,1.12) | {M("canal",(0.3,0.55,0.85),0.8)}) | pivot((0,0.215,1.42))''')
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.05,-0.25,1.2),(0.12,-0.26,1.05)], r=0.05) | {M("skin",SKIN_T,0.6)} | add(cone(0.022,0.004,0.1, segs=12, z0=0.98) | move(0.15,-0.26,0) | {M("cone",(0.85,0.6,0.3),0.8)}) | add(sphere(0.03, segs=12, at=(0.15,-0.26,1.09)) | {M("gelato",(0.65,0.95,0.6),0.6)}) | add(sphere(0.026, segs=12, at=(0.15,-0.26,1.135)) | {M("gelato2",(1,0.75,0.85),0.6)}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.85,0.8,0.62),(0.4,0.26,0.14),sock=(0.97,0.97,0.97),shorts=True,sandal=True)
  return '\n'.join(L)+'\n'

def turista2():
  L=[COMMON]+face(SKIN_T)
  L.append(f'_hair = sphere(0.118, segs=24) | scale(1.0,0.98,0.9) | move(-0.025,0,0.16) | {M("hair",(0.85,0.7,0.35),0.8)} | add(sphere(0.06, segs=12, at=(-0.12,0,0.1)) | {M("hair",(0.85,0.7,0.35),0.8)})')
  L.append(f'_hat = cyl(0.25,0.01, segs=40, at=(0,0,0.24)) | {M("hat",(0.98,0.5,0.7),0.8)} | add(cyl(0.12,0.07, segs=32, at=(0,0,0.28)) | {M("hat",(0.98,0.5,0.7),0.8)})')
  L.append(f'_sg = box(0.03,0.22,0.05) | bevel(all,0.02,segs=2) | move(0.1,0,0.165) | {M("shades2",(0.9,0.3,0.6),0.1,0.5)}')
  L.append(f'_head = {FACE} | add(_hair) | add(_hat) | add(_sg) | scale(1.25,1.25,1.25) | move(0,0,1.43)')
  L.append(f'_shirt = loft([ell(0.6,0.2,0.25), ell(0.86,0.15,0.2), ell(1.0,0.13,0.17), ell(1.15,0.14,0.18), ell(1.3,0.13,0.2), ell(1.42,0.09,0.17)], segs=28) | {M("shirt",(0.3,0.75,0.8),0.75)}')
  L.append(f'_bags = box(0.14,0.06,0.18, at=(-0.02,0.26,0.75)) | {M("bag",(0.95,0.95,0.95),0.6)} | add(text3d("I LOVE VE", height=0.022, depth=0.004) | rot(90,0,0) | move(-0.02,0.292,0.76) | {M("red",(0.85,0.05,0.1),0.6)}) | add(tube([(-0.06,0.26,0.84),(-0.02,0.26,0.92),(0.02,0.26,0.84)], r=0.005) | {M("bag",(0.95,0.95,0.95),0.6)})')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.19,1.4)) for s in [-1,1]] | {M("shirt",(0.3,0.75,0.8),0.75)}')
  L.append('body = _shirt | add(_bags) | add(_sh) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.2,1.42),(0.02,0.24,1.18),(0.0,0.26,0.86)], r=0.045) | {M("skin",SKIN_T,0.6)} | add(sphere(0.04, segs=14, at=(0.0,0.26,0.84)) | {M("skin",SKIN_T,0.6)}) | pivot((0,0.2,1.42))''')
  # selfie stick held high, phone looking back at her
  L.append(f'''arm_r = tube([(0,-0.2,1.42),(0.1,-0.24,1.55),(0.2,-0.24,1.68)], r=0.045) | {M("skin",SKIN_T,0.6)} | add(sphere(0.04, segs=14, at=(0.22,-0.24,1.7)) | {M("skin",SKIN_T,0.6)}) | add(tube([(0.22,-0.24,1.7),(0.55,-0.24,2.0)], r=0.009) | {M("stick",(0.85,0.85,0.88),0.3,0.7)}) | add(box(0.012,0.065,0.12) | rot(0,40,0) | move(0.57,-0.24,2.03) | {M("phone",(0.95,0.75,0.8),0.2,0.3)}) | pivot((0,-0.2,1.42))''')
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'''{n} = cone(0.045, 0.06, 0.5, z0=0.1) | move(0,{s}*0.09,0) | {M("skin",SKIN_T,0.6)} | add(box(0.26,0.1,0.06) | bevel(all,0.025,segs=2) | move(0.05,{s}*0.09,0.03) | {M("shoe",(0.97,0.97,0.97),0.5)}) | pivot((0,{s}*0.09,0.92))''')
  return '\n'.join(L)+'\n'

def guida():
  skin=(0.85,0.66,0.52)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.118, segs=24) | scale(1.0,0.98,0.9) | move(-0.025,0,0.16) | {M("hair",(0.25,0.12,0.06),0.8)} | add(sphere(0.055, segs=12, at=(-0.1,0,0.27)) | {M("hair",(0.25,0.12,0.06),0.8)})')
  L.append(f'_mic = tube([(0,0.1,0.12),(0.08,0.06,0.08),(0.11,0.02,0.08)], r=0.005) | {M("mic",(0.1,0.1,0.1),0.4)} | add(sphere(0.012, segs=8, at=(0.11,0.02,0.08)) | {M("mic",(0.1,0.1,0.1),0.4)})')
  L.append(f'_head = {FACEE} | add(_hair) | add(_mic) | scale(1.25,1.25,1.25) | move(0,0,1.43)')
  L+=torso('_shirt',(0.98,0.85,0.1))
  L.append(f'_badge = box(0.005,0.07,0.09, at=(0.155,0.06,1.2)) | {M("badge",(1,1,1),0.6)} | add(tube([(0.15,0.06,1.25),(0.1,0,1.42)], r=0.004) | {M("ribbon",(0.85,0.06,0.08),0.6)})')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",(0.98,0.85,0.1),0.75)}')
  L.append('body = _shirt | add(_badge) | add(_sh) | add(_head)')
  L.append(f'''arm_l = tube([(0,0.215,1.42),(0.04,0.25,1.18),(0.1,0.26,1.0)], r=0.048) | {M("shirt",(0.98,0.85,0.1),0.75)} | add(sphere(0.042, segs=14, at=(0.12,0.26,0.97)) | {M("skin",skin,0.6)}) | pivot((0,0.215,1.42))''')
  # the closed umbrella held high, with a little flag and a rubber duck on top: "follow me!"
  L.append(f'''arm_r = tube([(0,-0.215,1.42),(0.06,-0.24,1.62),(0.1,-0.25,1.8)], r=0.048) | {M("shirt",(0.98,0.85,0.1),0.75)} | add(sphere(0.042, segs=14, at=(0.1,-0.25,1.83)) | {M("skin",skin,0.6)}) | add(cyl(0.008,0.9, segs=8, at=(0.1,-0.25,2.1)) | {M("stick",(0.15,0.15,0.16),0.3,0.6)}) | add(cone(0.045,0.01,0.5, segs=8, z0=2.05) | move(0.1,-0.25,0) | {M("umb",(0.9,0.1,0.5),0.5)}) | add(box(0.006,0.22,0.14, at=(0.1,-0.37,2.48)) | {M("flag",(0.15,0.75,0.95),0.6)}) | add(sphere(0.045, segs=14) | scale(1.3,1,0.9) | move(0.1,-0.25,2.6) | {M("duck",(1,0.85,0.1),0.4)}) | add(sphere(0.03, segs=12, at=(0.14,-0.25,2.66)) | {M("duck",(1,0.85,0.1),0.4)}) | add(cone(0.012,0,0.03, segs=6) | rot(0,90,0) | move(0.18,-0.25,2.66) | {M("beak",(1,0.45,0.05),0.4)}) | pivot((0,-0.215,1.42))''')
  L+=legs((0.15,0.2,0.35),(0.95,0.95,0.95))
  return '\n'.join(L)+'\n'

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
  skin=(0.78,0.56,0.42)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.0,0.94,0.8) | move(-0.02,0,0.17) | {M("hair",(0.12,0.1,0.08),0.9)}')
  L.append(f'_hat = cyl(0.19,0.012, segs=36, at=(0,0,0.24)) | {STRAW} | add(cyl(0.11,0.08, segs=32, at=(0,0,0.28)) | {STRAW}) | add(cyl(0.113,0.03, segs=32, at=(0,0,0.258)) | {M("ribbon",(0.85,0.06,0.08),0.6)})')
  L.append(f'_head = {FACEE} | add(_hair) | add(_hat) | scale(1.28,1.28,1.28) | move(0,0,1.45)')
  L+=torso('_shirt',(0.97,0.97,0.96),stripes=(0.08,0.12,0.45))
  L.append(f'_sash = loft([ell(0.86,0.15,0.195), ell(0.92,0.15,0.195)], segs=28) | {M("ribbon",(0.85,0.06,0.08),0.6)}')
  L.append(f'_sh = [sphere(0.07, segs=20, at=(0,s*0.2,1.4)) for s in [-1,1]] | {M("shirt",(0.97,0.97,0.96),0.75)}')
  L.append('body = _shirt | add(_shirts) | add(_sash) | add(_sh) | add(_head)')
  # both hands on the remo, which goes down on his right into the water
  L.append(f'''arm_row = tube([(0,0.215,1.42),(0.12,0.2,1.2),(0.3,0.0,1.1)], r=0.05) | add(tube([(0,-0.215,1.42),(0.1,-0.24,1.2),(0.25,-0.18,1.05)], r=0.05)) | {M("shirt",(0.97,0.97,0.96),0.75)} | add([sphere(0.045, segs=14, at=p) for p in [(0.3,0.0,1.1),(0.25,-0.18,1.05)]] | {M("skin",skin,0.6)}) | add(tube([(0.42,0.12,1.18),(0.25,-0.2,1.0),(-0.4,-0.85,-0.3)], r=0.022) | {M("oar",(0.72,0.52,0.3),0.6)}) | add(box(0.25,0.012,0.12) | rot(0,-40,-48) | move(-0.45,-0.9,-0.38) | {M("oar",(0.72,0.52,0.3),0.6)}) | pivot((0,0,1.42))''')
  L+=legs((0.06,0.06,0.07),(0.08,0.06,0.05))
  return '\n'.join(L)+'\n'

for n,f in [('murano',murano),('ambulante',ambulante),('turista',turista),('turista2',turista2),('guida',guida),('maschera',maschera),('dama',dama),('gondoliere',gondoliere)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
