# Roma characters (Sculta): centurione (pest at the Colosseo), cinghiale (charging boar)
import os,sys,math
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
from personaggi import M as body_M, V, ball, pipe, oval, Part, HZ, head, arm, moustache, shades, build
def M(n,c,r=0.7,m=0.0): return f'mat("{n}", color=({c[0]},{c[1]},{c[2]}), roughness={r}, metallic={m})'
COMMON='''def ell(z, a, b, dx=0) = (z, [(a*cos(2*pi*i/28)+dx, b*sin(2*pi*i/28)) for i in range(28)])
smooth(45)
'''
# ---------------- centurione: plumed helmet, shades, lorica over a red tunic, cape, sandals, a POS terminal for the 10-euro photo
def centurione():
  M=body_M
  skin=(0.86,0.6,0.43); hair=(0.05,0.035,0.025); red=(0.7,0.02,0.025)
  STEEL=M("helm",(0.74,0.75,0.8),0.28,0.9); BRZ=M("bronze",(0.85,0.6,0.22),0.3,0.9); LEA=M("leather",(0.3,0.14,0.05),0.6); R=M("tunic",red,0.8)
  body=Part()
  body.add(f'loft([{oval(0.58,0.19,0.235)}, {oval(0.82,0.15,0.19)}], segs=20)',R)
  rows=[oval(0.8,0.165,0.2),oval(0.93,0.19,0.21),oval(1.07,0.175,0.215),oval(1.18,0.14,0.23),oval(1.25,0.09,0.16)]
  body.add(f'loft([{", ".join(rows)}], segs=20)',STEEL)
  for z,a,b in ((0.87,0.185,0.212),(0.99,0.19,0.22),(1.11,0.163,0.23)): body.add(f'loft([{oval(z,a,b)}, {oval(z+0.028,a-0.006,b)}], segs=20)',BRZ)
  body.add(f'loft([{oval(0.79,0.175,0.21)}, {oval(0.84,0.18,0.212)}], segs=20)',LEA)
  for y in (-0.12,-0.06,0,0.06,0.12):
    body.add(f'box(0.022,0.045,0.19, at=(0.19,{y},0.7))',LEA); body.add(ball(0.018,(0.205,y,0.62),segs=8),BRZ)
  for s in (-1,1): body.add(ball(0.11,(0,s*0.215,1.19),(1,1,0.72),14),BRZ)
  body.add(f'loft([(0.42,[(-0.27,-0.25),(-0.23,0),(-0.27,0.25),(-0.3,0.25),(-0.26,0),(-0.3,-0.25)]), (0.9,[(-0.23,-0.25),(-0.21,0),(-0.23,0.25),(-0.26,0.25),(-0.24,0),(-0.26,-0.25)]), (1.23,[(-0.11,-0.22),(-0.13,0),(-0.11,0.22),(-0.14,0.22),(-0.16,0),(-0.14,-0.22)])], segs=6)',M("cape",red,0.85))
  head(body,skin,hair,'smug'); shades(body)
  body.add(ball(0.11,(0.075,0,HZ-0.14),(1.0,1.2,0.65),14),M("stubble",(0.3,0.22,0.16),1.0))
  body.add(pipe([(0.19,-0.07,HZ-0.125),(0.208,0.0,HZ-0.135),(0.19,0.075,HZ-0.105)],0.017),M("mouth",(0.3,0.05,0.05),0.6))
  body.add(f'sphere(0.24, segs=24, rings=14) | scale(1,1,1.02) | move(-0.015,0,{HZ+0.05}) | cut(box(0.6,0.6,0.3, at=(0,0,{HZ-0.015})))',STEEL)
  body.add(f'torus(0.222,0.022, segs=32, rings=8) | move(-0.015,0,{HZ+0.14})',BRZ)
  body.add(f'box(0.09,0.42,0.14, at=(-0.17,0,{HZ+0.06})) | bevel(all,0.03,segs=1)',STEEL)
  for s in (-1,1): body.add(f'box(0.11,0.024,0.21, at=(0.07,{s*0.212},{HZ-0.02})) | bevel(all,0.01,segs=1)',BRZ)
  body.add(f'box(0.3,0.04,0.06, at=(-0.02,0,{HZ+0.3}))',BRZ)
  crest=[(-0.24+0.48*i/10,0.13*math.sin(math.pi*i/10)+0.01) for i in range(11)]+[(0.24,-0.02),(-0.24,-0.02)]
  body.add(f'extrude2d([{", ".join(V(q) for q in crest)}], -0.035, 0.035) | rot(90,0,0) | move(-0.02,0,{HZ+0.34})',M("plume",(0.85,0.02,0.02),0.95))
  arms={}
  for s in (1,-1):
    a=arms[s]=Part(); hand=arm(a,s,'down' if s==1 else 'low',skin,skin,cuff=False); x,y,z=hand
    if s==1:                                                                            # the card reader
      a.add(f'box(0.13,0.1,0.2, at={V((x+0.09,y,z+0.01))}) | bevel(all,0.025,segs=2)',M("pos",(0.05,0.05,0.07),0.4))
      a.add(f'box(0.012,0.07,0.07, at={V((x+0.158,y,z+0.05))})',M("posscr",(0.2,0.85,0.45),0.2,0.0,(0.08,0.5,0.22)))
      a.add(f'cyl(0.07,0.11, segs=14, at={V((0.02,s*0.295,0.86))})',LEA)
    else:                                                                               # a plastic gladius
      a.add(f'box(0.07,0.02,0.4, at={V((x,y,z+0.27))}) | bevel(all,0.008,segs=1)',M("blade",(0.88,0.88,0.93),0.2,0.95))
      a.add(f'box(0.06,0.17,0.035, at={V((x,y,z+0.07))})',BRZ); a.add(ball(0.035,(x,y,z-0.09),segs=10),BRZ)
  legs={}
  for s in (1,-1):
    l=legs[s]=Part()
    l.add(pipe([(0,s*0.095,0.74),(0.025,s*0.108,0.43),(0,s*0.115,0.13)],0.072),M("skin",skin,0.62))
    for z in (0.18,0.27,0.36): l.add(f'torus(0.076,0.012, segs=16, rings=8) | move(0.008,{s*0.113},{z})',LEA)
    l.add(f'box(0.3,0.15,0.04, at=(0.065,{s*0.118},0.02)) | bevel(vertical,0.06,segs=3)',LEA)
    l.add(ball(0.075,(0.08,s*0.118,0.06),(1.4,0.9,0.6),12),M("skin",skin,0.62))
    l.add(pipe([(0.11,s*0.05,0.06),(0.13,s*0.118,0.11),(0.11,s*0.185,0.06)],0.014),LEA)
  return body,arms,legs

# ---------------- cinghiale: bristly boar that charges out of the bins. Faces +x.
def cinghiale():
  F=M('fur',(0.34,0.27,0.2),0.95); DK=M('furdk',(0.12,0.09,0.07),0.95); SN=M('snout',(0.62,0.42,0.38),0.6); TU=M('tusk',(0.96,0.93,0.84),0.35)
  P=[COMMON]
  P.append(f'_torso = loft([ell(-0.42,0.12,0.13), ell(-0.34,0.2,0.2), ell(-0.1,0.24,0.25), ell(0.15,0.25,0.28), ell(0.32,0.2,0.24), ell(0.42,0.12,0.15)], segs=28) | rot(0,90,0) | move(0,0,0.5) | {F}')
  P.append(f'_mane = [cone(0.035,0.0,0.12, segs=8) | rot(0,-25+i*3,0) | move(-0.3+i*0.05,0,0.73+0.06*sin(pi*i/13)) for i in range(14)] | {DK}')
  P.append(f'_head = loft([ell(0.0,0.15,0.17), ell(0.12,0.12,0.13), ell(0.24,0.07,0.09), ell(0.3,0.055,0.065)], segs=24) | rot(0,105,0) | move(0.4,0,0.53) | {F}')
  P.append(f'_disc = cyl(0.062,0.03, axis=x, segs=24, at=(0.69,0,0.452)) | {SN}')
  P.append(f'_nost = [cyl(0.012,0.01, axis=x, segs=10, at=(0.705,s*0.022,0.455)) for s in [-1,1]] | {M("nostril",(0.15,0.05,0.05),0.6)}')
  P.append(f'_tusks = [tube([(0.6,s*0.055,0.43),(0.66,s*0.085,0.46),(0.67,s*0.08,0.53)], r=0.013) for s in [-1,1]] | {TU}')
  P.append(f'_eyes = [sphere(0.022, segs=12, at=(0.52,s*0.085,0.6)) for s in [-1,1]] | {M("eye",(1,0.15,0.05),0.2)}')
  P.append(f'_brows = [box(0.05,0.05,0.015) | rot(s*25,0,0) | move(0.53,s*0.085,0.635) for s in [-1,1]] | {DK}')
  P.append(f'_ears = [cone(0.05,0.0,0.12, segs=8) | rot(s*-30,-30,0) | move(0.42,s*0.11,0.7) for s in [-1,1]] | {DK}')
  P.append(f'_belly = sphere(0.2, segs=24) | scale(1.6,1.0,0.6) | move(0,0,0.36) | {M("belly",(0.5,0.42,0.34),0.95)}')
  P.append('body = _torso | add(_belly) | add(_mane) | add(_head) | add(_disc) | add(_nost) | add(_tusks) | add(_eyes) | add(_brows) | add(_ears)')
  P.append(f'tail = tube([(-0.42,0,0.55),(-0.5,0,0.5),(-0.52,0,0.4)], r=0.015) | {DK} | add(sphere(0.03, segs=10, at=(-0.52,0,0.38)) | {DK}) | pivot((-0.42,0,0.55))')
  for n,x,s in [('leg_fl',0.25,1),('leg_fr',0.25,-1),('leg_bl',-0.25,1),('leg_br',-0.25,-1)]:
    P.append(f'''{n} = cone(0.04,0.075,0.36, z0=0.05) | move({x},{s}*0.13,0) | {F} | add(cone(0.045,0.04,0.07) | move({x+0.01},{s}*0.13,0) | {M("hoof",(0.06,0.05,0.05),0.4)}) | pivot(({x},{s}*0.13,0.42))''')
  return '\n'.join(P)+'\n'
build(D,'centurione',*centurione())
open(f'{D}/cinghiale.sculta','w').write(cinghiale())
