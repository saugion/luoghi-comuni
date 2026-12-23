# Firenze models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# calciante, macellaio, pellettiere, studentessa - enemies; lucchetto - the padlock to detach
import os
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
def arm(n,s,sleeve,skin,extra='',elbow=(0.06,0.3,1.18),hand=(0.24,0.3,1.08),r=0.055):
  e=(elbow[0],s*elbow[1],elbow[2]); h=(hand[0],s*hand[1],hand[2])
  return f'{n} = tube([(0,{s*0.215},1.42),{e},{h}], r={r}) | {sleeve} | add(sphere(0.058, segs=14, at={h}) | {M("skin",skin,0.6)}){extra} | pivot((0,{s*0.215},1.42))'
def calciante():
  skin=(0.78,0.5,0.34);hair=(0.07,0.05,0.04);S=M("skin",skin,0.6);RED=M("red",(0.8,0.06,0.08),0.8);YE=M("yellow",(0.96,0.76,0.1),0.8)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.0,0.94,0.7) | move(-0.02,0,0.2) | {M("hair",hair,0.9)}')
  L.append(f'_beard = sphere(0.085, segs=18) | scale(0.8,1.15,0.75) | move(0.05,0,0.055) | {M("hair",hair,0.95)}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_beard) | scale(1.25,1.25,1.25) | move(0,0,1.45)')
  L.append(f'_chest = loft([ell(0.92,0.13,0.18), ell(1.1,0.15,0.21), ell(1.28,0.18,0.28), ell(1.42,0.13,0.25)], segs=28) | {S}')
  L.append(f'_pec = [sphere(0.085, segs=16) | scale(0.7,1.2,0.75) | move(0.11,s*0.09,1.29) for s in [-1,1]] | {S}')
  L.append(f'_sh = [sphere(0.11, segs=18, at=(0,s*0.26,1.39)) for s in [-1,1]] | {S}')
  # puffed breeches, one half red and one half yellow
  L.append(f'_br_l = sphere(0.17, segs=22) | scale(1.05,0.9,1.0) | move(0,0.1,0.78) | {RED}')
  L.append(f'_br_r = sphere(0.17, segs=22) | scale(1.05,0.9,1.0) | move(0,-0.1,0.78) | {YE}')
  L.append(f'_sash = loft([ell(0.88,0.16,0.22), ell(0.97,0.15,0.21)], segs=28) | {M("sash",(0.95,0.94,0.9),0.7)}')
  L.append('body = _chest | add(_pec) | add(_sh) | add(_br_l) | add(_br_r) | add(_sash) | add(_head)')
  L.append(arm('arm_l',1,S,skin,elbow=(0.02,0.42,1.18),hand=(0.24,0.36,1.05),r=0.075))
  L.append(arm('arm_r',-1,S,skin,elbow=(0.02,0.42,1.18),hand=(0.24,0.36,1.05),r=0.075))
  for n,s,c in [('leg_l',1,RED),('leg_r',-1,YE)]:
    L.append(f'{n} = cone(0.058,0.085,0.62, z0=0.12) | move(0,{s*0.1},0) | {c} | add(box(0.27,0.12,0.11) | bevel(all,0.04,segs=2) | move(0.05,{s*0.1},0.055) | {M("shoe",(0.12,0.08,0.05),0.6)}) | pivot((0,{s*0.1},0.75))')
  return '\n'.join(L)+'\n'
def macellaio():
  skin=(0.93,0.6,0.46);hair=(0.25,0.14,0.08);WH=M("white",(0.96,0.95,0.92),0.75);RED=M("red",(0.75,0.07,0.08),0.7);ST=M("steel",(0.8,0.84,0.9),0.18,1.0)
  L=[COMMON]+face(skin)
  L.append(f'_tache = loft([ell(0.0,0.02,0.075), ell(0.028,0.024,0.08)], segs=20) | rot(0,90,0) | move(0.095,0,0.11) | {M("hair",hair,0.9)}')
  L.append(f'_brows = [box(0.02,0.055,0.014) | rot(s*-20,0,0) | move(0.103,s*0.038,0.19) for s in [-1,1]] | {M("hair",hair,0.9)}')
  L.append(f'_hat = cyl(0.11,0.1, segs=28, at=(0,0,0.29)) | {WH} | add(sphere(0.13, segs=22) | scale(1,1,0.6) | move(0,0,0.36) | {WH})')
  L.append(f'_head = {FACEE} | add(_tache) | add(_brows) | add(_hat) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_shirt',(0.94,0.93,0.9),stripes=(0.7,0.08,0.1),belly=1.5)
  L.append(f'_apron = box(0.035,0.32,0.66) | bevel(all,0.012,segs=1) | move(0.228,0,0.92) | {WH}')
  L.append(f'_bib = box(0.035,0.2,0.2) | bevel(all,0.012,segs=1) | move(0.19,0,1.31) | {WH}')
  L.append(f'_stain = [sphere(r, segs=10) | scale(0.25,1,0.8) | move(0.247,y,z) for y,z,r in [(0.05,1.05,0.045),(-0.08,0.92,0.03),(0.09,0.78,0.022)]] | {M("stain",(0.45,0.02,0.02),0.6)}')
  L.append(f'_sh = [sphere(0.085, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {WH}')
  L.append('body = _shirt | add(_shirts) | add(_apron) | add(_bib) | add(_stain) | add(_sh) | add(_head)')
  L.append(arm('arm_l',1,WH,skin))
  cleaver=f' | add(cyl(0.024,0.13, segs=10, at=(0.24,-0.33,1.66)) | {M("wood",(0.4,0.22,0.08),0.7)}) | add(box(0.2,0.022,0.17) | bevel(all,0.006,segs=1) | move(0.3,-0.33,1.8) | {ST})'
  L.append(arm('arm_r',-1,WH,skin,extra=cleaver,elbow=(0.04,0.38,1.33),hand=(0.23,0.33,1.6)))
  L+=legs((0.16,0.16,0.2),(0.05,0.035,0.025))
  return '\n'.join(L)+'\n'
def pellettiere():
  skin=(0.8,0.55,0.38);hair=(0.05,0.04,0.04);LE=M("leather",(0.34,0.16,0.06),0.42)
  COL=[(0.7,0.07,0.09),(0.82,0.58,0.2),(0.07,0.06,0.06),(0.5,0.26,0.1)]
  def bag(x,y,z,i):
    c=M(f"bag{i}",COL[i%4],0.4)
    return f'add(box(0.11,0.17,0.13) | bevel(all,0.03,segs=2) | move({x},{y},{z}) | {c}) | add(torus(0.05,0.009, segs=20) | rot(0,90,0) | move({x},{y},{z+0.085}) | {M("strap",(0.15,0.08,0.03),0.6)})'
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.114, segs=24) | scale(1.02,0.95,0.82) | move(-0.018,0,0.19) | {M("hair",hair,0.5)}')
  L.append(f'_sg = box(0.025,0.17,0.03) | bevel(all,0.01,segs=1) | move(0.1,0,0.163) | {SHADES}')
  L.append(f'_head = {FACE} | add(_hair) | add(_sg) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_jacket',(0.34,0.16,0.06),belly=1.05)
  L.append(f'_zip = box(0.02,0.022,0.5, at=(0.148,0,1.14)) | {GOLD}')
  L.append(f'_sh = [sphere(0.078, segs=18, at=(0,s*0.2,1.4)) for s in [-1,1]] | {LE}')
  L.append('body = _jacket | add(_zip) | add(_sh) | add(_head)')
  L.append(arm('arm_l',1,LE,skin,extra=' | '+bag(0.18,0.33,0.98,0)+' | '+bag(0.06,0.37,1.11,1),elbow=(0.02,0.34,1.2),hand=(0.24,0.34,1.1)))
  L.append(arm('arm_r',-1,LE,skin,extra=' | '+bag(0.24,-0.34,0.98,2)+' | '+bag(0.06,-0.37,1.11,3),elbow=(0.02,0.34,1.2),hand=(0.26,0.34,1.1)))
  L+=legs((0.1,0.14,0.3),(0.2,0.09,0.03))
  return '\n'.join(L)+'\n'
def studentessa():
  skin=(0.96,0.68,0.55);BL=M("blonde",(0.98,0.8,0.32),0.55);WH=M("white",(0.97,0.97,0.97),0.7);S=M("skin",skin,0.6);JE=M("denim",(0.16,0.36,0.68),0.85)
  L=[COMMON]+face(skin,grin=True)
  L.append(f'_hair = sphere(0.122, segs=26) | scale(0.95,1.05,1.0) | move(-0.032,0,0.175) | {BL}')
  L.append(f'_pony = tube([(-0.11,0,0.23),(-0.2,0,0.17),(-0.21,0,0.0),(-0.17,0,-0.1)], r=0.04) | {BL}')
  L.append(f'_sg = [torus(0.027,0.007, segs=18) | rot(0,90,0) | move(0.112,s*0.038,0.162) for s in [-1,1]] | {M("frame",(0.9,0.15,0.4),0.3)}')
  L.append(f'_head = {FACEE} | add(_hair) | add(_pony) | add(_sg) | scale(1.3,1.3,1.3) | move(0,0,1.45)')
  L+=torso('_tee',(0.97,0.97,0.97),belly=0.85)
  L.append(f'_txt = text3d("ITALY", height=0.075, depth=0.008) | rot(90,0,90) | move(0.14,0,1.24) | {M("ink",(0.8,0.05,0.1),0.5)}')
  L.append(f'_skirt = cone(0.2,0.14,0.22, segs=26, z0=0.76) | {JE}')
  L.append(f'_pack = box(0.17,0.3,0.34, at=(-0.23,0,1.18)) | bevel(all,0.07,segs=2) | {M("pack",(0.5,0.1,0.55),0.7)}')
  L.append(f'_sh = [sphere(0.065, segs=18, at=(0,s*0.19,1.4)) for s in [-1,1]] | {WH}')
  L.append('body = _tee | add(_txt) | add(_skirt) | add(_pack) | add(_sh) | add(_head)')
  L.append(arm('arm_l',1,S,skin,r=0.04))
  glass=f' | add(cyl(0.062,0.11, segs=18, at=(0.27,-0.28,1.5)) | {M("spritz",(1.0,0.38,0.04),0.15,0,(0.5,0.12,0.0))}) | add(cyl(0.008,0.09, segs=8, at=(0.27,-0.28,1.4)) | {M("glass",(0.85,0.94,0.98),0.05,0.3)}) | add(cyl(0.008,0.1, segs=8, at=(0.29,-0.26,1.6)) | {M("straw",(0.05,0.05,0.05),0.5)})'
  L.append(arm('arm_r',-1,S,skin,extra=glass,elbow=(0.08,0.33,1.24),hand=(0.26,0.28,1.42),r=0.04))
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'{n} = cone(0.038,0.072,0.76, z0=0.14) | move(0,{s*0.085},0) | {S} | add(box(0.2,0.09,0.035) | bevel(all,0.012,segs=1) | move(0.06,{s*0.085},0.13) | {M("heel",(0.85,0.1,0.35),0.35)}) | add(cyl(0.018,0.13, segs=8, at=(-0.02,{s*0.085},0.065)) | {M("heel",(0.85,0.1,0.35),0.35)}) | add(box(0.09,0.08,0.09) | move(0.12,{s*0.085},0.07) | rot(0,0,0) | {M("heel",(0.85,0.1,0.35),0.35)}) | pivot((0,{s*0.085},0.9))')
  return '\n'.join(L)+'\n'
def lucchetto():
  G=M("brass",(0.98,0.75,0.2),0.25,1.0,(0.22,0.14,0.0))
  L=['smooth(45)',
     f'_case = box(0.13,0.34,0.27) | bevel(all,0.045,segs=2) | move(0,0,0.16) | {G}',
     f'_sh = tube([(0,0.1,0.28),(0,0.1,0.4),(0,0.06,0.47),(0,0,0.49),(0,-0.06,0.47),(0,-0.1,0.4),(0,-0.1,0.28)], r=0.03) | {M("steel",(0.82,0.86,0.92),0.18,1.0)}',
     f'_heart = [sphere(0.05, segs=16, at=(0.068,s*0.035,0.19)) for s in [-1,1]] | scale(1,1,1) | {M("heart",(0.9,0.05,0.15),0.35,0,(0.3,0.0,0.02))}',
     f'_tip = cone(0.0,0.066,0.09, segs=16, z0=0.09) | move(0.068,0,0) | {M("heart",(0.9,0.05,0.15),0.35,0,(0.3,0.0,0.02))}',
     'body = _case | add(_sh) | add(_heart) | add(_tip)']
  return '\n'.join(L)+'\n'
for n,f in [('calciante',calciante),('macellaio',macellaio),('pellettiere',pellettiere),('studentessa',studentessa),('lucchetto',lucchetto)]:
  open(f'{D}/{n}.sculta','w').write(f())
print('ok')
