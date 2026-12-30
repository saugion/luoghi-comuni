# Trieste models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# mula - the girl of Barcola with her slipper; vecio - "no se pol" and his stamped form; barista - apron and cup
# velista - striped shirt and oar; cappello - the hat the bora took away
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P
SKIN=(0.92,0.6,0.46); TAN=(0.72,0.38,0.22)
def mula():
  hair=(0.3,0.12,0.04); suit=(0.02,0.55,0.62); white=(0.97,0.96,0.93)
  body=P.Part(); P.torso(body,suit,suit,0.92,buckle=False)
  P.head(body,TAN,hair,'smug'); P.cap_hair(body,hair,0.6,(1,1.1,0.86)); P.shades(body)
  body.add(P.ball(0.14,(-0.17,0,P.HZ+0.06),(1,1.2,1.3),12),P.M("hair",hair,0.6))
  # the towel round her hips
  body.add(f'loft([{P.oval(0.46,0.2,0.24)}, {P.oval(0.66,0.175,0.215)}, {P.oval(0.82,0.158,0.198)}], segs=24)',P.M("towel",(0.95,0.25,0.35),0.9))
  body.add(f'loft([{P.oval(0.53,0.198,0.236)}, {P.oval(0.57,0.193,0.232)}], segs=24)',P.M("towelband",white,0.9))
  a=P.Part(); P.arm(a,1,'down',TAN,TAN,cuff=False)
  # a slipper, ready to fly
  b=P.Part(); x,y,z=P.arm(b,-1,'high',TAN,TAN,cuff=False)
  b.add(f'box(0.09,0.14,0.34, at={P.V((x+0.03,y,z+0.16))}) | bevel(all,0.035,segs=2)',P.M("sole",(1.0,0.78,0.1),0.7,0,(0.12,0.08,0)))
  b.add(P.pipe([(x+0.09,y-0.06,z+0.16),(x+0.11,y,z+0.24),(x+0.09,y+0.06,z+0.16)],0.018),P.M("strap",(0.1,0.25,0.75),0.6))
  legs={}
  for s in (1,-1): legs[s]=P.Part(); P.bare_leg(legs[s],s,TAN,suit,(1.0,0.78,0.1),sock=TAN)
  return body,{1:a,-1:b},legs
def vecio():
  grey=(0.78,0.76,0.72); coat=(0.4,0.3,0.16); pants=(0.22,0.2,0.2); white=(0.95,0.94,0.9)
  body=P.Part(); P.torso(body,coat,pants,1.12,buckle=False); P.lapels(body,white,(0.55,0.06,0.06))
  P.head(body,SKIN,grey,'angry'); P.moustache(body,grey,1.3); P.coppola(body,(0.2,0.24,0.2))
  # the stamped form, held up in front of everybody
  a=P.Part(); x,y,z=P.arm(a,1,'low',coat,SKIN)
  a.add(f'box(0.02,0.24,0.32, at={P.V((x+0.07,y,z+0.1))})',P.M("paper",(0.98,0.97,0.9),0.8,0,(0.12,0.12,0.1)))
  for i in range(4): a.add(f'box(0.022,0.16,0.014, at={P.V((x+0.072,y,z+0.2-i*0.04))})',P.M("ink",(0.08,0.08,0.1),0.8))
  a.add(f'cyl(0.045,0.022, segs=18) | rot(0,90,0) | move{P.V((x+0.075,y+0.04,z+0.01))}',P.M("stamp",(0.8,0.04,0.06),0.6))
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',coat,SKIN)
  b.add(P.pipe([(x+0.02,y,z+0.02),(x+0.02,y,z+0.16)],0.022),P.M("skin",SKIN,0.62))   # the wagging finger
  return body,{1:a,-1:b},P.legs_pair(pants,(0.14,0.07,0.03))
def barista():
  hair=(0.06,0.04,0.03); white=(0.97,0.96,0.93); black=(0.05,0.05,0.07)
  body=P.Part(); P.torso(body,white,black,1.02,buckle=False)
  rows=[P.oval(0.44,0.17,0.19),P.oval(0.72,0.176,0.2),P.oval(0.9,0.17,0.205),P.oval(0.98,0.16,0.2)]
  body.add(f'loft([{", ".join(rows)}], segs=24) | cut(box(0.5,0.6,1.0, at=(-0.16,0,0.7)))',P.M("apron",black,0.8))
  body.add('box(0.02,0.09,0.042, at=(0.152,0,1.2))',P.M("bow",(0.6,0.03,0.05),0.6))
  P.head(body,SKIN,hair,'smug'); P.moustache(body,hair,1.6); P.cap_hair(body,hair,0.35)
  cup=P.M("cup",(0.98,0.98,0.96),0.25,0,(0.1,0.1,0.1)); coffee=P.M("coffee",(0.16,0.07,0.02),0.3)
  a=P.Part(); x,y,z=P.arm(a,1,'low',white,SKIN)
  a.add(f'cyl(0.16,0.016, segs=24, at={P.V((x+0.08,y,z+0.03))})',P.M("tray",(0.8,0.82,0.86),0.2,0.9))
  for dy in (-0.07,0.07): a.add(f'cyl(0.045,0.08, segs=14, at={P.V((x+0.08,y+dy,z+0.08))})',cup); a.add(f'cyl(0.038,0.008, segs=14, at={P.V((x+0.08,y+dy,z+0.122))})',coffee)
  b=P.Part(); x,y,z=P.arm(b,-1,'high',white,SKIN)
  b.add(f'cyl(0.075,0.12, segs=18, at={P.V((x+0.02,y,z+0.11))})',cup)
  b.add(f'torus(0.045,0.013, segs=18, rings=8) | rot(90,0,0) | move{P.V((x+0.02,y-0.09,z+0.11))}',cup)
  return body,{1:a,-1:b},P.legs_pair(black,(0.04,0.03,0.03))
def velista():
  hair=(0.85,0.6,0.2); white=(0.96,0.95,0.91); navy=(0.03,0.09,0.32)
  body=P.Part(); P.torso(body,white,(0.62,0.2,0.1),1.0); P.shirt_stripes(body,navy,1.0)
  P.head(body,TAN,hair,'happy'); P.ball_cap(body,navy)
  # the oar, over the shoulder
  b=P.Part(); x,y,z=P.arm(b,-1,'raised',navy,TAN); wood=P.M("wood",(0.8,0.52,0.2),0.6)
  b.add(P.pipe([(x+0.02,y,z-0.45),(x-0.04,y,z+0.55)],0.028),wood)
  b.add(f'box(0.035,0.16,0.36, at={P.V((x-0.055,y,z+0.66))}) | bevel(all,0.014,segs=1)',P.M("blade",(0.82,0.05,0.07),0.5))
  a=P.Part(); P.arm(a,1,'down',navy,TAN)
  return body,{1:a,-1:b},P.legs_pair((0.62,0.2,0.1),(0.93,0.92,0.88))
for f in [mula,vecio,barista,velista]:
  P.build(D,f.__name__,*f())
# the hat: a brown fedora, brim and band
felt=P.M("felt",(0.45,0.22,0.08),0.85,0,(0.08,0.03,0.0))
L=['smooth(50)',
  f'_tesa = cyl(0.24,0.024, segs=30, at=(0,0,0.03)) | {felt}',
  f'_cupola = loft([{P.oval(0.04,0.15,0.135)}, {P.oval(0.15,0.135,0.12)}, {P.oval(0.2,0.11,0.085)}, {P.oval(0.21,0.05,0.04)}], segs=20) | {felt}',
  f'_nastro = loft([{P.oval(0.043,0.154,0.139)}, {P.oval(0.09,0.147,0.132)}], segs=20) | {P.M("band",(0.85,0.08,0.08),0.6,0,(0.15,0.0,0.0))}',
  f'_piuma = tube([(-0.02,0.14,0.07), (-0.08,0.17,0.2), (-0.15,0.16,0.27)], r=0.022) | {P.M("feather",(0.98,0.98,0.95),0.8,0,(0.1,0.1,0.1))}',
  'body = _tesa | add(_cupola) | add(_nastro) | add(_piuma)']
open(D+'/cappello.sculta','w').write('\n'.join(L)+'\n')
print('ok')
