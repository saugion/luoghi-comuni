# Palermo voices for Portici 2026: espeak-ng + mbrola, merged into models/voci.json (keyed by line text, «» stripped)
import subprocess,json,base64,re,os
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json'
A=open(H+'/partA.js').read()
def arr(name):
  m=re.search(r'\n  '+name+r":\[(.*?)\],\n",A,re.S)
  return [i.replace("\\'","'") for i in re.findall(r"'((?:[^'\\]|\\.)*)'",m.group(1))]
mf=arr('brag'); pc=arr('pline')+["U pizzu, cumpà! Dammi l'arancine!"]; mt=arr('mline'); tx=[t.replace('«','').replace('»','') for t in arr('honkTxt')]
def say(t):
  for a,b in [("r'avanti","ravanti"),("Ccà","Cà"),("n'opinione","nopinione"),("l'arancine","larancine"),("l'aria","laria"),("un'offerta","unofferta"),("Talìa","Talìa"),("cumpà","cumpà"),("Muto devi stare","Mùto dèvi stàre"),("polentoni","polentòni")]:
    t=t.replace(a,b)
  return t
V={'mf':('mb-it3',120,18,'highpass=f=60,aecho=0.8:0.4:40:0.1,acompressor=threshold=-18dB:ratio=3,volume=1.8'),
   'pc':('mb-it3',165,42,'highpass=f=90,acompressor=threshold=-16dB:ratio=3,volume=1.8'),
   'mt':('mb-it3',195,95,'highpass=f=150,acompressor=threshold=-16dB:ratio=4,volume=1.9'),
   'tx':('mb-it3',185,55,'highpass=f=120,acompressor=threshold=-16dB:ratio=4,volume=1.9')}
out=json.load(open(OUT))
for who,lines in [('mf',mf),('pc',pc),('mt',mt),('tx',tx)]:
  v,s,p,flt=V[who]
  for t in lines:
    # espeak's unstressed i (i/) and z (ts2/dz2) are missing from the mbrola Italian voice and came out as silence: map them before mbrola
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open('/tmp/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],'/tmp/x.pho','/tmp/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k','/tmp/x.mp3'],check=True)
    out[t]=base64.b64encode(open('/tmp/x.mp3','rb').read()).decode()
json.dump(out,open(OUT,'w'),ensure_ascii=False)
print(len(mf),len(pc),len(mt),len(tx),len(out),os.path.getsize(OUT))
