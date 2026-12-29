# Napoli's fans of the scudetto challenge, on the shared caricature body (../personaggi.py).
# tifoso - striped shirt, scarf held up with both hands; tifosa - ponytail, waving the flag of number 10
import os,sys
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D+'/..')
import personaggi as P

SKIN=(0.9,0.57,0.42)
AZZURRO=(0.02,0.36,0.82); BIANCO=(0.95,0.95,0.93)

def scarf(body,left,right):
  """Stretched above the head from one hand to the other, in blue and white blocks."""
  n=8
  for i in range(n):
    a,b=i/n,(i+1)/n
    at=lambda t:tuple(l+(r-l)*t for l,r in zip(left,right))
    y0,y1=at(a)[1],at(b)[1]
    x,_,z=at((a+b)/2)
    body.add(f'box(0.035,{abs(y1-y0):.3f},0.13, at=({x:.3f},{(y0+y1)/2:.3f},{z:.3f}))',P.M("scarf",AZZURRO if i%2==0 else BIANCO,0.9))

def number(body,col):
  """A big 10 on the chest."""
  M=P.M("ten",col,0.6)
  body.add('box(0.02,0.026,0.13, at=(0.168,-0.06,1.03))',M)
  for y in (0.005,0.075): body.add(f'box(0.02,0.022,0.13, at=(0.168,{y},1.03))',M)
  for z in (1.085,0.975): body.add(f'box(0.02,0.07,0.022, at=(0.168,0.04,{z}))',M)

def legs(pants,shoe):
  return P.legs_pair(pants,shoe)

def tifoso():
  hair=(0.05,0.025,0.01)
  body=P.Part(); P.torso(body,AZZURRO,(0.05,0.1,0.25),1.05); number(body,BIANCO)
  P.head(body,SKIN,hair,'happy'); P.cap_hair(body,hair,0.6); P.quiff(body,hair,0.6)
  # both arms up, a little wider than the shared pose, so that the head stays clear
  hands=[]
  for s in (1,-1):
    sl=P.M("sleeve",AZZURRO,0.85); hand=(0.09,s*0.4,1.76)
    body.add(P.pipe([(0,s*0.2,1.17),(0.03,s*0.4,1.38),hand],0.064),sl)
    body.add(P.ball(0.066,(0.03,s*0.4,1.38),segs=12),sl)
    body.add(P.ball(0.072,hand,segs=12),P.M("skin",SKIN,0.62))
    hands.append(hand)
  scarf(body,(0.1,0.4,1.79),(0.1,-0.4,1.79))
  return body,{},legs((0.05,0.1,0.25),(0.9,0.9,0.88))

def tifosa():
  hair=(0.33,0.12,0.02)
  body=P.Part(); P.torso(body,AZZURRO,(0.03,0.03,0.04),0.92); number(body,BIANCO)
  P.head(body,SKIN,hair,'happy'); P.cap_hair(body,hair,0.6,(1,1.08,0.85))
  body.add(P.pipe([(-0.19,0,P.HZ+0.1),(-0.31,0,P.HZ-0.02),(-0.29,0,P.HZ-0.26)],0.075),P.M("hair",hair,0.6))
  body.add(P.ball(0.06,(-0.22,0,P.HZ+0.09),segs=10),P.M("bow",BIANCO,0.7))
  a=P.Part(); P.arm(a,1,'down',AZZURRO,SKIN)
  # the flag: the arm that holds it stays with the body
  sl=P.M("sleeve",AZZURRO,0.85); hand=(0.14,-0.37,1.5)
  body.add(P.pipe([(0,-0.2,1.17),(0.06,-0.36,1.2),hand],0.064),sl)
  body.add(P.ball(0.066,(0.06,-0.36,1.2),segs=12),sl)
  body.add(P.ball(0.072,hand,segs=12),P.M("skin",SKIN,0.62))
  body.add(P.pipe([(0.14,-0.37,1.3),(0.14,-0.37,2.35)],0.022),P.M("pole",(0.8,0.8,0.82),0.4,0.6))
  for i,c in enumerate((AZZURRO,BIANCO,AZZURRO)):
    body.add(f'box(0.56,0.025,{0.14 if i!=1 else 0.08}, at=(-0.14,-0.37,{(2.25,2.14,2.03)[i]}))',P.M("flag",c,0.9))
  return body,{1:a},legs((0.03,0.03,0.04),(0.9,0.9,0.88))

for name,make in (('tifoso',tifoso),('tifosa',tifosa)):
  body,arms,lg=make()
  P.build(D,name,body,arms,lg)
