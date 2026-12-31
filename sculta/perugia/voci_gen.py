# Perugia voices: espeak-ng + mbrola. Writes voci.json next to this file; merge it into modelli-originali/voci.json.
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));T=tempfile.mkdtemp();C=H+'/../../src/citta/perugia/'
A=open(C+'01-dati.js').read();B=open(C+'02-3d.js').read();S=open(C+'04-sassaiola.js').read();E=open(C+'sfida.js').read()
Q=r"'((?:[^'\\]|\\.)*)'"
def arr(src,n): return re.findall(Q,re.search(r'(?<![A-Za-z])'+n+r'[:=]\[(.*?)\]',src,re.S).group(1))
def say(t):
  # the dialect is spelled the way an Italian voice reads it right
  for a,b in [('’ndo','ndo'),('mo’','mo'),('Pe’ ','Pe '),('’n ','n '),('Uan, ciù, tri, for','Uan, ciu, tri, for')]: t=t.replace(a,b)
  return t.replace('…',', ').replace('...',', ').replace('’',"'")
V={'ptr':('mb-it3',185,38,'highpass=f=70,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'pjz':('mb-it3',140,26,'highpass=f=70,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'ptu':('mb-it4',175,62,'highpass=f=150,acompressor=threshold=-16dB:ratio=3,volume=1.9'),
   'pdc':('mb-it4',190,85,'highpass=f=250,aecho=0.8:0.8:12:0.4,volume=1.7'),
   'sassi':('mb-it3',190,52,'highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'io':('mb-it3',170,45,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0')}
out={}
for who,lines in [('io',arr(A,'brag')),('ptr',arr(B,'ptr')),('pjz',arr(B,'pjz')),('ptu',arr(B,'ptu')),('pdc',arr(B,'pdc')),('sassi',arr(S,'URLI')),('ptu',arr(E,'GOLOSI')),('io',arr(A,'lines'))]:
  v,s,p,flt=V[who]
  for t in lines:
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True,text=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode()
json.dump(out,open(H+'/voci.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),'lines')
