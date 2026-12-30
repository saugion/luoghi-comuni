# Torino voices: espeak-ng + mbrola (Italian). Writes voci.json next to this file; merge it into
# modelli-originali/voci.json, then `sh strumenti/comprimi.sh`.
# apt: espeak-ng mbrola mbrola-it3 mbrola-it4
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));T=tempfile.mkdtemp()
B=open(H+'/../../src/citta/torino/02-3d.js').read();Q=r"'((?:[^'\\]|\\.)*)'"
block=B[B.index('const SAY={'):B.index('TO.vl=SAY')]
FALSI=re.findall(Q,open(H+'/../../src/citta/torino/sfida.js').read().split('FALSI=[')[1].split(']')[0])   # said in the daily challenge
def arr(n): return re.findall(Q,re.search(r'\b'+n+r':\[(.*?)\]',block,re.S).group(1))
def say(t):
  for a,b in [('neh','nè'),('tiè','tièe'),('VAR','var'),('...',', ')]: t=t.replace(a,b)
  return t
V={'tma':('mb-it4',150,62,'highpass=f=120,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'tst':('mb-it3',125,20,'highpass=f=60,aecho=0.8:0.7:90:0.35,acompressor=threshold=-18dB:ratio=3,volume=1.9'),
   'tum':('mb-it3',145,38,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'tut':('mb-it3',185,70,'highpass=f=120,acompressor=threshold=-16dB:ratio=3,volume=1.9')}
out={}
for who,(v,s,p,flt) in V.items():
  for t in arr(who)+(FALSI if who=='tma' else []):
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode()
json.dump(out,open(H+'/voci.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),'lines')
