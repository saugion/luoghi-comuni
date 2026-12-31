# Matera models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# turista - sandals, sun hat and trolley; comparsa - an extra in tunic and sandals with his staff; agente - dinner jacket
# and water pistol; assistente - headset and megaphone; calessino - the little three-wheeler; grillaio - the lesser
# kestrel; cucu - the clay whistle
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); TAN=(0.72,0.38,0.22); RED=(0.82,0.05,0.05); BLACK=(0.02,0.02,0.03); WHITE=(0.96,0.95,0.92)
def trolley():
  shirt=(0.92,0.3,0.06); shorts=(0.55,0.42,0.22); hair=(0.55,0.3,0.08)
  body=P.Part(); P.torso(body,shirt,shorts,1.12,buckle=False)
  P.head(body,(0.96,0.55,0.45),hair,'happy'); P.brim_hat(body,(0.9,0.84,0.66),(0.1,0.3,0.6),brim=0.3,crown=0.19,z=0.17)
  body.add(P.pipe([(0.13,-0.12,1.2),(0.17,0,0.98),(0.13,0.12,1.2)],0.01),P.M("strap",BLACK,0.6))
  body.add('box(0.07,0.14,0.095, at=(0.17,0,0.96)) | bevel(all,0.015,segs=2)',P.M("camera",(0.06,0.06,0.07),0.4))
  body.add('cyl(0.038,0.05, segs=16) | rot(0,90,0) | move(0.22,0,0.96)',P.M("lens",(0.25,0.4,0.6),0.15,0.6))
  # the trolley, dragged along by the right hand
  a=P.Part(); x,y,z=P.arm(a,-1,'down',shirt,SKIN); blue=P.M("case",(0.03,0.22,0.65),0.35)
  a.add(P.pipe([(x+0.03,y,z),(x-0.16,y-0.02,0.5)],0.016),P.M("bar",(0.6,0.62,0.66),0.3,0.9))
  a.add(f'box(0.2,0.18,0.38, at={P.V((x-0.18,y-0.04,0.3))}) | bevel(all,0.05,segs=2)',blue)
  for dy in (-0.05,0.05): a.add(f'cyl(0.04,0.03, segs=12) | rot(90,0,0) | move{P.V((x-0.18,y-0.04+dy,0.07))}',P.M("wheel",BLACK,0.6))
  b=P.Part(); P.arm(b,1,'raised',shirt,SKIN)
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,SKIN,shorts,(0.35,0.2,0.08),sandal=True)
  return body,{1:b,-1:a},legs
def comparsa():
  tunic=(0.62,0.48,0.28); sash=(0.45,0.08,0.05); hair=(0.2,0.1,0.04)
  body=P.Part(); P.torso(body,tunic,tunic,1.0,buckle=False)
  body.add(f'loft([{P.oval(0.38,0.19,0.22)}, {P.oval(0.6,0.165,0.205)}, {P.oval(0.82,0.156,0.197)}], segs=24)',P.M("robe",tunic,0.95))
  body.add(P.pipe([(0.1,0.18,1.22),(0.17,0.02,1.0),(0.12,-0.17,0.82)],0.035),P.M("sash",sash,0.9))
  body.add(f'loft([{P.oval(0.78,0.162,0.204)}, {P.oval(0.83,0.162,0.204)}], segs=24)',P.M("rope",(0.35,0.2,0.08),0.9))
  P.head(body,SKIN,hair,'sleepy'); P.cap_hair(body,hair,0.8)
  for s in (-1,1): body.add(P.ball(0.09,(0.09,s*0.07,P.HZ-0.17),(0.9,1,1.1),12),P.M("hair",hair,0.95))
  # the wristwatch nobody told him to take off
  a=P.Part(); x,y,z=P.arm(a,1,'down',tunic,TAN,cuff=False); a.add(f'cyl(0.066,0.035, segs=16, at={P.V((x-0.012,y,z+0.075))})',P.M("watch",(0.05,0.05,0.06),0.3,0.6))
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',tunic,TAN,cuff=False); wood=P.M("wood",(0.35,0.18,0.06),0.8)
  b.add(P.pipe([(x+0.02,y,z-0.6),(x+0.02,y,z+0.42),(x+0.08,y,z+0.52),(x+0.14,y,z+0.45)],0.028),wood)
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,TAN,tunic,(0.35,0.2,0.08),sock=TAN,sandal=True)
  return body,{1:a,-1:b},legs
def agente():
  hair=(0.05,0.03,0.02); jacket=(0.012,0.012,0.018)
  body=P.Part(); P.torso(body,jacket,jacket,0.95,buckle=False); P.lapels(body,WHITE,BLACK)
  for s in (-1,1): body.add(P.ball(0.035,(0.15,s*0.035,1.21),(0.5,1.2,0.8),10),P.M("bowtie",BLACK,0.4))
  P.head(body,SKIN,hair,'smug'); P.cap_hair(body,hair,0.3); P.shades(body)
  a=P.Part(); x,y,z=P.arm(a,-1,'raised',jacket,SKIN); gun=P.M("toy",(0.05,0.6,0.75),0.3)
  a.add(f'box(0.22,0.05,0.07, at={P.V((x+0.11,y,z+0.06))}) | bevel(all,0.02,segs=2)',gun)
  a.add(f'box(0.05,0.045,0.11, at={P.V((x+0.04,y,z-0.01))}) | bevel(all,0.015,segs=1)',gun)
  a.add(P.ball(0.035,(x+0.09,y,z+0.12),(1.2,1,1),10),P.M("tank",(0.95,0.45,0.05),0.25))
  b=P.Part(); x,y,z=P.arm(b,1,'low',jacket,SKIN)
  b.add(f'cyl(0.012,0.1, segs=10, at={P.V((x+0.05,y,z+0.08))})',P.M("stem",(0.8,0.85,0.9),0.1,0.8))
  b.add(f'loft([(0, [(0.008*cos(2*pi*i/20), 0.008*sin(2*pi*i/20)) for i in range(20)]), (0.09, [(0.075*cos(2*pi*i/20), 0.075*sin(2*pi*i/20)) for i in range(20)])], segs=20) | move{P.V((x+0.05,y,z+0.12))}',P.M("glass",(0.6,0.8,0.85),0.08,0.5))
  b.add(P.ball(0.025,(x+0.05,y,z+0.2),segs=10),P.M("olive",(0.3,0.45,0.04),0.4))
  return body,{1:b,-1:a},P.legs_pair(jacket,(0.01,0.01,0.012))
def assistente():
  hair=(0.35,0.08,0.03); shirt=(0.03,0.032,0.04); jeans=(0.08,0.16,0.35)
  body=P.Part(); P.torso(body,shirt,jeans,0.98,buckle=False)
  body.add('box(0.02,0.19,0.07, at=(0.15,0,1.06)) | bevel(all,0.006,segs=1)',P.M("badge",(1.0,0.7,0.05),0.6,0,(0.2,0.12,0)))
  body.add(P.pipe([(0.1,-0.09,1.24),(0.17,0,1.0),(0.1,0.09,1.24)],0.008),P.M("lanyard",RED,0.6))
  body.add('box(0.015,0.09,0.12, at=(0.175,0,0.95))',P.M("pass",WHITE,0.5))
  P.head(body,SKIN,hair,'angry'); P.cap_hair(body,hair,0.7); body.add(P.ball(0.12,(-0.2,0,P.HZ+0.07),segs=14),P.M("hair",hair,0.7))
  phones=P.M("phones",(0.05,0.05,0.06),0.4)
  for s in (-1,1): body.add(f'cyl(0.065,0.05, segs=16) | rot(90,0,0) | move(-0.01,{s*0.225},{P.HZ})',phones)
  body.add(P.pipe([(-0.01,-0.23,P.HZ+0.04),(-0.03,-0.14,P.HZ+0.25),(-0.04,0,P.HZ+0.29),(-0.03,0.14,P.HZ+0.25),(-0.01,0.23,P.HZ+0.04)],0.018),phones)
  body.add(P.pipe([(0.02,-0.24,P.HZ-0.02),(0.17,-0.17,P.HZ-0.11),(0.22,-0.08,P.HZ-0.11)],0.009),phones)
  a=P.Part(); x,y,z=P.arm(a,-1,'raised',shirt,SKIN); horn=P.M("horn",(0.95,0.93,0.88),0.35)
  a.add(f'loft([(0, [(0.04*cos(2*pi*i/20), 0.04*sin(2*pi*i/20)) for i in range(20)]), (0.3, [(0.13*cos(2*pi*i/20), 0.13*sin(2*pi*i/20)) for i in range(20)])], segs=20) | rot(0,90,0) | move{P.V((x+0.02,y,z+0.07))}',horn)
  a.add(f'torus(0.13,0.014, segs=28, rings=8) | rot(0,90,0) | move{P.V((x+0.32,y,z+0.07))}',P.M("rim",RED,0.4))
  b=P.Part(); x,y,z=P.arm(b,1,'low',shirt,SKIN)
  b.add(f'box(0.02,0.2,0.27, at={P.V((x+0.05,y,z+0.08))})',P.M("board",(0.35,0.2,0.08),0.7)); b.add(f'box(0.022,0.17,0.22, at={P.V((x+0.053,y,z+0.07))})',P.M("paper",WHITE,0.8))
  return body,{1:b,-1:a},P.legs_pair(jeans,(0.8,0.8,0.76))
for f in [trolley,comparsa,agente,assistente]:
  P.build(D,f.__name__,*f())

def write(name,lines):
  open(f'{D}/{name}.sculta','w').write('\n'.join(['smooth(50)']+lines)+'\n')
# the calessino: a red three-wheeler with a white awning, the driver's head peeping out, wheels that turn
def calessino():
  red=P.M("red",RED,0.35,0.2); white=P.M("canvas",WHITE,0.8); chrome=P.M("chrome",(0.75,0.77,0.8),0.25,0.9); tyre=P.M("tyre",BLACK,0.7); glass=P.M("glass",(0.35,0.6,0.8),0.1,0.4); seat=P.M("seat",(0.35,0.18,0.06),0.8)
  body=P.Part()
  body.add('box(0.9,0.8,0.34, at=(-0.2,0,0.45)) | bevel(all,0.09,segs=3)',red)
  body.add('box(0.5,0.56,0.42, at=(0.42,0,0.52)) | bevel(all,0.16,segs=3)',red)
  body.add('box(0.04,0.5,0.34, at=(0.56,0,0.92)) | rot(0,0,0) | bevel(all,0.015,segs=1)',glass)
  body.add('box(0.5,0.7,0.1, at=(-0.34,0,0.68)) | bevel(all,0.04,segs=2)',seat)
  body.add('box(0.1,0.74,0.3, at=(-0.6,0,0.82)) | bevel(all,0.04,segs=2)',seat)
  for x in (-0.6,0.56):
    for y in (-0.36,0.36): body.add(P.pipe([(x,y*(0.75 if x>0 else 1),0.6),(x,y*(0.75 if x>0 else 1),1.38)],0.018),chrome)
  body.add('box(1.32,0.9,0.07, at=(-0.02,0,1.41)) | bevel(all,0.033,segs=2)',white)
  for x in (-0.54,-0.3,-0.06,0.18,0.42): body.add(f'box(0.12,0.92,0.075, at=({x},0,1.41))',P.M("stripe",RED,0.8))
  body.add(P.ball(0.07,(0.69,0,0.58),(0.6,1,1),14),P.M("lamp",(1,0.92,0.55),0.2,0,(0.8,0.7,0.3)))
  body.add('box(0.03,0.26,0.1, at=(-0.66,0,0.44))',P.M("plate",WHITE,0.5))
  lines=body.code('body')+P.seated_head('driver',SKIN,(0.1,0.06,0.03),'smug',(0.2,0,1.0),0.75,lambda p:P.coppola(p,(0.12,0.14,0.18)))
  for n,x,y in [('wheel_f',0.5,0),('wheel_l',-0.42,0.42),('wheel_r',-0.42,-0.42)]:
    w=P.Part()
    w.add(f'torus(0.14,0.06, segs=24, rings=12) | rot(90,0,0) | move({x},{y},0.2)',tyre)
    w.add(f'cyl(0.1,0.07, segs=18) | rot(90,0,0) | move({x},{y},0.2)',chrome)
    lines+=w.code(n,(x,y,0.2))
  write('calessino',lines)
calessino()
# the lesser kestrel: rufous back with no spots, grey blue head and tail, long pointed wings that beat
def grillaio():
  rufous=(0.55,0.17,0.04); grey=(0.3,0.38,0.5); buff=(0.85,0.58,0.3); dark=(0.05,0.04,0.04); yellow=(0.95,0.7,0.05)
  body=P.Part()
  body.add(P.ball(0.11,(0,0,0.22),(1.55,0.95,0.95),20),P.M("back",rufous,0.85))
  body.add(P.ball(0.095,(0.06,0,0.19),(1.2,0.95,0.95),18),P.M("breast",buff,0.85))
  body.add(P.ball(0.085,(0.18,0,0.32),segs=22),P.M("head",grey,0.8))
  for s in (-1,1):
    body.add(P.ball(0.03,(0.24,s*0.045,0.34),segs=14),P.M("ring",yellow,0.4,0,(0.2,0.15,0)))
    body.add(P.ball(0.019,(0.262,s*0.049,0.34),segs=10),P.M("eye",dark,0.15))
    body.add(P.pipe([(0.02,s*0.05,0.14),(0.04,s*0.055,0.04)],0.014),P.M("leg",yellow,0.5))
  body.add(P.ball(0.032,(0.262,0,0.31),(1.3,1,0.9),12),P.M("cere",yellow,0.5))
  body.add(P.pipe([(0.28,0,0.31),(0.31,0,0.295),(0.312,0,0.27)],0.016),P.M("beak",dark,0.3))
  body.add('box(0.24,0.12,0.02, at=(-0.27,0,0.22)) | bevel(vertical,0.04,segs=2)',P.M("tail",grey,0.85))
  body.add('box(0.05,0.14,0.022, at=(-0.39,0,0.22))',P.M("band",dark,0.85))
  lines=body.code('body')
  for s,n in ((1,'l'),(-1,'r')):
    w=P.Part()
    pts=lambda l:'['+', '.join(f'({x},{s*y:.3f})' for x,y in l)+']'
    w.add(f'extrude2d({pts([(0.08,0.06),(0.07,0.24),(-0.01,0.3),(-0.1,0.24),(-0.11,0.07)][::s])}, -0.012, 0.012) | move(0,0,0.26)',P.M("cover",rufous,0.85))
    w.add(f'extrude2d({pts([(0.07,0.23),(0.0,0.5),(-0.06,0.49),(-0.1,0.23),(-0.01,0.29)][::s])}, -0.008, 0.008) | move(0,0,0.26)',P.M("primary",dark,0.85))
    lines+=w.code(f'wing_{n}',(0,s*0.06,0.26))
  write('grillaio',lines)
grillaio()
# the cucù: a painted clay rooster that whistles, on a round foot
def cucu():
  clay=P.M("clay",(0.96,0.9,0.74),0.6,0,(0.08,0.06,0.03)); red=P.M("red",RED,0.5,0,(0.15,0,0)); blue=P.M("blue",(0.03,0.18,0.6),0.5); gold=P.M("gold",(0.95,0.62,0.05),0.4,0.3,(0.12,0.07,0)); ink=P.M("ink",(0.03,0.02,0.02),0.3)
  b=P.Part()
  b.add('cyl(0.09,0.04, segs=24, at=(0,0,0.02))',blue)
  b.add('cyl(0.05,0.1, segs=16, at=(0,0,0.08))',clay)
  b.add(P.ball(0.12,(0,0,0.2),(1.15,0.9,0.95),22),clay)
  b.add(P.pipe([(0.06,0,0.24),(0.09,0,0.34)],0.055),clay)
  b.add(P.ball(0.07,(0.1,0,0.37),segs=18),clay)
  for x,z,r in [(0.07,0.45,0.03),(0.11,0.455,0.033),(0.145,0.43,0.025)]: b.add(P.ball(r,(x,0,z),(1,0.45,1),12),red)
  b.add('cone(0.028,0.002,0.07) | rot(0,95,0) | move(0.16,0,0.37)',gold)
  b.add(P.ball(0.022,(0.165,0,0.33),(0.8,0.7,1.4),10),red)
  for s in (-1,1):
    b.add(P.ball(0.013,(0.145,s*0.045,0.39),segs=8),ink)
    b.add(P.ball(0.07,(-0.01,s*0.1,0.21),(1.2,0.35,0.8),14),blue)
    b.add(P.ball(0.028,(0.02,s*0.125,0.22),(1,0.4,1),10),gold)
  for i,(c,z) in enumerate([(red,0.3),(gold,0.34),(blue,0.37)]): b.add(P.pipe([(-0.1,0,0.22),(-0.17-0.015*i,0,z),(-0.2-0.02*i,0,z+0.04)],0.022),c)
  b.add('torus(0.085,0.012, segs=28, rings=8) | rot(0,20,0) | move(0.04,0,0.22)',red)
  write('cucu',b.code('body'))
cucu()
print('ok')
