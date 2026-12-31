# Urbino models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# fuorisede - the student with the trolley; pesarese - with the flag of Pesaro; critico - beret, round glasses and a big book
# brillo - the student of the Thursday night, glass in hand; pennello - Raffaello's brush
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); PALE=(0.95,0.68,0.55)
WHITE=(0.96,0.95,0.91)
def fuorisede():
  hair=(0.2,0.09,0.03); hoodie=(0.8,0.12,0.06); jeans=(0.06,0.12,0.34); teal=(0.02,0.42,0.4)
  body=P.Part(); P.torso(body,hoodie,jeans,1.0,buckle=False)
  P.head(body,SKIN,hair,'sleepy'); P.cap_hair(body,hair,0.7,(1.08,1.12,0.9))
  # the backpack
  body.add('box(0.18,0.32,0.4, at=(-0.2,0,1.02)) | bevel(all,0.07,segs=2)',P.M("zaino",(0.1,0.12,0.14),0.8))
  # the trolley, pushed ahead at full speed
  a=P.Part(); x,y,z=P.arm(a,1,'low',hoodie,SKIN); steel=P.M("steel",(0.75,0.77,0.8),0.3,0.8)
  a.add(P.pipe([(x,y,z),(x+0.12,y+0.02,0.62)],0.018),steel)
  a.add(f'box(0.2,0.3,0.42, at={P.V((x+0.16,y+0.03,0.4))}) | bevel(all,0.05,segs=2)',P.M("trolley",teal,0.45,0.1,(0.0,0.08,0.08)))
  for dz in (-0.09,0.09): a.add(f'box(0.21,0.312,0.018, at={P.V((x+0.16,y+0.03,0.4+dz))})',P.M("banda",(0.95,0.75,0.1),0.6))
  for dy in (-0.11,0.11): a.add(P.ball(0.038,(x+0.16,y+0.03+dy,0.165)),P.M("wheel",(0.04,0.04,0.05),0.6))
  b=P.Part(); P.arm(b,-1,'down',hoodie,SKIN)
  return body,{1:a,-1:b},P.legs_pair(jeans,(0.9,0.9,0.86))
def pesarese():
  grey=(0.62,0.6,0.57); shirt=(0.9,0.9,0.86); red=(0.82,0.05,0.07); shorts=(0.05,0.2,0.5); tan=(0.74,0.4,0.24)
  body=P.Part(); P.torso(body,shirt,shorts,1.18,buckle=False)
  body.add(f'loft([{P.oval(0.93,0.182,0.198)}, {P.oval(1.03,0.158,0.212)}], segs=24)',P.M("fascia",red,0.8))
  P.head(body,tan,grey,'angry'); P.moustache(body,grey,1.2); P.cap_hair(body,grey,0.8,(1,1.02,0.7))
  # the flag of Pesaro, white and red, held high
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',shirt,tan)
  b.add(P.pipe([(x+0.02,y,z-0.2),(x+0.02,y,z+0.75)],0.018),P.M("asta",(0.6,0.62,0.66),0.3,0.8))
  for dz,col,n in ((0.66,(0.97,0.96,0.93),"bianco"),(0.5,red,"rosso")):
    b.add(f'box(0.018,0.34,0.16, at={P.V((x+0.02,y-0.19,z+dz))})',P.M(n,col,0.8,0,(col[0]*0.15,col[1]*0.15,col[2]*0.15)))
  a=P.Part(); P.arm(a,1,'down',shirt,tan)
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,tan,shorts,(0.35,0.18,0.08),sock=tan)
  return body,{1:a,-1:b},legs
def critico():
  grey=(0.8,0.78,0.74); black=(0.04,0.04,0.055); scarf=(0.85,0.6,0.05)
  body=P.Part(); P.torso(body,black,black,0.92,buckle=False)
  body.add(f'torus(0.092,0.038, segs=20, rings=10) | move(0,0,1.25)',P.M("scarf",scarf,0.8))
  body.add('box(0.026,0.075,0.34, at=(0.158,0.05,1.04))',P.M("scarf",scarf,0.8))
  P.head(body,PALE,grey,'smug'); P.cap_hair(body,grey,0.6,(1.05,1.14,0.72))
  body.add(P.ball(0.2,(-0.03,0.03,P.HZ+0.215),(1.1,1.2,0.4),18),P.M("basco",(0.55,0.03,0.06),0.85))
  body.add(P.ball(0.026,(-0.03,0.03,P.HZ+0.3)),P.M("basco",(0.55,0.03,0.06),0.85))
  gold=P.M("gold",(0.85,0.65,0.2),0.25,1.0)
  for s in (-1,1): body.add(f'torus(0.05,0.008, segs=20, rings=8) | rot(0,90,0) | move{P.V((0.228,s*0.078,P.HZ+0.035))}',gold)
  body.add(P.pipe([(0.232,-0.03,P.HZ+0.035),(0.232,0.03,P.HZ+0.035)],0.007),gold)
  # the big catalogue, and one finger in the air
  a=P.Part(); x,y,z=P.arm(a,1,'low',black,PALE)
  a.add(f'box(0.07,0.24,0.32, at={P.V((x+0.08,y,z+0.1))}) | bevel(all,0.012,segs=1)',P.M("libro",(0.05,0.22,0.12),0.6))
  a.add(f'box(0.05,0.215,0.295, at={P.V((x+0.095,y-0.01,z+0.1))})',P.M("pagine",(0.96,0.93,0.82),0.9))
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',black,PALE)
  b.add(P.pipe([(x+0.02,y,z+0.02),(x+0.02,y,z+0.16)],0.022),P.M("skin",PALE,0.62))
  return body,{1:a,-1:b},P.legs_pair((0.22,0.14,0.08),(0.07,0.04,0.02))
def brillo():
  hair=(0.75,0.45,0.1); tee=(0.35,0.1,0.55); jeans=(0.1,0.16,0.26)
  body=P.Part(); P.torso(body,tee,jeans,1.0)
  P.head(body,SKIN,hair,'happy'); P.cap_hair(body,hair,0.6,(1.06,1.14,0.95))
  a=P.Part(); x,y,z=P.arm(a,1,'raised',tee,SKIN)
  a.add(f'cyl(0.05,0.13, segs=16, at={P.V((x+0.05,y,z+0.08))})',P.M("bicchiere",(0.9,0.55,0.1),0.15,0,(0.25,0.12,0.0)))
  a.add(f'cyl(0.053,0.03, segs=16, at={P.V((x+0.05,y,z+0.155))})',P.M("schiuma",(0.99,0.97,0.9),0.8,0,(0.15,0.15,0.12)))
  b=P.Part(); P.arm(b,-1,'down',tee,SKIN)
  return body,{1:a,-1:b},P.legs_pair(jeans,(0.85,0.2,0.1))
for f in [fuorisede,pesarese,critico,brillo]:
  P.build(D,f.__name__,*f())
# the brush: a long wooden handle, a silver ferrule and the bristles still full of paint
def part(shape,mat): return f'{shape} | {mat}'
L=['smooth(50)',
  '_manico = '+part('tube([(-0.26,0,0.05), (0.06,0,0.19)], r=0.026)',P.M("wood",(0.62,0.3,0.1),0.45,0,(0.08,0.03,0.0))),
  '_ghiera = '+part('tube([(0.05,0,0.186), (0.13,0,0.221)], r=0.036)',P.M("ferrule",(0.85,0.86,0.9),0.25,0.9)),
  '_setole = '+part('sphere(0.05, segs=14, rings=8) | scale(1.9,0.85,0.85) | rot(0,-24,0) | move(0.19,0,0.247)',P.M("bristle",(0.3,0.17,0.07),0.8)),
  '_colore = '+part('sphere(0.038, segs=12, rings=7) | scale(1.6,1,1) | rot(0,-24,0) | move(0.245,0,0.271)',P.M("paint",(0.05,0.2,0.75),0.3,0,(0.0,0.05,0.3))),
  '_pomo = '+part('sphere(0.038, segs=12, rings=7) | move(-0.265,0,0.048)',P.M("knob",(0.75,0.08,0.05),0.4,0,(0.15,0.0,0.0))),
  'body = _manico | add(_ghiera) | add(_setole) | add(_colore) | add(_pomo)']
open(D+'/pennello.sculta','w').write('\n'.join(L)+'\n')
print('ok')
