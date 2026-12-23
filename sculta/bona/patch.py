# Wires the Bologna/Napoli voice lines into index.html (idempotent): CITIES.bo/na get vl:{type:[lines]}, waking enemies speak one
import json,os,sys,re
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);F=H+'/../../index.html'
from linee import VL
s=open(F).read()
s=re.sub(r"\n  vl:\{[^\n]*\},(?=\n)","",s)
js=lambda c:'\n  vl:'+json.dumps(VL[c],ensure_ascii=False)+','
a="  kill:{},\n";assert s.count(a)==1;s=s.replace(a,a.rstrip('\n')+js('bo')+'\n')
b="noCorpse:'sw',\n";assert s.count(b)==1;s=s.replace(b,b.rstrip('\n')+js('na')+'\n')
w="f.cd=Math.max(f.cd,.8);WAKE[f.k]()}"
if w in s:s=s.replace(w,"f.cd=Math.max(f.cd,.8);WAKE[f.k]();vlWake(f.k)}")
if 'function vlWake' not in s:
  t="function talk(text,who){"
  s=s.replace(t,"// Bologna/Napoli: enemies with a C.vl list shout one of their lines when they spot you\nfunction vlWake(k){const L=C.vl&&C.vl[k];if(!L||Math.random()>.85)return;const q=pick(L);talk(q,k);if(msgT<=0)say('«'+q+'»',2)}\n"+t,1)
open(F,'w').write(s);print('ok',s.count('vlWake'))
