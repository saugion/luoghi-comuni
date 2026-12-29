# Bolzano models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# tirolese - in lederhosen and feathered hat; dirndl - the lady with the braids; contadino - blue apron and apples
# sciatore - crouched on his skis; tubista - the tuba of the village band; speck - a whole piece on its board
import os,math,random,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
# ---------------- the five of them, on the shared caricature body (../personaggi.py)
SKIN=(0.92,0.6,0.46)
def held(body,s,sleeve,skin,elbow,hand):
  """An arm that stays with the body, bent to hold something in front of it."""
  SL=P.M("sleeve",sleeve,0.85)
  body.add(P.pipe([(0,s*0.2,1.17),elbow,hand],0.064),SL)
  body.add(P.ball(0.066,elbow,segs=12),SL)
  body.add(P.ball(0.07,hand,segs=12),P.M("skin",skin,0.62))
def feathered_hat(body,col,band):
  H=P.M("hat",col,0.85); z=P.HZ+0.17
  body.add(f'cyl(0.29,0.026, segs=26, at=(-0.03,0,{z}))',H)
  body.add(f'cone(0.2,0.13,0.18, segs=22, z0={z}) | move(-0.03,0,0)',H)
  body.add(f'cyl(0.2,0.045, segs=22, at=(-0.03,0,{z+0.035}))',P.M("band",band,0.7))
  body.add(P.pipe([(-0.06,0.18,z+0.06),(-0.1,0.21,z+0.25),(-0.18,0.2,z+0.34)],0.034),P.M("feather",(0.97,0.97,0.95),0.8))
def lederhosen(body):
  """White shirt, leather shorts and the H-shaped braces."""
  white=(0.96,0.95,0.91); leather=(0.36,0.15,0.05); green=P.M("braces",(0.05,0.45,0.15),0.7)
  P.torso(body,white,leather,1.12,buckle=False)
  body.add(f'loft([{P.oval(0.7,0.15,0.19)}, {P.oval(0.9,0.178,0.2)}], segs=20)',P.M("pants",leather,0.7))
  for s in (-1,1): body.add(P.pipe([(0.183,s*0.085,0.89),(0.162,s*0.09,1.06),(0.135,s*0.095,1.18),(0.085,s*0.11,1.26)],0.024),green)
  body.add('box(0.03,0.19,0.065, at=(0.167,0,1.06))',green)
  body.add(P.ball(0.026,(0.19,0,1.06),segs=8),P.M("edelweiss",(0.98,0.98,0.95),0.6))
def short_legs(sock):
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,SKIN,(0.36,0.15,0.05),(0.14,0.07,0.03),sock=sock)
  return legs
def tirolese():
  hair=(0.55,0.24,0.04); white=(0.96,0.95,0.91)
  body=P.Part(); lederhosen(body); P.head(body,SKIN,hair,'happy'); P.moustache(body,hair,1.35); feathered_hat(body,(0.08,0.32,0.14),(0.8,0.08,0.08))
  a=P.Part(); P.arm(a,1,'down',white,SKIN)
  b=P.Part(); x,y,z=P.arm(b,-1,'low',white,SKIN); mx=x+0.08
  beer=P.M("beer",(1.0,0.66,0.05),0.15,0,(0.3,0.16,0.0))
  b.add(f'cyl(0.095,0.22, segs=18, at={P.V((mx,y,z+0.04))})',beer)
  b.add(P.ball(0.1,(mx,y,z+0.155),(1,1,0.55),14),P.M("foam",(0.99,0.98,0.93),0.9))
  b.add(f'torus(0.065,0.018, segs=18, rings=8) | rot(90,0,0) | move{P.V((mx-0.02,y-0.095,z+0.04))}',P.M("glass",(0.85,0.93,0.97),0.05,0.3))
  return body,{1:a,-1:b},short_legs((0.93,0.9,0.82))
def dirndl():
  hair=(0.98,0.74,0.18); white=(0.97,0.96,0.93); red=(0.82,0.03,0.09); green=(0.04,0.3,0.13)
  body=P.Part(); P.torso(body,white,red,0.95,buckle=False)
  body.add(f'loft([{P.oval(0.82,0.148,0.19)}, {P.oval(1.0,0.156,0.21)}, {P.oval(1.1,0.148,0.218)}], segs=24)',P.M("bodice",green,0.8))
  body.add(f'loft([{P.oval(0.42,0.27,0.32)}, {P.oval(0.62,0.215,0.265)}, {P.oval(0.86,0.152,0.192)}], segs=24)',P.M("skirt",red,0.8))
  rows=[P.oval(0.48,0.276,0.22),P.oval(0.66,0.226,0.19),P.oval(0.86,0.168,0.14)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.8,1.0, at=(-0.16,0,0.7)))',P.M("apron",(0.4,0.62,0.9),0.85))
  for z in (0.91,0.98,1.05): body.add(P.ball(0.018,(0.163,0,z),segs=8),P.M("gold",(1,0.76,0.22),0.22,1.0))
  P.head(body,SKIN,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.08,0.84)); P.quiff(body,hair,0.6)
  for s in (-1,1):
    for i in range(5): body.add(P.ball(0.072-i*0.006,(0.02+0.015*i,s*0.215,P.HZ-0.03-i*0.085),(1,1,1.15),10),P.M("hair",hair,0.6))
    body.add(P.ball(0.035,(0.095,s*0.215,P.HZ-0.45),segs=8),P.M("bow",red,0.7))
  a=P.Part(); P.arm(a,1,'down',SKIN,SKIN,cuff=False)
  # the rolling pin, raised
  b=P.Part(); x,y,z=P.arm(b,-1,'high',SKIN,SKIN,cuff=False); wood=P.M("wood",(0.85,0.57,0.22),0.6)
  b.add(P.pipe([(x,y,z-0.12),(x,y,z+0.5)],0.026),wood); b.add(P.pipe([(x,y,z+0.08),(x,y,z+0.38)],0.066),wood)
  for part,s in ((body,1),(body,-1)): part.add(P.ball(0.095,(0,s*0.2,1.16),segs=12),P.M("shirt",white,0.85))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,SKIN,white,(0.14,0.06,0.03),sock=white)
  return body,{1:a,-1:b},legs
def contadino():
  shirt=(0.78,0.12,0.08); grey=(0.55,0.5,0.45); pants=(0.2,0.16,0.12); skin=(0.86,0.54,0.4)
  body=P.Part(); P.torso(body,shirt,pants,1.15,buckle=False); P.shirt_stripes(body,(0.96,0.92,0.86),1.15)
  rows=[P.oval(0.5,0.17,0.19),P.oval(0.72,0.176,0.2),P.oval(0.9,0.19,0.205),P.oval(1.04,0.176,0.215),P.oval(1.12,0.155,0.2)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.6,1.0, at=(-0.16,0,0.8)))',P.M("apron",(0.05,0.17,0.6),0.85))
  P.head(body,skin,grey,'happy')
  body.add(f'sphere(0.175, segs=22) | scale(1.02,1.16,0.85) | move(0.045,0,{P.HZ-0.11}) | cut(box(0.3,0.34,0.17, at=(0.2,0,{P.HZ-0.075})))',P.M("beard",grey,0.95))
  P.brim_hat(body,(0.93,0.76,0.36),(0.3,0.5,0.14),0.32,0.18,0.11)
  red=P.M("apple",(0.86,0.04,0.04),0.3); leaf=P.M("leaf",(0.18,0.55,0.1),0.8)
  # the basket of apples on his left, an apple ready to fly in his right
  held(body,1,shirt,skin,(0.02,0.38,0.93),(0.2,0.4,0.93))
  body.add('cone(0.12,0.17,0.17, segs=20, z0=0.76) | move(0.28,0.33,0)',P.M("basket",(0.6,0.36,0.12),0.85))
  body.add('torus(0.168,0.018, segs=24, rings=8) | move(0.28,0.33,0.93)',P.M("rim",(0.42,0.24,0.08),0.85))
  for i in range(7): body.add(P.ball(0.06,(0.28+(0 if i==0 else 0.095*math.cos(i*1.05)),0.33+(0 if i==0 else 0.095*math.sin(i*1.05)),0.95+(0.05 if i==0 else 0)),segs=10),red)
  b=P.Part(); x,y,z=P.arm(b,-1,'high',shirt,skin)
  b.add(P.ball(0.1,(x+0.01,y,z+0.12),(1,1,0.92),14),red)
  b.add(P.ball(0.045,(x+0.01,y+0.04,z+0.23),(1,0.5,0.35),8),leaf)
  b.add(P.pipe([(x+0.01,y,z+0.19),(x+0.01,y,z+0.26)],0.01),P.M("stem",(0.3,0.18,0.06),0.8))
  return body,{-1:b},P.legs_pair(pants,(0.18,0.1,0.05))
def sciatore():
  """Crouched on the skis: the body is lowered, the knees bent."""
  DOWN=0.14; orange=(0.98,0.36,0.03); blue=(0.05,0.12,0.45); skin=(0.93,0.58,0.45)
  red=P.M("ski",(0.85,0.04,0.08),0.3,0.3); black=P.M("boot",(0.07,0.07,0.09),0.5); pole=P.M("pole",(0.78,0.8,0.84),0.3,0.8)
  body=P.Part(); P.torso(body,orange,blue,1.0,buckle=False)
  body.add('box(0.012,0.02,0.34, at=(0.15,0,1.02))',P.M("zip",(0.95,0.95,0.97),0.3,0.6))
  P.head(body,skin,(0.3,0.16,0.06),'happy')
  body.add(f'sphere(0.245, segs=24, rings=14) | scale(1,1,0.95) | move(-0.02,0,{P.HZ+0.07}) | cut(box(0.6,0.6,0.3, at=(0,0,{P.HZ-0.01})))',P.M("helmet",(0.96,0.96,0.98),0.25))
  body.add(f'box(0.06,0.34,0.11, at=(0.205,0,{P.HZ+0.04})) | bevel(all,0.03,segs=2)',P.M("lens",(0.08,0.7,0.9),0.08,0.6))
  body.add(f'torus(0.228,0.018, segs=28, rings=8) | move(-0.015,0,{P.HZ+0.05})',P.M("strap",(0.08,0.08,0.1),0.6))
  arms,legs={},{}
  for s in (1,-1):
    a=arms[s]=P.Part(); x,y,z=P.arm(a,s,'low',orange,skin)
    a.add(P.pipe([(x+0.03,y,z+0.04),(-0.5,s*0.36,0.4)],0.014),pole)
    a.add('torus(0.055,0.012, segs=14, rings=6) | rot(0,-55,0) | move'+P.V((-0.45,s*0.352,0.43)),pole)
    l=legs[s]=P.Part()
    l.add(P.pipe([(-0.04,s*0.11,0.6),(0.19,s*0.125,0.4),(0.01,s*0.13,0.18)],0.092),P.M("pants",blue,0.6))
    l.add(P.ball(0.1,(0.19,s*0.125,0.4),segs=12),P.M("pants",blue,0.6))
    l.add(f'box(0.26,0.14,0.18, at=(0.03,{s*0.13},0.13)) | bevel(all,0.05,segs=2)',black)
    l.add(f'box(1.35,0.1,0.032, at=(0.1,{s*0.13},0.028))',red)
    l.add(P.pipe([(0.76,s*0.13,0.035),(0.9,s*0.13,0.13)],0.034),red)
  return body,arms,legs,DOWN
def tubista():
  hair=(0.32,0.15,0.04); white=(0.96,0.95,0.91)
  brass=P.M("brass",(0.98,0.74,0.2),0.25,0.8,(0.12,0.08,0.0))
  body=P.Part(); lederhosen(body); P.head(body,SKIN,hair,'happy'); P.moustache(body,hair,1.5); feathered_hat(body,(0.1,0.1,0.12),(0.8,0.08,0.08))
  body.add('torus(0.2,0.055, segs=30, rings=10) | rot(0,90,0) | move(0.29,0.11,0.96)',brass)
  body.add(P.pipe([(0.29,0.3,1.0),(0.2,0.4,1.35),(0.08,0.42,1.66)],0.06),brass)
  body.add('cone(0.075,0.23,0.25, segs=22, z0=1.62) | move(0.07,0.42,0)',brass)
  body.add(P.pipe([(0.3,-0.06,1.08),(0.29,-0.02,1.22),(0.25,0,P.HZ-0.14)],0.022),brass)
  held(body,1,white,SKIN,(0.08,0.38,0.92),(0.33,0.29,0.96))
  r=P.Part(); held(r,-1,white,SKIN,(0.1,-0.32,0.92),(0.36,-0.08,0.98))
  return body,{-1:r},short_legs((0.05,0.45,0.15))
def write_skier():
  body,arms,legs,down=sciatore()
  lines=['smooth(50)']+body.code('_up')+[f'body = _up | move(0,0,{-down})']
  for s,n in ((1,'l'),(-1,'r')):
    lines+=arms[s].code(f'_up_{n}')+[f'arm_{n} = _up_{n} | move(0,0,{-down}) | pivot((0,{s*0.2},{1.17-down:.2f}))']
    lines+=legs[s].code(f'leg_{n}',(0,s*0.11,0.6))
  open(f'{D}/sciatore.sculta','w').write('\n'.join(lines)+'\n')
def speck():
  CROSTA=M("rind",(0.32,0.1,0.05),0.75,0,(0.05,0.01,0)); CARNE=M("meat",(0.72,0.1,0.08),0.5,0,(0.14,0.01,0)); GRASSO=M("fat",(0.98,0.9,0.8),0.55,0,(0.14,0.11,0.08))
  LEGNO=M("wood",(0.66,0.44,0.2),0.7,0,(0.07,0.04,0.01)); SPAGO=M("string",(0.92,0.86,0.66),0.9)
  L=['smooth(45)']
  L.append(f'_tagliere = box(0.5,0.34,0.03) | bevel(all,0.01,segs=1) | move(0,0,0.015) | {LEGNO}')
  L.append(f'_pezzo = box(0.28,0.17,0.13) | bevel(all,0.05,segs=3) | move(-0.06,0,0.095) | {CROSTA}')
  L.append(f'_taglio = box(0.012,0.14,0.1, at=(0.085,0,0.095)) | {CARNE} | add(box(0.014,0.14,0.022, at=(0.086,0,0.13)) | {GRASSO}) | add(box(0.014,0.14,0.01, at=(0.086,0,0.083)) | {GRASSO})')
  L.append(f'_fette = [box(0.075,0.14,0.014, at=(0.145+0.022*i,0,0.038+0.01*i)) for i in range(3)] | {CARNE} | add([box(0.076,0.03,0.016, at=(0.145+0.022*i,0.04,0.039+0.01*i)) for i in range(3)] | {GRASSO})')
  L.append(f'_spago = torus(0.092,0.008, segs=24) | rot(0,90,0) | move(-0.1,0,0.095) | {SPAGO}')
  L.append('body = _tagliere | add(_pezzo) | add(_taglio) | add(_fette) | add(_spago)')
  return '\n'.join(L)+'\n'
for f in [tirolese,dirndl,contadino,tubista]:
  P.build(D,f.__name__,*f())
write_skier()
open(f'{D}/speck.sculta','w').write(speck())
print('ok')
