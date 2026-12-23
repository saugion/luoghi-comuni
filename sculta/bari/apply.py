# Adds Bari to a built index.html. Run last, after Firenze and Torino. Pass another file to try it on a copy.
import os,sys
H=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1] if len(sys.argv)>1 else H+'/../../index.html'
s=open(P).read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
assert 'CITIES.ba=' not in s,'Bari is already in this file'
new=open(H+'/partA.js').read()+open(H+'/partB.js').read()
MARK="// ================= three difficulty levels ================="
one(MARK,new+MARK)
# prefixes on the engine's per-city chains, so the order of the other cities does not matter
one("if(C.id==='ve')buildVenezia3d()","if(C.id==='ba')buildBari3d();if(C.id==='ve')buildVenezia3d()")
one("ENTS.add(it.m);return}it.m=","ENTS.add(it.m);return}it.m=C.id==='ba'?mkBaItem(it.k):")
one("C.shot==='pz'?mkPizzaShot","C.shot==='bur'?mkBuShot:C.shot==='pz'?mkPizzaShot")
one("C.bolt==='bt'?mkBotto","C.bolt==='mtr'?mkMatt:C.bolt==='bt'?mkBotto")
one("for(const it of items){if(!it.got&&Math.hypot(it.x-P.x,it.y-P.y)<.6){","for(const it of items){if(!it.got&&Math.hypot(it.x-P.x,it.y-P.y)<.6){if(C.pickUp&&C.pickUp(it))continue;")
one("s.dead=true;f.hp--;","s.dead=true;f.hp-=s.dmg||1;") if "s.dead=true;f.hp--;" in s else None
one("const FXG={","const FXG={ba:{b:.2,th:1.25,lift:[.004,.005,.008],gain:[1.04,1.02,.98],sat:1.12,vig:.24},")
one("const SKYF={","const SKYF={ba:{g:[[0,36,116,208],[.55,120,188,238],[.9,228,242,248],[1,244,238,220]],top:0.5,o:0.57,col:[255,250,240],sh:[186,196,214],cov:.45,soft:.14,a:.9,sy:.8},")
one("const CENV={},ENVG={","const CENV={},ENVG={ba:'#d8ccb0',")
# its own card after Torino's: wrap buildCards just before the first call
card=r"""{const bc=buildCards;buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='ba';b.innerHTML=`<span class="cn">Bari 3D</span><small>${CITIES.ba.txt.tag}</small>${sec('Obiettivo','Trova i <em>7 posti fissi</em>, poi entra in San Nicola.')}${sec('Nemici',CITIES.ba.legend.map(it).join('')+'<span class="note">Occhio anche a: le orecchiette stese, non calpestarle.</span>')}${sec('Vite (salute)',[['bol','Focaccia, panzerotto, sgagliozze'],['bol','Riso, patate e cozze (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['bur','Burrata: acceca di panna'],['ore','Orecchiette a raffica'],['rcc','Ricci di mare']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>start('ba'))}}
"""
one("buildCards();\n(async()=>{try{",card+"buildCards();\n(async()=>{try{")
open(P,'w').write(s);print('bari',len(s))
