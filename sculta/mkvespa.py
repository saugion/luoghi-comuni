# Napoli: three on a Vespa, no helmets. The scooter is in vespa_base.txt, the riders are here (heads from personaggi.py).
import os
from personaggi import seated_head, ball_cap, cap_hair, shades, moustache, ball, M, HZ
D=os.path.dirname(os.path.abspath(__file__))
h=open(D+'/human.inc').read()
base=open(D+'/vespa_base.txt').read()
def rgb(t): return tuple(float(x) for x in t.strip('()').split(','))
def rider(name,hx,hz,k,shirt,pants,skin,hair,mood,wear,hands,wave=False):
  f=lambda v:f'{v:.3f}'
  legs=', '.join(f'tube([({f(hx)},{f(s*0.09*k)},{f(hz+0.03)}),({f(hx+0.4*k)},{f(s*0.11*k)},{f(hz+0.05)}),({f(hx+0.45*k)},{f(s*0.13*k)},{f(hz-0.38*k)})], r={f(0.078*k)})' for s in (-1,1))
  shoes=', '.join(f'box({f(0.24*k)},{f(0.1*k)},{f(0.08*k)}) | bevel(all,{f(0.03*k)},segs=2) | move({f(hx+0.5*k)},{f(s*0.13*k)},{f(hz-0.42*k)})' for s in (-1,1))
  o=f'''_{name}_t = loft([ell({f(hz)},{f(0.12*k)},{f(0.17*k)},{f(hx)}), ell({f(hz+0.18*k)},{f(0.14*k)},{f(0.18*k)},{f(hx)}), ell({f(hz+0.36*k)},{f(0.12*k)},{f(0.2*k)},{f(hx)}), ell({f(hz+0.48*k)},{f(0.09*k)},{f(0.16*k)},{f(hx)})], segs=28) | mat("{name}_shirt", color={shirt}, roughness=0.8, metallic=0.0)
_{name}_l = [{legs}] | mat("{name}_pants", color={pants}, roughness=0.85, metallic=0.0)
_{name}_s = [{shoes}] | mat("shoe", color=(0.08,0.06,0.05), roughness=0.35, metallic=0.1)
'''
  arms=[]
  for s,(hxn,hy,hzn) in zip((-1,1),hands):
    if wave and s==-1: continue
    arms.append(f'tube([({f(hx)},{f(s*0.2*k)},{f(hz+0.45*k)}),({f((hx+hxn)/2)},{f(s*0.25*k)},{f((hz+0.45*k+hzn)/2-0.05)}),({f(hxn)},{f(hy)},{f(hzn)})], r={f(0.058*k)}), sphere({f(0.066*k)}, segs=12, at=({f(hxn)},{f(hy)},{f(hzn)}))')
  o+=f'_{name}_a = [{", ".join(arms)}] | mat("{name}_shirt", color={shirt}, roughness=0.8, metallic=0.0)\n'
  o+='\n'.join(seated_head(f'_{name}_h',rgb(skin),rgb(hair),mood,(hx+0.02,0,hz+0.75*k),0.9*k,wear))+'\n'
  o+=f'{name} = _{name}_t | add(_{name}_h) | add(_{name}_l) | add(_{name}_s) | add(_{name}_a)\n'
  if wave:
    sx,sy,sz=hx,-0.2*k,hz+0.45*k
    o+=f'arm_wave = tube([({f(sx)},{f(sy)},{f(sz)}),({f(sx)},{f(sy-0.02)},{f(sz-0.28*k)}),({f(sx+0.02)},{f(sy-0.02)},{f(sz-0.5*k)})], r={f(0.045*k)}) | mat("{name}_shirt", color={shirt}, roughness=0.8, metallic=0.0) | add(sphere({f(0.05*k)}, segs=16, at=({f(sx+0.02)},{f(sy-0.02)},{f(sz-0.53*k)})) | mat("skin", color={skin}, roughness=0.6, metallic=0.0)) | pivot(({f(sx)},{f(sy)},{f(sz)}))\n'
  return o
v=h+base
def driver(p):
  ball_cap(p,(0.95,0.95,0.95)); shades(p); moustache(p,(0.1,0.07,0.05),1.1)
def kid(p):
  cap_hair(p,(0.15,0.1,0.06),0.5,(0.95,1.05,0.78))
def nonna(p):
  cap_hair(p,(0.75,0.75,0.78),0.6,(1,1.08,0.82)); p.add(ball(0.11,(-0.2,0,HZ+0.14),segs=14),M("hair",(0.75,0.75,0.78),0.6))
  for s in (-1,1): p.add(f'torus(0.062,0.01, segs=22, rings=8) | rot(0,90,0) | move(0.228,{s*0.082},{HZ+0.035})',M("frame",(0.1,0.07,0.05),0.3,0.6))
v+=rider('driver',-0.12,0.8,1.0,'(0.15,0.35,0.75)','(0.15,0.15,0.2)','(0.85,0.62,0.48)','(0.1,0.07,0.05)','smug',driver,[(0.58,-0.33,1.03),(0.58,0.33,1.03)])
v+=rider('kid',-0.42,0.82,0.72,'(0.95,0.75,0.1)','(0.2,0.3,0.6)','(0.9,0.68,0.55)','(0.15,0.1,0.06)','happy',kid,[(-0.2,-0.18,1.05),(-0.2,0.18,1.05)])
v+=rider('nonna',-0.7,0.8,0.95,'(0.55,0.15,0.45)','(0.2,0.2,0.22)','(0.85,0.64,0.52)','(0.75,0.75,0.78)','happy',nonna,[(-0.75,-0.3,0.8),(-0.6,0.32,0.82)],wave=True)
open(D+'/vespa.sculta','w').write(v)
