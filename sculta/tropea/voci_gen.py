# Tropea voices: espeak-ng + mbrola. Writes voci.json next to this file; merge it into modelli-originali/voci.json.
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));T=tempfile.mkdtemp();C=H+'/../../src/citta/tropea/'
A=open(C+'01-dati.js').read();B=open(C+'02-3d.js').read()
Q=r"'((?:[^'\\]|\\.)*)'"
def arr(src,n): return [t.replace("\\'","'") for t in re.findall(Q,re.search(r'(?<![A-Za-z])'+n+r'[:=]\[(.*?)\]',src,re.S).group(1))]
def say(t):
  # dialect and German are spelled the way an Italian voice reads them right
  for a,b in [('camiuzzu','camiùzzu'),('Wunderbar','Vunderbar'),('bitte','bitte'),('Ach, mein Sandal','Ak, main sandàl'),('signo’','signò'),('figghiolu','figghiòlu')]: t=t.replace(a,b)
  return t.replace('…',', ').replace('...',', ').replace('’',"'")
V={'tps':('mb-it3',150,40,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'tpv':('mb-it3',185,50,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'tpb':('mb-it3',150,30,'highpass=f=70,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'tpc':('mb-it3',200,55,'highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'u':('mb-it3',190,52,'highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'brag':('mb-it3',170,42,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0'),
   'io':('mb-it3',170,45,'highpass=f=80,acompressor=threshold=-18dB:ratio=3,volume=2.0')}
out={}
for who,lines in [('brag',arr(A,'brag'))]+[(k,arr(B,k)) for k in ('tps','tpv','tpb','tpc','u')]+[('io',arr(A,'lines'))]:
  v,s,p,flt=V[who]
  for t in lines:
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True,text=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode()
json.dump(out,open(H+'/voci.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),'lines')
