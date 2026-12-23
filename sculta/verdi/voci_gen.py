# Voices for the students and the junkies: espeak-ng + mbrola (Italian), merged into models/voci.json
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json';T=tempfile.mkdtemp()
S=open(H+'/verdi.js').read();Q=r"'((?:[^'\\]|\\.)*)'"
def arr(k): return [x.replace('’',"'") and x for x in re.findall(Q,re.search(r'\n  '+k+r':\[(.*?)\][,}]',S,re.S).group(1))]
V={'su':('mb-it3',155,70),'sl':('mb-it3',170,60),'fz':('mb-it4',125,30)}
F={'su':'highpass=f=90,vibrato=f=4:d=0.25,acompressor=threshold=-16dB:ratio=3,volume=1.9',
   'sl':'highpass=f=100,aecho=0.8:0.5:40:0.18,acompressor=threshold=-16dB:ratio=3,volume=1.9',
   'fz':'highpass=f=70,tremolo=f=6:d=0.2,acompressor=threshold=-18dB:ratio=3,volume=2.0'}
out=json.load(open(OUT));n=0
for who in V:
  v,s,p=V[who]
  for t in arr(who):
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',t.replace('...',', ')],check=True,capture_output=True,text=True).stdout
    pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',F[who],'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode();n+=1
json.dump(out,open(OUT,'w'),ensure_ascii=False,separators=(',',':'));print(n,'lines')
