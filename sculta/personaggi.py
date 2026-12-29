# The body every character is built on (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# Caricatures: big head, readable face, big hands and shoes. Parts body, arm_l, arm_r, leg_l, leg_r; the game
# swings arms and legs round their pivot. Each city's mkchar.py dresses this body and gives it its own things.
import math

def M(n,c,r=0.75,m=0.0,e=None):
  s=f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m}'
  if e: s+=f', emissive=({e[0]},{e[1]},{e[2]})'
  return s+')'
def V(p): return '('+','.join(f'{v:.3f}' for v in p)+')'
def ball(r,at,scale=(1,1,1),segs=14,turn=(0,0,0)):
  s=f'sphere({r}, segs={segs}, rings={max(6,segs//2+1)})'
  if scale!=(1,1,1): s+=f' | scale{V(scale)}'
  if turn!=(0,0,0): s+=f' | rot{V(turn)}'
  return s+f' | move{V(at)}'
def pipe(points,r,segs=10): return f'tube([{", ".join(V(p) for p in points)}], r={r})'
def oval(z,a,b,dx=0): return f'({z}, [({a}*cos(2*pi*i/20)+{dx}, {b}*sin(2*pi*i/20)) for i in range(20)])'

class Part:
  """One named part of the model: shapes are added one by one, each with its material."""
  def __init__(self): self.shapes=[]
  def add(self,shape,mat): self.shapes.append(f'{shape} | {mat}')
  def code(self,name,pivot=None):
    out=[f'_{name}{i} = {s}' for i,s in enumerate(self.shapes)]
    tail=''.join(f' | add(_{name}{i})' for i in range(1,len(self.shapes)))
    if pivot: tail+=f' | pivot({V(pivot)})'
    return out+[f'{name} = _{name}0{tail}']

# ---------------- the head: centre at HZ, face towards +x ----------------
HZ=1.44
def head(p,skin,hair,mood):
  """mood: happy (laughing), sleepy (junkie), angry (teeth bared), smug (crooked smile, stubble-free)."""
  S=M("skin",skin,0.62); WHITE=M("eyew",(0.96,0.95,0.92),0.35); INK=M("pupil",(0.05,0.03,0.02),0.25)
  LIP=M("mouth",(0.3,0.05,0.05),0.6); BROW=M("brow",hair,0.9)
  p.add(f'cyl(0.065,0.14, segs=12, at=(0,0,{HZ-0.22}))',S)
  p.add(ball(0.215,(0,0,HZ),(0.94,0.95,1.06),22),S)
  p.add(ball(0.15,(0.045,0,HZ-0.105),(1,1.12,0.78),18),S)                              # jaw
  for s in (-1,1):
    p.add(ball(0.062,(-0.01,s*0.205,HZ-0.01),(0.55,0.8,1.2),10),S)                     # ears
    y=s*0.082
    p.add(ball(0.058,(0.166,y,HZ+0.035),(0.7,1,1.08),14),WHITE)
    look=0.012 if mood=='happy' else 0 if mood in('angry','smug') else -0.004
    p.add(ball(0.025,(0.208,y-s*0.012,HZ+0.035+look*(1 if s>0 else -1)),(0.6,1,1),10),INK)
    if mood=='sleepy':                                                                   # heavy lids and bags
      p.add(ball(0.062,(0.168,y,HZ+0.068),(0.74,1.04,0.62),12),M("lid",tuple(c*0.82 for c in skin),0.7))
      p.add(ball(0.048,(0.17,y,HZ-0.03),(0.55,1,0.34),10),M("bags",(0.36,0.17,0.3),0.8))
    tilt={'happy':(0.03,-0.012),'sleepy':(-0.012,0.018),'angry':(-0.038,0.024),'smug':(0.008,0.0)}[mood]
    p.add(pipe([(0.19,s*0.035,HZ+0.108+tilt[0]*0.4),(0.2,s*0.085,HZ+0.118+tilt[0]),(0.165,s*0.14,HZ+0.108+tilt[1])],0.017),BROW)
  p.add(ball(0.06,(0.222,0,HZ-0.04),(1.15,0.95,1),14),M("nose",(skin[0],skin[1]*0.72,skin[2]*0.66) if mood=='happy' else skin,0.55))
  if mood=='happy':                                                                     # wide open laughing mouth
    p.add(ball(0.066,(0.168,0,HZ-0.13),(0.55,1.35,0.62),16),LIP)
    p.add(f'box(0.02,0.11,0.024, at=(0.198,0,{HZ-0.105})) | bevel(all,0.008,segs=1)',M("teeth",(0.97,0.95,0.86),0.3))
    p.add(ball(0.03,(0.19,0,HZ-0.152),(0.8,1.4,0.6),10),M("tongue",(0.75,0.18,0.22),0.5))
    for s in (-1,1): p.add(ball(0.04,(0.158,s*0.128,HZ-0.062),(0.55,1,0.8),10),M("cheek",(0.93,0.33,0.28),0.7))
  elif mood=='angry':                                                                   # teeth bared
    p.add(ball(0.06,(0.17,0,HZ-0.128),(0.55,1.45,0.5),14),LIP)
    for z in (-0.112,-0.144): p.add(f'box(0.02,0.12,0.02, at=(0.2,0,{HZ+z:.3f})) | bevel(all,0.006,segs=1)',M("teeth",(0.97,0.95,0.86),0.3))
  elif mood=='smug':
    p.add(pipe([(0.19,-0.07,HZ-0.125),(0.205,0.0,HZ-0.135),(0.19,0.075,HZ-0.105)],0.017),LIP)
  else:                                                                                 # slack crooked mouth, stubble
    p.add(pipe([(0.185,-0.075,HZ-0.142),(0.2,-0.01,HZ-0.115),(0.188,0.06,HZ-0.125)],0.016),LIP)
    p.add(ball(0.098,(0.075,0,HZ-0.14),(1.05,1.25,0.68),16),M("stubble",(0.33,0.29,0.24),1.0))

# ---------------- body, arms, legs ----------------
def torso(p,cloth,pants,belly=1.0,buckle=True):
  C=M("shirt",cloth,0.85)
  rows=[oval(0.76,0.14,0.18),oval(0.9,round(0.15*belly,3),0.19),oval(1.04,0.15,0.205),oval(1.17,0.125,0.215),oval(1.25,0.085,0.15)]
  p.add(f'loft([{", ".join(rows)}], segs=20)',C)
  p.add(f'loft([{oval(0.68,0.135,0.172)}, {oval(0.79,0.148,0.186)}], segs=20)',M("pants",pants,0.85))
  p.add(f'loft([{oval(0.775,0.152,0.192)}, {oval(0.82,0.154,0.194)}], segs=20)',M("belt",(0.09,0.05,0.03),0.6))
  if buckle: p.add(f'box(0.02,0.055,0.045, at=(0.155,0,0.8))',M("buckle",(0.95,0.75,0.3),0.25,1.0))
  for s in (-1,1): p.add(ball(0.078,(0,s*0.195,1.15),(1,1,0.95),14),C)

def arm(p,s,pose,sleeve,skin,cuff=True):
  """pose: down (by the side), low (hand forward), raised, high (above the head). Returns where the hand is."""
  S=M("skin",skin,0.62); SL=M("sleeve",sleeve,0.85)
  path={'down':[(0,s*0.2,1.17),(0.01,s*0.29,0.94),(0.04,s*0.3,0.74)],
        'low':[(0,s*0.2,1.17),(0.03,s*0.29,0.93),(0.2,s*0.27,0.9)],
        'raised':[(0,s*0.2,1.17),(0.06,s*0.34,1.12),(0.17,s*0.33,1.34)],
        'high':[(0,s*0.2,1.17),(0.03,s*0.36,1.36),(0.08,s*0.34,1.64)]}[pose]
  hand={'down':(0.06,s*0.305,0.69),'low':(0.265,s*0.262,0.9),'raised':(0.19,s*0.325,1.415),'high':(0.09,s*0.335,1.72)}[pose]
  p.add(pipe(path,0.064),SL)
  p.add(ball(0.066,path[1],segs=12),SL)
  if cuff: p.add(ball(0.052,path[2],(1.15,1.15,1.15),12),M("cuff",tuple(min(1,c*1.5+0.03) for c in sleeve),0.8))
  p.add(ball(0.07,hand,(1,0.92,1.05),14),S)
  for i in range(3): p.add(ball(0.027,(hand[0]+0.05,hand[1],hand[2]+0.034-i*0.034),(1,1.5,1),8),S)
  p.add(ball(0.03,(hand[0]+0.012,hand[1]-s*0.055,hand[2]+0.028),(1.4,1,1),8),S)
  return hand

def leg(p,s,pants,shoe):
  P=M("pants",pants,0.85)
  p.add(pipe([(0,s*0.095,0.74),(0.025,s*0.108,0.43),(0,s*0.115,0.13)],0.09),P)
  p.add(ball(0.1,(0,s*0.095,0.72),(1,1,1.1),12),P)
  p.add(f'loft([{oval(0.11,0.1,0.1)}, {oval(0.17,0.096,0.096)}], segs=20) | move(0,{s*0.115},0)',M("turnup",tuple(min(1,c*1.45+0.04) for c in pants),0.85))
  SH=M("shoe",shoe,0.45); SOLE=M("sole",(0.94,0.92,0.86),0.6)
  p.add(f'box(0.3,0.15,0.04, at=(0.065,{s*0.118},0.02)) | bevel(vertical,0.06,segs=3)',SOLE)
  p.add(ball(0.082,(0.11,s*0.118,0.065),(1.35,0.95,0.72),14),SH)
  p.add(ball(0.075,(0.01,s*0.118,0.09),(1.05,0.98,1),12),SH)
  p.add(pipe([(0.07,s*0.075,0.118),(0.12,s*0.118,0.13),(0.07,s*0.16,0.118)],0.009),SOLE)


# ---------------- things most of them wear ----------------
def shades(p,z=0.04):
  G=M("shades",(0.015,0.015,0.022),0.06,0.7)
  for s in (-1,1): p.add(f'box(0.022,0.1,0.072, at=(0.224,{s*0.075},{HZ+z})) | bevel(all,0.026,segs=2)',G)
  p.add(f'box(0.014,0.07,0.014, at=(0.228,0,{HZ+z+0.022}))',G)
  for s in (-1,1): p.add(pipe([(0.22,s*0.125,HZ+z+0.02),(0.03,s*0.208,HZ+z+0.02)],0.008),G)

def moustache(p,col,size=1.0):
  for s in (-1,1): p.add(pipe([(0.235,0,HZ-0.082),(0.228,s*0.062*size,HZ-0.098),(0.19,s*0.115*size,HZ-0.075)],0.024*size),M("hair",col,0.9))

def cap_hair(p,col,shine=0.9,scale=(1,1.02,0.8)):
  """A head of hair sitting high and back, so that brows and eyes stay clear."""
  p.add(ball(0.222,(-0.035,0,HZ+0.078),scale,20),M("hair",col,shine))

# ---------------- writing a model ----------------
def build(folder,name,body,arms={},legs={}):
  """Writes <folder>/<name>.sculta. arms and legs are the parts the game swings, keyed by side (1 left, -1 right)."""
  lines=['smooth(50)']+body.code('body')
  for s,n in ((1,'l'),(-1,'r')):
    if s in arms: lines+=arms[s].code(f'arm_{n}',(0,s*0.2,1.17))
  for s,n in ((1,'l'),(-1,'r')):
    if s in legs: lines+=legs[s].code(f'leg_{n}',(0,s*0.095,0.74))
  open(f'{folder}/{name}.sculta','w').write('\n'.join(lines)+'\n')

def bare_leg(p,s,skin,shorts,shoe,sock=(0.97,0.97,0.97),sandal=False):
  """Shorts, bare shins, socks; with sandals if asked (socks and sandals: the tourist)."""
  S=M("skin",skin,0.62)
  p.add(pipe([(0,s*0.095,0.74),(0.02,s*0.108,0.5)],0.098),M("pants",shorts,0.85))
  p.add(ball(0.1,(0,s*0.095,0.72),(1,1,1.1),12),M("pants",shorts,0.85))
  p.add(pipe([(0.02,s*0.108,0.5),(0.025,s*0.11,0.43),(0,s*0.115,0.13)],0.064),S)
  p.add(pipe([(0.008,s*0.114,0.24),(0,s*0.115,0.1)],0.072),M("sock",sock,0.9))
  p.add(f'box(0.3,0.15,0.04, at=(0.065,{s*0.118},0.02)) | bevel(vertical,0.06,segs=3)',M("sole",(0.3,0.17,0.07) if sandal else (0.94,0.92,0.86),0.7))
  if sandal:
    p.add(ball(0.078,(0.1,s*0.118,0.062),(1.35,0.92,0.66),14),M("sock",sock,0.9))
    for x in (0.02,0.12): p.add(f'box(0.035,0.17,0.02, at=({x},{s*0.118},{0.128 if x<0.1 else 0.112}))',M("shoe",(0.3,0.17,0.07),0.6))
  else:
    p.add(ball(0.082,(0.11,s*0.118,0.065),(1.35,0.95,0.72),14),M("shoe",shoe,0.45))
    p.add(ball(0.075,(0.01,s*0.118,0.09),(1.05,0.98,1),12),M("shoe",shoe,0.45))

def legs_pair(pants,shoe):
  out={}
  for s in (1,-1): out[s]=Part(); leg(out[s],s,pants,shoe)
  return out

# ---------------- hats, tops and trousers shared by more than one ----------------
def peak(p,col,length=0.33,z=0.145,tilt=-6,rough=0.7):
  """The stiff visor of a cap, sticking out over the eyes."""
  pts=[(0.1,-0.17),(0.22,-0.15),(length-0.02,-0.08),(length,0),(length-0.02,0.08),(0.22,0.15),(0.1,0.17)]
  p.add(f'extrude2d([{", ".join(V(q) for q in pts)}], -0.01, 0.01) | rot(0,{tilt},0) | move(0,0,{HZ+z})',M("cap",col,rough))

def coppola(p,col):
  rows=[oval(HZ+0.13,0.208,0.214,-0.015),oval(HZ+0.205,0.232,0.232,0.012),oval(HZ+0.255,0.2,0.21,0.035),oval(HZ+0.285,0.09,0.11,0.05)]
  p.add(f'loft([{", ".join(rows)}], segs=20)',M("cap",col,0.95))
  peak(p,col,0.3,0.14,-10,0.95)
  p.add(ball(0.022,(0.04,0,HZ+0.29),segs=8),M("cap",col,0.95))

def stripes(p,path,col=(0.95,0.95,0.95),r=0.018):
  p.add(pipe(path,r),M("stripe",col,0.5))

def limb_stripe(p,s,part,pose='down'):
  """The white stripe of a tracksuit, on the outside of a leg or of an arm that hangs down."""
  if part=='leg': stripes(p,[(0,s*0.185,0.73),(0.022,s*0.2,0.43),(0,s*0.205,0.16)])
  else: stripes(p,[(0,s*0.262,1.19),(0.01,s*0.355,0.95),(0.035,s*0.358,0.78)])

def lapels(p,shirt,tie=None):
  """A jacket open in a V on the shirt."""
  p.add('loft([(0.98,[(0.158,-0.012),(0.165,0),(0.158,0.012)]), (1.2,[(0.128,-0.075),(0.142,0),(0.128,0.075)])])',M("collar",shirt,0.7))
  for s in (-1,1): p.add(pipe([(0.17,s*0.012,0.97),(0.158,s*0.085,1.14),(0.11,s*0.12,1.24)],0.022),M("lapel",(0.02,0.025,0.06),0.4))
  if tie: p.add('loft([(1.0,[(0.17,-0.016),(0.177,0),(0.17,0.016)]), (1.19,[(0.145,-0.028),(0.152,0),(0.145,0.028)])])',M("tie",tie,0.4))

def quiff(p,col,shine=0.9):
  """A lock swept up over the forehead."""
  p.add(ball(0.1,(0.09,-0.015,HZ+0.21),(1.15,1.55,0.6),14,(0,-12,8)),M("hair",col,shine))

def shirt_stripes(p,col,belly=1.0):
  """Horizontal stripes round the torso of torso()."""
  rows=[(0.76,0.14,0.18),(0.9,0.15*belly,0.19),(1.04,0.15,0.205),(1.17,0.125,0.215),(1.25,0.085,0.15)]
  def at(z):
    for (z0,a0,b0),(z1,a1,b1) in zip(rows,rows[1:]):
      if z<=z1: f=(z-z0)/(z1-z0); return a0+(a1-a0)*f, b0+(b1-b0)*f
    return rows[-1][1:]
  for i in range(5):
    z=0.86+i*0.078; bands=[]
    for h in (z,z+0.036):
      a,b=at(h); bands.append(oval(round(h,3),round(a+0.008,3),round(b+0.008,3)))
    p.add(f'loft([{", ".join(bands)}], segs=20)',M("stripe",col,0.75))

def brim_hat(p,col,ribbon,brim=0.33,crown=0.175,height=0.11,z=0.17):
  """A hat sitting on the back of the head: straw boater, sun hat, bucket."""
  H=M("hat",col,0.85); x=-0.03
  p.add(f'cyl({brim},0.022, segs=24, at=({x},0,{HZ+z:.3f}))',H)
  p.add(f'cyl({crown},{height}, segs=24, at=({x},0,{HZ+z+height/2:.3f}))',H)
  p.add(f'cyl({crown+0.004},0.034, segs=24, at=({x},0,{HZ+z+0.028:.3f}))',M("ribbon",ribbon,0.6))

# ---------------- heads for people sitting on something (vehicles) ----------------
def seated_head(name,skin,hair,mood,at,k,wear=None):
  """Sculta lines for a head of size k with its centre at `at`; wear(part) adds hair, cap, glasses."""
  p=Part(); head(p,skin,hair,mood)
  if wear: wear(p)
  return p.code(f'_{name}0')+[f'{name} = _{name}0 | move(0,0,{-HZ}) | scale{V((k,k,k))} | move{V(at)}']

def ball_cap(p,col):
  p.add(f'sphere(0.232, segs=24, rings=14) | scale(1,1,0.95) | move(-0.015,0,{HZ+0.06}) | cut(box(0.6,0.6,0.3, at=(0,0,{HZ-0.01})))',M("cap",col,0.7))
  peak(p,col,0.34,0.14,-9)
