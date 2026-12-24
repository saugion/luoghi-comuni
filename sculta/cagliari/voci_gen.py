# Cagliari voices: espeak-ng + mbrola (Italian voices reading Sardinian words), merged into models/voci.json
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json';T=tempfile.mkdtemp()
A=open(H+'/partA.js').read();B=open(H+'/partB.js').read()
Q=r"'((?:[^'\\]|\\.)*)'"
def arr(n): return re.findall(Q,re.search(r'\n  '+n+r':\[(.*?)\],\n',A,re.S).group(1))
def one(n): return re.search(r'\n  '+n+':'+Q,A.replace("',phit:","',\n  phit:")).group(1)
murra=re.findall(Q,re.search(r'const CASH=\{(.*?)\}',B).group(1).replace("10:","x:"))
def say(t):
  for a,b in [('Ajò','Aiò'),('ajò','aiò'),('...',', '),('filu ferru','filu fèrru')]: t=t.replace(a,b)
  return t
V={'i':('mb-it3',180,75,'highpass=f=120,acompressor=threshold=-16dB:ratio=3,volume=1.9'),
   'ps':('mb-it3',150,30,'highpass=f=70,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'mo':('mb-it3',160,45,'highpass=f=80,aecho=0.8:0.4:30:0.12,acompressor=threshold=-16dB:ratio=3,volume=1.8'),
   'mur':('mb-it4',175,68,'silenceremove=start_periods=1:start_threshold=-45dB,highpass=f=110,acompressor=threshold=-18dB:ratio=4,volume=2.0')}
out=json.load(open(OUT));n=0
for who,lines in [('i',arr('brag')),('ps',arr('pline')+[one('pgift'),re.search(r"phit:\['([^']*)'",A).group(1)]),('mo',arr('chic')),('mur',murra)]:
  v,s,p,flt=V[who]
  for t in lines:
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);r=subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True,text=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode();n+=1
json.dump(out,open(OUT,'w'),ensure_ascii=False,separators=(',',':'));print(n,'lines')
