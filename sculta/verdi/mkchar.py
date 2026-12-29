# Piazza Verdi and Montagnola characters (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# studente / laureato - drunk students who lob bottles; fattone - hooded junkie in the park who throws syringes
# Drawn as caricatures: big head, readable face, big hands and shoes. Parts body, arm_l, arm_r, leg_l, leg_r;
# the game swings arms and legs round their pivot.
import os,math
D=os.path.dirname(os.path.abspath(__file__))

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
  S=M("skin",skin,0.62); WHITE=M("eyew",(0.96,0.95,0.92),0.35); INK=M("pupil",(0.05,0.03,0.02),0.25)
  LIP=M("mouth",(0.3,0.05,0.05),0.6); BROW=M("brow",hair,0.9)
  p.add(f'cyl(0.065,0.14, segs=12, at=(0,0,{HZ-0.22}))',S)
  p.add(ball(0.215,(0,0,HZ),(0.94,0.95,1.06),22),S)
  p.add(ball(0.15,(0.045,0,HZ-0.105),(1,1.12,0.78),18),S)                              # jaw
  for s in (-1,1):
    p.add(ball(0.062,(-0.01,s*0.205,HZ-0.01),(0.55,0.8,1.2),10),S)                     # ears
    y=s*0.082
    p.add(ball(0.058,(0.166,y,HZ+0.035),(0.7,1,1.08),14),WHITE)
    look=0.012 if mood=='happy' else -0.004
    p.add(ball(0.025,(0.208,y-s*0.012,HZ+0.035+look*(1 if s>0 else -1)),(0.6,1,1),10),INK)
    if mood!='happy':                                                                   # heavy lids and bags
      p.add(ball(0.062,(0.168,y,HZ+0.068),(0.74,1.04,0.62),12),M("lid",tuple(c*0.82 for c in skin),0.7))
      p.add(ball(0.048,(0.17,y,HZ-0.03),(0.55,1,0.34),10),M("bags",(0.36,0.17,0.3),0.8))
    tilt=(0.03,-0.012) if mood=='happy' else (-0.012,0.018)
    p.add(pipe([(0.19,s*0.035,HZ+0.108+tilt[0]*0.4),(0.2,s*0.085,HZ+0.118+tilt[0]),(0.165,s*0.14,HZ+0.108+tilt[1])],0.017),BROW)
  p.add(ball(0.06,(0.222,0,HZ-0.04),(1.15,0.95,1),14),M("nose",(skin[0],skin[1]*0.72,skin[2]*0.66) if mood=='happy' else skin,0.55))
  if mood=='happy':                                                                     # wide open laughing mouth
    p.add(ball(0.066,(0.168,0,HZ-0.13),(0.55,1.35,0.62),16),LIP)
    p.add(f'box(0.02,0.11,0.024, at=(0.198,0,{HZ-0.105})) | bevel(all,0.008,segs=1)',M("teeth",(0.97,0.95,0.86),0.3))
    p.add(ball(0.03,(0.19,0,HZ-0.152),(0.8,1.4,0.6),10),M("tongue",(0.75,0.18,0.22),0.5))
    for s in (-1,1): p.add(ball(0.04,(0.158,s*0.128,HZ-0.062),(0.55,1,0.8),10),M("cheek",(0.93,0.33,0.28),0.7))
  else:                                                                                 # slack crooked mouth, stubble
    p.add(pipe([(0.185,-0.075,HZ-0.142),(0.2,-0.01,HZ-0.115),(0.188,0.06,HZ-0.125)],0.016),LIP)
    p.add(ball(0.098,(0.075,0,HZ-0.14),(1.05,1.25,0.68),16),M("stubble",(0.33,0.29,0.24),1.0))

def hair_student(p,hair,grad):
  H=M("hair",hair,0.92)
  p.add(ball(0.222,(-0.032,0,HZ+0.075),(1,1.02,0.82),22),H)
  for y,z,x,r in [(-0.11,0.2,0.1,0.075),(-0.03,0.245,0.12,0.085),(0.06,0.235,0.115,0.08),(0.135,0.17,0.075,0.066),
                  (0.0,0.285,0.02,0.085),(-0.09,0.25,-0.05,0.075),(0.095,0.245,-0.06,0.07),(0.0,0.14,-0.2,0.085)]:
    p.add(ball(r,(x,y,HZ+z),(1.1,1,0.85),10),H)
  if not grad: return
  LEAF=M("laurel",(0.1,0.46,0.1),0.7); BERRY=M("berry",(0.85,0.07,0.07),0.35)
  for i in range(18):
    a=i*math.tau/18; x,y=0.225*math.cos(a)-0.015,0.228*math.sin(a)
    p.add(ball(0.044,(x,y,HZ+0.19+0.018*(i%2)),(1,0.55,0.7),8,(0,0,round(math.degrees(a)+90+25*(1 if i%2 else -1)))),LEAF)
    if i%4==1: p.add(ball(0.022,(x*1.1,y*1.1,HZ+0.2),segs=8),BERRY)

def hood(p,cloth,hair):
  H=M("hood",cloth,0.95)
  p.add(f'sphere(0.262, segs=24, rings=14) | scale(1,1,1.08) | move(-0.035,0,{HZ+0.035}) | cut(box(0.3,0.35,0.4, at=(0.23,0,{HZ-0.01})))',H)
  p.add(f'torus(0.19,0.028, segs=28, rings=8) | rot(0,90,0) | scale(1,0.98,1.12) | move(0.08,0,{HZ+0.005})',H)
  p.add(pipe([(0.13,0.05,HZ+0.17),(0.19,0.0,HZ+0.13),(0.2,-0.07,HZ+0.15)],0.03),M("hair",hair,0.95))   # a greasy lock
  p.add(ball(0.09,(-0.22,0,HZ+0.21),(1.2,1,0.9),12),H)                                  # the tip of the hood

# ---------------- body, arms, legs ----------------
def torso(p,cloth,pants,belly):
  C=M("shirt",cloth,0.85)
  rows=[oval(0.76,0.14,0.18),oval(0.9,round(0.15*belly,3),0.19),oval(1.04,0.15,0.205),oval(1.17,0.125,0.215),oval(1.25,0.085,0.15)]
  p.add(f'loft([{", ".join(rows)}], segs=20)',C)
  p.add(f'loft([{oval(0.68,0.135,0.172)}, {oval(0.79,0.148,0.186)}], segs=20)',M("pants",pants,0.85))
  p.add(f'loft([{oval(0.775,0.152,0.192)}, {oval(0.82,0.154,0.194)}], segs=20)',M("belt",(0.09,0.05,0.03),0.6))
  p.add(f'box(0.02,0.055,0.045, at=(0.155,0,0.8))',M("buckle",(0.95,0.75,0.3),0.25,1.0))
  for s in (-1,1): p.add(ball(0.078,(0,s*0.195,1.15),(1,1,0.95),14),C)

def arm(p,s,raised,sleeve,skin):
  S=M("skin",skin,0.62); SL=M("sleeve",sleeve,0.85)
  path=[(0,s*0.2,1.17),(0.06,s*0.34,1.12),(0.17,s*0.33,1.34)] if raised else [(0,s*0.2,1.17),(0.03,s*0.29,0.93),(0.2,s*0.27,0.9)]
  hand=(0.19,s*0.325,1.415) if raised else (0.265,s*0.262,0.9)
  p.add(pipe(path,0.064),SL)
  p.add(ball(0.066,path[1],segs=12),SL)
  p.add(ball(0.052,path[2],(1.15,1.15,1.15),12),M("cuff",tuple(min(1,c*1.5+0.03) for c in sleeve),0.8))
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

def bottle(p,at,col):
  G=M("glass",col,0.08,0.35); x,y,z=at
  p.add(f'cyl(0.055,0.2, segs=12, at={V((x,y,z))})',G)
  p.add(f'cyl(0.022,0.1, segs=10, at={V((x,y,z+0.145))})',G)
  p.add(f'cyl(0.058,0.075, segs=12, at={V((x,y,z-0.005))})',M("label",(0.95,0.88,0.68),0.7))
  p.add(f'cyl(0.027,0.022, segs=10, at={V((x,y,z+0.2))})',M("caps",(0.9,0.7,0.2),0.3,1.0))

def syringe(p,at):
  x,y,z=at
  p.add(f'cyl(0.04,0.19, segs=12, at={V((x,y,z+0.07))})',M("plastic",(0.9,0.95,0.98),0.12,0.1))
  p.add(f'cyl(0.033,0.11, segs=12, at={V((x,y,z+0.05))})',M("liquid",(0.55,0.95,0.2),0.2,0,(0.15,0.4,0.02)))
  p.add(f'cyl(0.008,0.12, segs=8, at={V((x,y,z+0.22))})',M("needle",(0.8,0.82,0.85),0.2,1.0))
  p.add(f'cyl(0.052,0.016, segs=12, at={V((x,y,z-0.032))})',M("orange",(1,0.45,0.05),0.5))

# ---------------- the three of them ----------------
def student(grad=False):
  skin=(0.94,0.64,0.48); hair=(0.24,0.1,0.04); navy=(0.04,0.06,0.18)
  cloth=navy if grad else (0.6,0.05,0.1); pants=navy if grad else (0.1,0.2,0.42)
  body,arms,legs=Part(),{},{}
  torso(body,cloth,pants,1.08)
  if grad:
    body.add('box(0.012,0.1,0.34, at=(0.146,0,1.04))',M("collar",(0.96,0.95,0.9),0.7))
    body.add('loft([(0.86,[(0.158,-0.014),(0.166,0),(0.158,0.014)]), (1.18,[(0.135,-0.03),(0.143,0),(0.135,0.03)])])',M("tie",(0.85,0.07,0.06),0.45))
    body.add(pipe([(0.1,0.2,1.2),(0.172,0.06,1.02),(0.15,-0.15,0.84)],0.032),M("sash",(0.95,0.72,0.1),0.55))
  else:
    body.add('text3d("ALMA", height=0.09, depth=0.014) | rot(90,0,90) | move(0.148,0,1.01)',M("ink",(0.98,0.82,0.3),0.6))
    body.add('box(0.05,0.2,0.09, at=(0.13,0,0.875)) | bevel(all,0.02,segs=1)',M("pocket",(0.42,0.03,0.07),0.9))
    body.add('torus(0.108,0.042, segs=24, rings=10) | scale(1,1.12,1) | rot(0,-10,0) | move(0.015,0,1.215)',M("scarf",(0.95,0.72,0.1),0.9))
    body.add(pipe([(0.11,0.07,1.2),(0.168,0.085,1.07),(0.163,0.09,0.95)],0.033),M("scarf",(0.95,0.72,0.1),0.9))
    body.add('box(0.17,0.3,0.34, at=(-0.215,0,1.0)) | bevel(all,0.075,segs=2)',M("bag",(0.04,0.3,0.24),0.8))
  head(body,skin,hair,'happy'); hair_student(body,hair,grad)
  for n,s,up in [('arm_l',1,False),('arm_r',-1,True)]:
    a=arms[n]=Part(); hand=arm(a,s,up,cloth,skin)
    bottle(a,(hand[0]+0.035,hand[1],hand[2]+0.04),(0.35,0.16,0.02) if up else (0.06,0.4,0.1))
  for n,s in [('leg_l',1),('leg_r',-1)]:
    legs[n]=Part(); leg(legs[n],s,pants,(0.1,0.04,0.02) if grad else (0.82,0.1,0.08))
  return body,arms,legs

def fattone():
  skin=(0.7,0.68,0.5); cloth=(0.17,0.25,0.12); pants=(0.16,0.17,0.21); hair=(0.1,0.07,0.04)
  body,arms,legs=Part(),{},{}
  torso(body,cloth,pants,0.82)
  body.add('box(0.05,0.25,0.11, at=(0.128,0,0.9)) | bevel(all,0.02,segs=1)',M("pouch",(0.1,0.15,0.07),0.95))
  body.add('box(0.008,0.012,0.36, at=(0.149,0,1.03))',M("zip",(0.75,0.76,0.78),0.3,1.0))
  for s in (-1,1):
    body.add(pipe([(0.11,s*0.05,1.22),(0.165,s*0.06,1.08),(0.17,s*0.055,0.98)],0.011),M("string",(0.86,0.84,0.76),0.8))
  body.add('box(0.01,0.085,0.075, at=(0.146,0.095,1.08))',M("patch",(0.75,0.35,0.06),0.9))
  head(body,skin,hair,'sleepy'); hood(body,cloth,hair)
  for n,s,up in [('arm_l',1,False),('arm_r',-1,True)]:
    a=arms[n]=Part(); hand=arm(a,s,up,cloth,skin)
    if up: syringe(a,(hand[0]+0.035,hand[1],hand[2]+0.05))
  for n,s in [('leg_l',1),('leg_r',-1)]:
    legs[n]=Part(); leg(legs[n],s,pants,(0.55,0.54,0.5))
  return body,arms,legs

for name,make in [('studente',student),('laureato',lambda:student(True)),('fattone',fattone)]:
  body,arms,legs=make()
  lines=['smooth(50)']+body.code('body')
  for n,s in [('arm_l',1),('arm_r',-1)]: lines+=arms[n].code(n,(0,s*0.2,1.17))
  for n,s in [('leg_l',1),('leg_r',-1)]: lines+=legs[n].code(n,(0,s*0.095,0.74))
  open(f'{D}/{name}.sculta','w').write('\n'.join(lines)+'\n')
print('ok')
