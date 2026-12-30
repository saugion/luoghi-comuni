# Bari voices: espeak-ng + mbrola. Writes voci.json next to this file; merge it into modelli-originali/voci.json, then `sh strumenti/comprimi.sh`.
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));T=tempfile.mkdtemp()
C=H+'/../../src/citta/bari/';A=open(C+'01-dati.js').read();B=open(C+'02-3d.js').read()
Q=r"'((?:[^'\\]|\\.)*)'"
def arr(src,n): return re.findall(Q,re.search(r'(?<![A-Za-z])'+n+r'[:=]\[(.*?)\]',src,re.S).group(1))
def say(t):
  for a,b in [('Porca puttena','Porca puttèna'),('Incoroneta','Incoronèta'),('...',', '),('’',"'"),('Mo\'','Mò')]: t=t.replace(a,b)
  return t
V={'si':('mb-it4',165,70,'highpass=f=130,acompressor=threshold=-16dB:ratio=3,volume=1.9'),
   'pp':('mb-it3',170,30,'highpass=f=70,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'pa':('mb-it3',180,62,'highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'banfi':('mb-it3',145,45,'highpass=f=70,acompressor=threshold=-18dB:ratio=4,volume=2.1')}
V['za']=('mb-it3',175,55,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0')
# one of these has an apostrophe, so it is written between double quotes
extra=[a or b for a,b in re.findall(Q+r'|"([^"]*)"',re.search(r'BAORE=\[(.*?)\]',B,re.S).group(1))]
out={}
for who,lines in [('si',arr(A,'brag')+extra),('pp',arr(B,'pp')),('pa',arr(B,'pa')),('banfi',arr(B,'banfi')),('za',arr(A,'lines'))]:
  v,s,p,flt=V[who]
  for t in lines:
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True,text=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode()
json.dump(out,open(H+'/voci.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),'lines')
