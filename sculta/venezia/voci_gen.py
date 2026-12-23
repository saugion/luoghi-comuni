# Venezia voices for Portici 2026: espeak-ng + mbrola, merged into models/voci.json (keyed by line text, «» stripped)
import subprocess,json,base64,re,os
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json'
A=open(H+'/partA.js').read()
def arr(name):
  m=re.search(r'\n  '+name+r":\[(.*?)\],\n",A,re.S)
  return [i.replace("\\'","'") for i in re.findall(r"'((?:[^'\\]|\\.)*)'",m.group(1))]
mv=arr('brag'); am=arr('vline')+['Cinque euro, amico! Paghi in cicchetti!']; tu=arr('tline'); gd=arr('gline'); mo=arr('chic')
def say(t):
  for a,b in [("Xe ","Ze "),(" xe "," ze "),("mezz'ora","mezzora"),("Oooh sole mioo","Ooo sole miooo"),("tuto l'ano","tuto lano"),("l'ho","lo"),("gondolin","gondolìn"),("Bondì","Bondì"),("cocco","còcco"),("Pope","Pòpe"),("Selfie stick","Sèlfi stìc"),("made in China","méid in Ciàina"),("Made in China","Méid in Ciàina"),("Murano","Muràno")]:
    t=t.replace(a,b)
  return t
V={'mv':('mb-it3',178,70,'highpass=f=110,acompressor=threshold=-16dB:ratio=3,volume=1.9'),
   'am':('mb-it3',190,92,'highpass=f=140,acompressor=threshold=-16dB:ratio=4,volume=1.9'),
   'gd':('mb-it3',140,38,'highpass=f=70,aecho=0.8:0.5:60:0.15,acompressor=threshold=-18dB:ratio=3,volume=1.8'),
   'mo':('mb-it4',130,62,'highpass=f=120,aecho=0.8:0.4:35:0.12,acompressor=threshold=-16dB:ratio=3,volume=1.8')}
out=json.load(open(OUT))
def mp3(wav,flt,key):
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',wav,'-af',flt,'-ac','1','-ar','22050','-b:a','40k','/tmp/x.mp3'],check=True)
  out[key]=base64.b64encode(open('/tmp/x.mp3','rb').read()).decode()
for who,lines in [('mv',mv),('am',am),('gd',gd),('mo',mo)]:
  v,s,p,flt=V[who]
  for t in lines:
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open('/tmp/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],'/tmp/x.pho','/tmp/x.wav'],check=True,capture_output=True)
    mp3('/tmp/x.wav',flt,t)
# tourists speak English, half with a woman's voice and half with a man's, all of them too loud
for i,t in enumerate(tu):
  v='mb-us1' if i%2 else 'mb-us2'
  subprocess.run(['espeak-ng','-v',v,'-s','165','-p','70' if i%2 else '55','-w','/tmp/x.wav',t],check=True,capture_output=True)
  mp3('/tmp/x.wav','highpass=f=120,acompressor=threshold=-16dB:ratio=3,volume=2.0',t)
json.dump(out,open(OUT,'w'),ensure_ascii=False)
print(len(mv),len(am),len(tu),len(gd),len(mo),len(out),os.path.getsize(OUT))
