# Aosta models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# croupier - the man from the casino of Saint-Vincent with his cards; landzetta - the carnival costume of the Coumba
# Freida: two colours, little mirrors, a tall hat with flowers; sabotier - the woodcarver with his clogs; stambecco;
# gracchio - the alpine chough; galletto - the wooden rooster of the Sant'Orso fair; sanbernardo - with his little cask
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); RUDDY=(0.88,0.45,0.34); RED=(0.82,0.05,0.05); BLACK=(0.02,0.02,0.03); WHITE=(0.96,0.95,0.92)
GOLD=(0.95,0.62,0.05)
def croupier():
  hair=(0.05,0.03,0.02); waist=(0.02,0.24,0.12); shirt=(0.95,0.94,0.9)
  body=P.Part(); P.torso(body,waist,BLACK,0.95,buckle=False); P.lapels(body,shirt,BLACK)
  for s in (-1,1): body.add(P.ball(0.042,(0.152,s*0.042,1.215),(0.5,1.2,0.85),10),P.M("bowtie",RED,0.4))
  for z in (1.04,0.96,0.88): body.add(P.ball(0.018,(0.156,0,z),segs=8),P.M("button",GOLD,0.3,0.9))
  P.head(body,SKIN,hair,'smug'); P.cap_hair(body,hair,0.3); P.moustache(body,hair,0.7)
  # a fan of cards in one hand, a chip held up in the other
  a=P.Part(); x,y,z=P.arm(a,1,'low',shirt,SKIN)
  for i,ang in enumerate((-28,0,28)):
    a.add(f'box(0.012,0.09,0.15, at=(0,0,0.075)) | rot({ang},0,0) | move{P.V((x+0.05+i*0.006,y,z+0.02))}',P.M("card",WHITE,0.6))
    a.add(P.ball(0.022,(x+0.062+i*0.006,y-0.0026*ang,z+0.1),(0.3,1,1),8),P.M("pip",RED if i!=1 else BLACK,0.5))
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',shirt,SKIN)
  b.add(f'cyl(0.085,0.028, segs=20) | rot(0,90,0) | move{P.V((x+0.06,y,z+0.07))}',P.M("chip",RED,0.35))
  b.add(f'cyl(0.045,0.032, segs=20) | rot(0,90,0) | move{P.V((x+0.062,y,z+0.07))}',P.M("chipin",WHITE,0.35))
  return body,{1:a,-1:b},P.legs_pair(BLACK,(0.01,0.01,0.012))
def landzetta():
  hair=(0.3,0.14,0.04); red=(0.8,0.05,0.03); yellow=(0.95,0.68,0.03); blue=(0.04,0.18,0.65); green=(0.03,0.4,0.14)
  body=P.Part(); P.torso(body,red,yellow,1.0,buckle=False)
  # the yellow half of the jacket, the braid and the little mirrors
  body.add(f'loft([{P.oval(0.82,0.156,0.197)}, {P.oval(1.0,0.156,0.208)}, {P.oval(1.17,0.13,0.217)}], segs=24) | cut(box(0.8,0.5,1.0, at=(0,0.25,1.0)))',P.M("half",yellow,0.8))
  body.add(P.pipe([(0.14,0,1.22),(0.16,0,1.0),(0.15,0,0.82)],0.018),P.M("braid",GOLD,0.35,0.8))
  for y,z in ((-0.1,1.12),(0.1,1.12),(-0.11,0.94),(0.11,0.94),(0.0,1.04)):
    body.add(P.ball(0.038,(0.158,y,z),(0.25,1,1),12),P.M("mirror",(0.75,0.85,0.95),0.05,0.9,(0.1,0.12,0.16)))
  # a belt of cowbell
  body.add('box(0.05,0.09,0.11, at=(0.165,0,0.74)) | bevel(all,0.02,segs=2)',P.M("bell",(0.72,0.5,0.12),0.3,0.8))
  P.head(body,RUDDY,hair,'happy')
  # the tall hat, covered in paper flowers, with ribbons down the back
  body.add(f'cyl(0.17,0.24, segs=24, at=(-0.03,0,{P.HZ+0.31}))',P.M("hat",yellow,0.7))
  body.add(f'torus(0.175,0.026, segs=28, rings=8) | move(-0.03,0,{P.HZ+0.21})',P.M("band",blue,0.6))
  import math
  for i in range(12):
    a=i*math.pi/6; c=(red,blue,green,WHITE)[i%4]
    body.add(P.ball(0.048,(-0.03+0.16*math.cos(a),0.16*math.sin(a),P.HZ+0.42+0.02*(i%2)),segs=10),P.M("flower"+str(i%4),c,0.7,0,tuple(v*0.15 for v in c)))
  for i,c in enumerate((blue,red,green)): body.add(P.pipe([(-0.19,(i-1)*0.08,P.HZ+0.2),(-0.27,(i-1)*0.12,P.HZ-0.12),(-0.24,(i-1)*0.15,P.HZ-0.36)],0.018),P.M("ribbon"+str(i),c,0.6))
  a=P.Part(); P.arm(a,1,'raised',yellow,SKIN)
  b=P.Part(); x,y,z=P.arm(b,-1,'low',red,SKIN)
  b.add(P.pipe([(x+0.02,y,z-0.12),(x+0.02,y,z+0.16)],0.022),P.M("stick",(0.35,0.18,0.06),0.8))
  b.add(P.ball(0.075,(x+0.02,y,z+0.22),segs=14),P.M("tuft",WHITE,0.95))
  legs={}
  for s,c in ((1,blue),(-1,red)): legs[s]=P.Part(); P.leg(legs[s],s,c,(0.06,0.03,0.02))
  return body,{1:a,-1:b},legs
def sabotier():
  hair=(0.55,0.55,0.55); shirt=(0.45,0.05,0.05); apron=(0.3,0.16,0.05); trousers=(0.12,0.09,0.06); wood=(0.6,0.35,0.1)
  body=P.Part(); P.torso(body,shirt,trousers,1.15,buckle=False)
  body.add(f'loft([{P.oval(0.56,0.155,0.17,0.02)}, {P.oval(0.82,0.165,0.18,0.01)}, {P.oval(1.04,0.158,0.15)}], segs=24)',P.M("apron",apron,0.9))
  P.head(body,RUDDY,hair,'angry'); P.moustache(body,hair,1.3)
  # the black felt hat of the valley
  P.brim_hat(body,(0.03,0.03,0.04),(0.45,0.05,0.05),brim=0.28,crown=0.18,height=0.13,z=0.16)
  # a wooden clog ready to fly, the gouge in the other hand
  a=P.Part(); x,y,z=P.arm(a,-1,'raised',shirt,SKIN); w=P.M("clog",wood,0.65)
  a.add(P.ball(0.085,(x+0.07,y,z+0.07),(1.6,0.9,0.75),16),w)
  a.add(P.ball(0.04,(x+0.21,y,z+0.11),(1.2,0.7,0.8),10),w)
  a.add(P.ball(0.045,(x+0.04,y,z+0.125),(1.2,1,0.4),10),P.M("hole",(0.12,0.06,0.02),0.9))
  b=P.Part(); x,y,z=P.arm(b,1,'low',shirt,SKIN)
  b.add(P.pipe([(x,y,z),(x+0.08,y,z+0.02)],0.028),P.M("handle",wood,0.6))
  b.add(P.pipe([(x+0.08,y,z+0.02),(x+0.2,y,z+0.05)],0.012),P.M("blade",(0.7,0.72,0.76),0.25,0.9))
  return body,{1:b,-1:a},P.legs_pair(trousers,(0.18,0.09,0.03))
for f in [croupier,landzetta,sabotier]:
  P.build(D,f.__name__,*f())

def write(name,lines):
  open(f'{D}/{name}.sculta','w').write('\n'.join(['smooth(50)']+lines)+'\n')
def stambecco():
  fur=(0.32,0.19,0.09); dark=(0.12,0.07,0.03); pale=(0.75,0.65,0.48); horn=(0.22,0.17,0.11)
  F=P.M("fur",fur,0.95); b=P.Part()
  b.add(P.ball(0.24,(0,0,0.6),(1.55,0.95,1.0),22),F)
  b.add(P.ball(0.2,(0.2,0,0.64),(1.0,1.0,1.05),18),F)
  b.add(P.ball(0.17,(-0.02,0,0.5),(1.7,0.85,0.7),18),P.M("belly",pale,0.95))
  b.add(P.pipe([(0.25,0,0.68),(0.43,0,0.9)],0.105),F)
  b.add(P.ball(0.13,(0.47,0,0.93),(1.15,0.95,1.0),18),F)
  b.add(P.ball(0.075,(0.6,0,0.875),(1.35,0.9,0.85),14),P.M("muzzle",pale,0.9))
  b.add(P.ball(0.028,(0.69,0,0.89),segs=10),P.M("nose",BLACK,0.4))
  b.add(P.pipe([(0.55,0,0.83),(0.53,0,0.7)],0.03),P.M("beard",dark,0.95))
  for s in (-1,1):
    b.add(P.ball(0.022,(0.57,s*0.085,0.97),segs=10),P.M("eye",BLACK,0.15))
    b.add(P.ball(0.05,(0.4,s*0.13,0.99),(0.5,1.5,0.8),10),F)
    # the great ridged horns, curving back over the shoulders
    pts=[(0.47,s*0.05,1.03),(0.45,s*0.09,1.24),(0.32,s*0.15,1.38),(0.14,s*0.2,1.38),(0.01,s*0.23,1.26),(-0.02,s*0.24,1.14)]
    for i in range(len(pts)-1): b.add(P.pipe([pts[i],pts[i+1]],0.048-i*0.007),P.M("horn",horn,0.6))
    for p in pts[1:5]: b.add(P.ball(0.043,p,(0.8,0.8,0.8),10),P.M("ridge",(0.42,0.34,0.22),0.7))
    for x in (0.26,-0.26):
      b.add(P.pipe([(x,s*0.14,0.5),(x+0.02,s*0.15,0.28)],0.062),F)
      b.add(P.pipe([(x+0.02,s*0.15,0.28),(x,s*0.15,0.05)],0.038),P.M("shin",dark,0.95))
      b.add(f'box(0.09,0.075,0.07, at=({x+0.015},{s*0.15},0.035)) | bevel(all,0.02,segs=2)',P.M("hoof",BLACK,0.5))
  b.add(P.ball(0.06,(-0.39,0,0.68),(0.7,0.7,1.3),10),P.M("tail",dark,0.95))
  write('stambecco',b.code('body'))
stambecco()
def gracchio():
  ink=(0.025,0.025,0.035); yellow=(0.95,0.72,0.02); red=(0.8,0.1,0.03)
  F=P.M("feathers",ink,0.45,0.25); body=P.Part()
  body.add(P.ball(0.11,(0,0,0.22),(1.6,0.95,0.95),20),F)
  body.add(P.ball(0.085,(0.18,0,0.31),segs=22),F)
  for s in (-1,1):
    body.add(P.ball(0.024,(0.245,s*0.042,0.335),segs=12),P.M("eyew",WHITE,0.3,0,(0.25,0.25,0.25)))
    body.add(P.ball(0.013,(0.266,s*0.044,0.335),segs=10),P.M("eye",BLACK,0.15))
    body.add(P.pipe([(0.02,s*0.05,0.14),(0.04,s*0.055,0.04)],0.014),P.M("leg",red,0.5))
  body.add(P.pipe([(0.25,0,0.3),(0.31,0,0.29),(0.34,0,0.265)],0.022),P.M("beak",yellow,0.35,0,(0.25,0.17,0)))
  body.add('box(0.24,0.13,0.022, at=(-0.27,0,0.22)) | bevel(vertical,0.04,segs=2)',F)
  lines=body.code('body')
  for s,n in ((1,'l'),(-1,'r')):
    w=P.Part()
    pts=lambda l:'['+', '.join(f'({x},{s*y:.3f})' for x,y in l)+']'
    w.add(f'extrude2d({pts([(0.09,0.06),(0.09,0.27),(-0.01,0.32),(-0.11,0.26),(-0.12,0.07)][::s])}, -0.012, 0.012) | move(0,0,0.26)',F)
    w.add(f'extrude2d({pts([(0.08,0.25),(0.04,0.46),(-0.01,0.39),(-0.03,0.49),(-0.06,0.39),(-0.09,0.46),(-0.11,0.25),(-0.01,0.31)][::s])}, -0.008, 0.008) | move(0,0,0.26)',P.M("primary",(0.06,0.07,0.11),0.4,0.3))
    lines+=w.code(f'wing_{n}',(0,s*0.06,0.26))
  write('gracchio',lines)
gracchio()
# the galletto of the fair: turned and carved from pale wood, with a crest like a fan and a tail of thin shavings
def galletto():
  wood=P.M("wood",(0.78,0.48,0.2),0.65,0,(0.1,0.05,0.01)); dk=P.M("dark",(0.36,0.17,0.05),0.7); ink=P.M("ink",(0.03,0.02,0.02),0.3)
  b=P.Part()
  b.add('cyl(0.1,0.035, segs=24, at=(0,0,0.018))',dk)
  b.add('cyl(0.028,0.09, segs=12, at=(0,0,0.075))',wood)
  b.add(P.ball(0.11,(0,0,0.2),(1.2,0.75,0.95),22),wood)
  b.add(P.pipe([(0.06,0,0.23),(0.1,0,0.35)],0.045),wood)
  b.add(P.ball(0.06,(0.11,0,0.37),segs=18),wood)
  for x,z,r in [(0.08,0.44,0.028),(0.115,0.452,0.031),(0.15,0.43,0.024)]: b.add(P.ball(r,(x,0,z),(1,0.3,1),12),dk)
  b.add('cone(0.025,0.002,0.065) | rot(0,95,0) | move(0.165,0,0.37)',dk)
  for s in (-1,1):
    b.add(P.ball(0.012,(0.152,s*0.04,0.385),segs=8),ink)
    b.add(P.ball(0.065,(-0.01,s*0.082,0.21),(1.2,0.2,0.75),14),dk)
  for i in range(5):
    z=0.28+i*0.04
    b.add(P.pipe([(-0.09,0,0.21),(-0.17+i*0.008,0,z),(-0.2+i*0.018,0,z+0.05)],0.014),wood if i%2 else dk)
  write('galletto',b.code('body'))
galletto()
def sanbernardo():
  white=(0.94,0.9,0.83); rust=(0.55,0.2,0.05); dark=(0.09,0.05,0.03)
  W=P.M("white",white,0.95); R=P.M("rust",rust,0.95); b=P.Part()
  b.add(P.ball(0.27,(0,0,0.56),(1.6,1.0,1.0),22),W)
  b.add(P.ball(0.25,(-0.14,0,0.62),(1.35,1.02,0.9),20),R)
  b.add(P.ball(0.23,(0.27,0,0.6),(1.0,1.02,1.1),18),W)
  b.add(P.ball(0.19,(0.45,0,0.86),(1.0,1.05,1.0),22),R)
  b.add(P.ball(0.075,(0.6,0,0.91),(0.9,0.7,1.5),12),W)
  b.add(P.ball(0.11,(0.6,0,0.79),(1.2,1.15,0.85),16),W)
  b.add(P.ball(0.045,(0.73,0,0.83),(1,1.3,0.9),12),P.M("nose",BLACK,0.35))
  # the happy tongue
  b.add(P.ball(0.05,(0.67,0,0.66),(0.8,1.0,1.7),12),P.M("tongue",(0.9,0.2,0.28),0.45,0,(0.2,0.02,0.04)))
  for s in (-1,1):
    b.add(P.ball(0.03,(0.62,s*0.085,0.92),segs=12),P.M("eyew",WHITE,0.3))
    b.add(P.ball(0.019,(0.645,s*0.087,0.92),segs=10),P.M("eye",dark,0.15))
    b.add(P.ball(0.1,(0.41,s*0.2,0.85),(0.8,0.45,1.5),14),P.M("ear",dark,0.95))
    for x in (0.27,-0.27):
      b.add(P.pipe([(x,s*0.16,0.48),(x+0.01,s*0.18,0.1)],0.088),W)
      b.add(P.ball(0.1,(x+0.04,s*0.18,0.06),(1.25,1,0.65),12),W)
  b.add(P.pipe([(-0.4,0,0.66),(-0.57,0,0.78),(-0.64,0,0.95)],0.06),R)
  b.add('torus(0.19,0.028, segs=28, rings=8) | rot(0,52,0) | move(0.36,0,0.7)',P.M("collar",RED,0.5))
  # the little cask under the chin
  b.add(f'cyl(0.095,0.2, segs=20) | rot(90,0,0) | move(0.55,0,0.5)',P.M("cask",(0.5,0.27,0.07),0.6))
  for y in (-0.07,0.07): b.add(f'torus(0.097,0.012, segs=24, rings=8) | rot(90,0,0) | move(0.55,{y},0.5)',P.M("hoop",(0.2,0.2,0.22),0.4,0.7))
  write('sanbernardo',b.code('body'))
sanbernardo()
print('ok')
