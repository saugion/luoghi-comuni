# v33 = Cagliari, Firenze, Torino and Bari get their own menu card colour; runs v32/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));P=H+'/../../index.html'
subprocess.run([sys.executable,'-I',H+'/../v32/patch.py'],check=True)
s=open(P).read()
a=".city:hover{filter:brightness(1.1)}"
assert s.count(a)==1
# Cagliari sand gold, Firenze viola (the football shirt), Torino gianduia brown, Bari olive green
css=''.join(f".city[data-city={c}]{{background:linear-gradient({top},{low});box-shadow:0 5px 0 {edge}}}.city[data-city={c}] small{{color:{tag}}}\n" for c,top,low,edge,tag in [
  ('ca','#a87a14','#644406','#34230a','#fff0b8'),('fi','#7a3fb0','#421c68','#220c3a','#eed8ff'),
  ('to','#80502c','#40240f','#221206','#ffdcae'),('ba','#54862c','#29470f','#152606','#e8ffc0')])
s=s.replace(a,css+a)
open(P,'w').write(s);print('v33',len(s))
