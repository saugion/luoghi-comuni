# Perugia models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# ternano - red and green scarf and megaphone; jazzista - hat, shades and saxophone; goloso - the Eurochocolate
# tourist with a bag in each hand; sale - the packet of salt
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); DARK=(0.36,0.18,0.1)
def ternano():
  hair=(0.08,0.05,0.03); red=(0.72,0.04,0.04); green=(0.04,0.42,0.14); white=(0.96,0.95,0.91); jeans=(0.08,0.12,0.24)
  body=P.Part(); P.torso(body,red,jeans,1.12); P.shirt_stripes(body,green,1.12)
  P.head(body,SKIN,hair,'angry'); P.cap_hair(body,hair,0.6)
  # the scarf in the colours of the Ternana
  for i,c in enumerate((red,green,red)):
    body.add(f'loft([{P.oval(1.22+i*0.028,0.135,0.17)}, {P.oval(1.248+i*0.028,0.132,0.166)}], segs=20)',P.M("scarf%d"%i,c,0.9))
    body.add(f'box(0.035,0.09,0.09, at=(0.16,0.07,{1.14-i*0.09:.3f}))',P.M("scarf%d"%i,c,0.9))
  a=P.Part(); x,y,z=P.arm(a,1,'raised',red,SKIN)
  a.add(f'loft([(0.0, [(0.035*cos(2*pi*i/16), 0.035*sin(2*pi*i/16)) for i in range(16)]), (0.26, [(0.12*cos(2*pi*i/16), 0.12*sin(2*pi*i/16)) for i in range(16)])], segs=16) | rot(0,90,0) | move{P.V((x+0.04,y,z+0.04))}',P.M("horn",white,0.35))
  b=P.Part(); P.arm(b,-1,'low',red,SKIN)
  return body,{1:a,-1:b},P.legs_pair(jeans,(0.9,0.9,0.9))
def jazzista():
  hair=(0.05,0.04,0.04); coat=(0.16,0.05,0.3); black=(0.04,0.04,0.05); gold=(0.95,0.68,0.12); white=(0.96,0.95,0.91)
  body=P.Part(); P.torso(body,coat,black,0.95,buckle=False); P.lapels(body,white,black)
  P.head(body,DARK,hair,'smug'); P.shades(body); P.brim_hat(body,black,(0.6,0.04,0.06),0.29,0.17,0.13,0.17)
  body.add(P.ball(0.045,(0.215,0,P.HZ-0.17),(0.7,1.4,1.3),10),P.M("goatee",hair,0.9))
  # the saxophone, held across with both hands
  S=P.M("brass",gold,0.22,0.9,(0.14,0.09,0.01))
  b=P.Part(); x,y,z=P.arm(b,-1,'low',coat,DARK)
  b.add(P.pipe([(0.23,-0.02,1.3),(0.3,-0.1,1.14),(0.34,-0.17,0.94),(0.36,-0.2,0.74),(0.42,-0.2,0.66),(0.5,-0.2,0.72)],0.036),S)
  b.add(f'loft([(0.0, [(0.05*cos(2*pi*i/16), 0.05*sin(2*pi*i/16)) for i in range(16)]), (0.14, [(0.105*cos(2*pi*i/16), 0.105*sin(2*pi*i/16)) for i in range(16)])], segs=16) | move(0.5,-0.2,0.72)',S)
  for k in range(4): b.add(P.ball(0.022,(0.38,-0.155-k*0.012,1.06-k*0.085),segs=8),P.M("key",white,0.3))
  a=P.Part(); P.arm(a,1,'low',coat,DARK)
  return body,{1:a,-1:b},P.legs_pair(black,(0.06,0.04,0.03))
def goloso():
  hair=(0.55,0.28,0.08); yellow=(0.95,0.72,0.04); white=(0.96,0.95,0.91); choc=(0.24,0.1,0.03); short=(0.1,0.3,0.6)
  body=P.Part(); P.torso(body,yellow,short,1.35,buckle=False)
  P.head(body,SKIN,hair,'happy'); P.ball_cap(body,choc)
  body.add(P.ball(0.035,(0.205,0.05,P.HZ-0.15),(0.7,1.2,1),10),P.M("smear",choc,0.3))
  arms={}
  for s,pose in ((1,'down'),(-1,'raised')):
    p=P.Part(); x,y,z=P.arm(p,s,pose,yellow,SKIN)
    if s==1:
      p.add(f'box(0.22,0.1,0.26, at={P.V((x+0.02,y+0.03,z-0.17))}) | bevel(all,0.012,segs=1)',P.M("bag",choc,0.7))
      p.add(f'box(0.226,0.106,0.05, at={P.V((x+0.02,y+0.03,z-0.17))})',P.M("bagband",yellow,0.6))
      p.add(P.pipe([(x-0.05,y+0.03,z-0.04),(x+0.02,y,z+0.02),(x+0.09,y+0.03,z-0.04)],0.01),P.M("cord",white,0.6))
    else:
      p.add(f'box(0.04,0.17,0.28, at={P.V((x+0.05,y,z+0.11))}) | bevel(all,0.012,segs=1)',P.M("bar",choc,0.35))
      for k in range(3): p.add(f'box(0.046,0.15,0.012, at={P.V((x+0.05,y,z+0.05+k*0.075))})',P.M("groove",(0.4,0.2,0.07),0.4))
    arms[s]=p
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,SKIN,short,(0.94,0.92,0.88))
  return body,arms,legs
for f in [ternano,jazzista,goloso]:
  P.build(D,f.__name__,*f())
# the packet of salt: blue paper folded at the top, the word on a white band, a few grains spilt
paper=P.M("paper",(0.05,0.14,0.55),0.7,0,(0.01,0.03,0.14))
white=P.M("white",(0.98,0.97,0.93),0.6,0,(0.14,0.14,0.13))
L=['smooth(40)',
  f'_pacco = box(0.2,0.3,0.34, at=(0,0,0.17)) | bevel(all,0.025,segs=2) | {paper}',
  f'_piega = box(0.14,0.3,0.06, at=(0,0,0.36)) | bevel(all,0.02,segs=1) | {paper}',
  f'_fascia = box(0.204,0.304,0.12, at=(0,0,0.17)) | {white}',
  f'_croce = box(0.21,0.16,0.035, at=(0,0,0.17)) | {P.M("red",(0.75,0.05,0.05),0.6,0,(0.15,0,0))}',
  'body = _pacco | add(_piega) | add(_fascia) | add(_croce)']
for i in range(7):
  L.insert(-1,f'_g{i} = box(0.022,0.022,0.022, at=({0.12+0.02*(i%3):.3f},{-0.13+i*0.043:.3f},0.012)) | {white}')
  L[-1]+=f' | add(_g{i})'
open(D+'/sale.sculta','w').write('\n'.join(L)+'\n')
print('ok')
