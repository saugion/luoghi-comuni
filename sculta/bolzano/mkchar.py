# Bolzano models for Luoghi Comuni (Sculta). Units: metres, x forward, y left, z up (feet at z=0).
# tirolese - in lederhosen and feathered hat; dirndl - the lady with the braids; contadino - blue apron and apples
# sciatore - crouched on his skis; tubista - the tuba of the village band; speck - a whole piece on its board
import os,math,random
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/../venezia/mkchar.py').read()
exec(src[src.index('def M('):src.index('# ---------------- the Murano vendor')])
SKIN=(0.9,0.6,0.46)
def testa(extra, z=1.45, grin=False, k=1.3):
  L=face(SKIN,grin=grin)
  L+=extra
  nomi=' | '.join(f'add({l.split(" =")[0]})' for l in extra)
  L.append(f'_head = {FACEE} | {nomi} | scale({k},{k},{k}) | move(0,0,{z})')
  return L
def cappello(col,z=0.25):
  HAT=M("hat",col,0.85); BAND=M("band",(0.72,0.08,0.06),0.7); PIUMA=M("feather",(0.95,0.95,0.9),0.8)
  return [f'_hat = cyl(0.16,0.016, segs=32, at=(-0.01,0,{z})) | {HAT} | add(cone(0.108,0.066,0.12, z0={z}) | {HAT}) | add(cyl(0.104,0.028, segs=28, at=(0,0,{z+0.028})) | {BAND})',
          f'_piuma = tube([(-0.02,0.09,{z+0.04}),(-0.07,0.13,{z+0.16}),(-0.15,0.14,{z+0.22})], r=0.018) | {PIUMA}']
def braccia(manica,mano_l='',mano_r='',l=None,r=None,z=1.4):
  S=M('skin',SKIN,0.55)
  l=l or [(0,0.23,z),(0.05,0.34,z-0.27),(0.2,0.29,z-0.42)]
  r=r or [(0,-0.23,z),(0.05,-0.34,z-0.27),(0.2,-0.29,z-0.42)]
  return [f'arm_l = tube({l}, r=0.055) | {manica} | add(sphere(0.055, segs=12, at={l[-1]}) | {S}){mano_l} | pivot((0,0.23,{z}))',
          f'arm_r = tube({r}, r=0.055) | {manica} | add(sphere(0.055, segs=12, at={r[-1]}) | {S}){mano_r} | pivot((0,-0.23,{z}))']
def lederhosen(nome='_shirt'):
  LEDER=M("leder",(0.36,0.2,0.09),0.8); VERDE=M("strap",(0.12,0.42,0.18),0.7); W=(0.96,0.94,0.9)
  L=torso(nome,W,belly=1.18)
  L.append(f'_pant = loft([ell(0.78,0.15,0.2), ell(0.92,0.172,0.215), ell(1.02,0.176,0.2)], segs=28) | {LEDER}')
  L.append(f'_bret = [box(0.02,0.045,0.44, at=(0.158,s*0.085,1.22)) for s in [-1,1]] | {VERDE} | add(box(0.022,0.21,0.075, at=(0.168,0,1.19)) | {VERDE}) | add(sphere(0.022, segs=10, at=(0.182,0,1.19)) | {M("edelweiss",(0.95,0.95,0.92),0.6)})')
  L.append(f'_sh = [sphere(0.08, segs=16, at=(0,s*0.205,1.39)) for s in [-1,1]] | {M("shirt",W,0.75)}')
  return L
def gambe_corte(calze):
  S=M('skin',SKIN,0.6); LEDER=M("leder",(0.36,0.2,0.09),0.8); C=M("sock",calze,0.9); SH=M("shoe",(0.14,0.08,0.05),0.5)
  return [f'{n} = cone(0.075,0.09,0.26, z0=0.66) | move(0,{s}*0.095,0) | {LEDER} | add(cone(0.05,0.062,0.24, z0=0.44) | move(0.008,{s}*0.095,0) | {S}) | add(cone(0.052,0.058,0.38, z0=0.08) | move(0.01,{s}*0.095,0) | {C}) | add(box(0.29,0.12,0.1) | bevel(all,0.04,segs=2) | move(0.06,{s}*0.095,0.05) | {SH}) | pivot((0,{s}*0.095,0.92))'
          for n,s in [('leg_l',1),('leg_r',-1)]]
def tirolese():
  HAIR=M("hair",(0.55,0.3,0.08),0.95); WOOD=M("wood",(0.6,0.38,0.16),0.6); BIRRA=M("beer",(0.95,0.66,0.08),0.25); SCHIUMA=M("foam",(0.98,0.96,0.9),0.8)
  extra=cappello((0.13,0.3,0.16))+[f'_baffi = [tube([(0.11,0,0.11),(0.108,s*0.05,0.095),(0.09,s*0.085,0.13)], r=0.017) for s in [-1,1]] | {HAIR}']
  L=[COMMON]+testa(extra)+lederhosen()
  L.append('body = _shirt | add(_pant) | add(_bret) | add(_sh) | add(_head)')
  boccale=f' | add(cyl(0.062,0.15, segs=20, at=(0.24,0.29,1.03)) | {BIRRA}) | add(sphere(0.064, segs=16) | scale(1,1,0.6) | move(0.24,0.29,1.12) | {SCHIUMA}) | add(torus(0.045,0.012, segs=16) | rot(90,0,0) | move(0.24,0.355,1.03) | {BIRRA})'
  L+=braccia(M("shirt",(0.96,0.94,0.9),0.75),mano_l=boccale)
  L+=gambe_corte((0.88,0.85,0.76))
  return '\n'.join(L)+'\n'
def dirndl():
  S=M('skin',SKIN,0.55); GONNA=M("dress",(0.66,0.06,0.1),0.8); CORPO=M("bodice",(0.1,0.28,0.16),0.75); GREMB=M("apron",(0.35,0.55,0.85),0.85)
  W=M("blouse",(0.97,0.96,0.93),0.8); HAIR=M("hair",(0.93,0.7,0.22),0.85); ORO=M("gold",(1,0.8,0.3),0.25,1.0); MATT=M("wood",(0.78,0.55,0.26),0.6)
  extra=[f'_hair = sphere(0.122, segs=28) | scale(1.0,1.03,0.92) | move(-0.03,0,0.2) | {HAIR}',
         f'_trecce = [sphere(0.04, segs=12, at=(-0.02+0.012*(i//2),(i%2*2-1)*(0.105+0.004*(i//2)),0.15-0.045*(i//2))) for i in range(10)] | {HAIR}',
         f'_fiocchi = [sphere(0.026, segs=8, at=(0.045,s*0.125,-0.075)) for s in [-1,1]] | {GONNA}']
  L=[COMMON]+testa(extra,z=1.33,grin=True,k=1.34)
  L.append(f'_gonna = loft([ell(0.42,0.27,0.34), ell(0.7,0.22,0.28), ell(0.98,0.14,0.17)], segs=28) | {GONNA}')
  L.append(f'_grem = loft([ell(0.46,0.275,0.22,0.014), ell(0.7,0.226,0.18,0.014), ell(0.97,0.148,0.12,0.014)], segs=28) | cut(box(0.6,0.8,1.0, at=(-0.27,0,0.72))) | {GREMB}')
  L.append(f'_busto = loft([ell(0.96,0.14,0.17), ell(1.1,0.15,0.19), ell(1.2,0.158,0.21)], segs=28) | {CORPO}')
  L.append(f'_blusa = loft([ell(1.19,0.158,0.212), ell(1.29,0.14,0.22), ell(1.34,0.09,0.17)], segs=28) | {W} | add([sphere(0.075, segs=16, at=(0,s*0.21,1.27)) for s in [-1,1]] | {W})')
  L.append(f'_lacci = [sphere(0.014, segs=8, at=(0.16,0,1.02+0.05*i)) for i in range(4)] | {ORO}')
  L.append('body = _gonna | add(_grem) | add(_busto) | add(_blusa) | add(_lacci) | add(_head)')
  mattarello=f' | add(tube([(0.22,-0.31,0.92),(0.42,-0.33,1.28)], r=0.032) | {MATT})'
  L+=braccia(S,mano_r=mattarello,z=1.28)
  L+=legs((0.9,0.88,0.82),(0.12,0.06,0.04),sock=(0.97,0.96,0.93))
  return '\n'.join(L)+'\n'
def contadino():
  SH=(0.72,0.16,0.12); GREMB=M("apron",(0.08,0.18,0.5),0.85); PAGLIA=STRAW; MELA=M("apple",(0.8,0.06,0.05),0.3); FOGLIA=M("leaf",(0.2,0.5,0.12),0.8)
  CESTA=M("basket",(0.55,0.34,0.14),0.85); BARBA=M("hair",(0.45,0.4,0.36),0.95)
  extra=[f'_hat = cyl(0.19,0.012, segs=36, at=(0,0,0.245)) | {PAGLIA} | add(sphere(0.108, segs=24) | scale(1,1,0.7) | move(0,0,0.25) | {PAGLIA})',
         f'_beard = sphere(0.095, segs=18) | scale(0.9,1.15,0.85) | move(0.035,0,0.05) | {BARBA}']
  L=[COMMON]+testa(extra)+torso('_shirt',SH,stripes=(0.95,0.9,0.85),belly=1.15)
  L.append(f'_grem = loft([ell(0.5,0.17,0.17,0.02), ell(0.9,0.19,0.18,0.012), ell(1.2,0.17,0.13,0.012)], segs=28) | cut(box(0.6,0.7,1.0, at=(-0.27,0,0.85))) | {GREMB}')
  L.append(f'_sh = [sphere(0.078, segs=16, at=(0,s*0.205,1.39)) for s in [-1,1]] | {M("shirt",SH,0.75)}')
  L.append('body = _shirt | add(_shirts) | add(_grem) | add(_sh) | add(_head)')
  cesta=f' | add(loft([ell(0.9,0.1,0.13), ell(1.02,0.14,0.18)], segs=24) | move(0.3,0.24,0) | {CESTA}) | add([sphere(0.05, segs=12, at=(0.3+0.07*cos(i*2.4),0.24+0.09*sin(i*2.4),1.045)) for i in range(7)] | {MELA})'
  mela=f' | add(sphere(0.07, segs=16, at=(0.24,-0.34,1.66)) | {MELA}) | add(box(0.04,0.012,0.03, at=(0.25,-0.33,1.74)) | {FOGLIA})'
  man=M("shirt",SH,0.75)
  L+=braccia(man,mano_l=cesta,mano_r=mela,r=[(0,-0.23,1.4),(0.02,-0.38,1.36),(0.22,-0.34,1.6)])
  L+=legs((0.16,0.14,0.12),(0.14,0.09,0.05))
  return '\n'.join(L)+'\n'
def sciatore():
  TUTA=(0.95,0.36,0.05); T=M("suit",TUTA,0.55); BLU=M("pants",(0.06,0.12,0.4),0.6); SCI=M("ski",(0.82,0.05,0.1),0.3,0.3); CASCO=M("helmet",(0.95,0.95,0.97),0.25)
  LENTE=M("lens",(0.1,0.7,0.85),0.08,0.8); NERO=M("boot",(0.08,0.08,0.1),0.5); ASTA=M("pole",(0.75,0.77,0.8),0.3,0.9)
  extra=[f'_casco = sphere(0.135, segs=28) | scale(1.05,1.02,0.9) | move(-0.012,0,0.215) | {CASCO}',
         f'_masch = box(0.04,0.19,0.062, at=(0.106,0,0.172)) | bevel(all,0.018,segs=2) | {LENTE}']
  L=[COMMON]+testa(extra,z=1.2,grin=True)
  L.append(f'_busto = loft([ell(0.66,0.14,0.18,-0.04), ell(0.92,0.17,0.21,0.02), ell(1.1,0.16,0.235,0.05), ell(1.2,0.1,0.18,0.05)], segs=28) | {T}')
  L.append(f'_sh = [sphere(0.085, segs=16, at=(0.04,s*0.21,1.13)) for s in [-1,1]] | {T}')
  L.append('body = _busto | add(_sh) | add(_head)')
  def asta(s): return f' | add(tube([(0.3,{s}*0.31,0.92),(-0.55,{s}*0.36,0.62)], r=0.012) | {ASTA})'
  L+=braccia(T,mano_l=asta(1),mano_r=asta(-1),z=1.15,l=[(0.03,0.23,1.14),(0.1,0.34,0.92),(0.3,0.31,0.92)],r=[(0.03,-0.23,1.14),(0.1,-0.34,0.92),(0.3,-0.31,0.92)])
  for n,s in [('leg_l',1),('leg_r',-1)]:
    L.append(f'{n} = tube([(-0.04,{s}*0.1,0.7),(0.17,{s}*0.12,0.46),(0.0,{s}*0.12,0.19)], r=0.082) | {BLU} | add(box(0.24,0.12,0.16, at=(0.02,{s}*0.12,0.12)) | bevel(all,0.04,segs=2) | {NERO}) | add(box(1.35,0.085,0.028, at=(0.1,{s}*0.12,0.03)) | {SCI}) | add(tube([(0.76,{s}*0.12,0.035),(0.9,{s}*0.12,0.12)], r=0.03) | {SCI}) | pivot((0,{s}*0.1,0.7))')
  return '\n'.join(L)+'\n'
def tubista():
  OTTONE=M("brass",(0.96,0.74,0.24),0.22,1.0); HAIR=M("hair",(0.3,0.16,0.06),0.95); W=M("shirt",(0.96,0.94,0.9),0.75); ROSSO=M("vest",(0.66,0.07,0.08),0.7)
  extra=cappello((0.1,0.1,0.11))+[f'_baffi = [tube([(0.11,0,0.11),(0.108,s*0.05,0.095),(0.09,s*0.085,0.13)], r=0.019) for s in [-1,1]] | {HAIR}']
  L=[COMMON]+testa(extra)+lederhosen()
  L.append(f'_gilet = loft([ell(1.02,0.178,0.212), ell(1.2,0.18,0.215), ell(1.34,0.155,0.232)], segs=28) | cut(box(0.3,0.12,0.6, at=(0.26,0,1.2))) | {ROSSO}')
  L.append(f'_tuba = torus(0.2,0.05, segs=32) | rot(0,90,0) | move(0.27,0.1,1.06) | {OTTONE} | add(tube([(0.27,0.28,1.1),(0.2,0.32,1.45),(0.12,0.31,1.7)], r=0.055) | {OTTONE}) | add(cone(0.07,0.22,0.22, z0=1.68) | move(0.11,0.31,0) | {OTTONE}) | add(tube([(0.28,-0.06,1.18),(0.2,0.0,1.38),(0.15,0,1.52)], r=0.022) | {OTTONE})')
  L.append('body = _shirt | add(_pant) | add(_bret) | add(_gilet) | add(_sh) | add(_tuba) | add(_head)')
  L+=braccia(W,l=[(0,0.23,1.4),(0.1,0.36,1.15),(0.3,0.26,1.08)],r=[(0,-0.23,1.4),(0.12,-0.3,1.12),(0.34,-0.08,1.1)])
  L+=gambe_corte((0.12,0.42,0.18))
  return '\n'.join(L)+'\n'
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
for f in (tirolese,dirndl,contadino,sciatore,tubista,speck):
  open(f'{D}/{f.__name__}.sculta','w').write(f())
print('ok')
