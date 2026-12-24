# Bologna + Napoli voices for Portici 2026: espeak-ng + mbrola, merged into models/voci.json (keyed by line text, «» stripped)
import subprocess,json,base64,re,os,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);OUT=H+'/../../models/voci.json'
from linee import VL,say
V={('bo','m'):('mb-it3',185,70,'highpass=f=110,flanger=delay=2:depth=3:speed=2,acompressor=threshold=-16dB:ratio=3,volume=1.9'),
   ('bo','d'):('mb-it3',160,40,'highpass=f=280,lowpass=f=3600,acompressor=threshold=-18dB:ratio=4,volume=2.1'),
   ('na','s'):('mb-it3',205,55,'highpass=f=140,acompressor=threshold=-16dB:ratio=4,volume=1.9'),
   ('na','w'):('mb-it3',145,28,'highpass=f=70,aecho=0.8:0.4:30:0.12,acompressor=threshold=-18dB:ratio=3,volume=1.9'),
   ('na','r'):('mb-it3',175,40,'highpass=f=120,aecho=0.8:0.5:60:0.2,acompressor=threshold=-16dB:ratio=3,volume=1.9')}
out=json.load(open(OUT));n=0
for city,d in VL.items():
  for who,lines in d.items():
    v,s,p,flt=V[(city,who)]
    for t in lines:
      pho=subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-q','--pho',say(t)],check=True,capture_output=True,text=True).stdout
      pho=re.sub(r'^i/(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^(ts|dz)2(\s)',r'\1\2',pho,flags=re.M);pho=re.sub(r'^j(\s)',r'i\1',pho,flags=re.M);pho=re.sub(r'^ss(\s)',r's\1',pho,flags=re.M)
      open('/tmp/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+v[3:]+'/'+v[3:],'/tmp/x.pho','/tmp/x.wav'],check=True,capture_output=True)
      subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k','/tmp/x.mp3'],check=True)
      k=t.replace('«','').replace('»','');out[k]=base64.b64encode(open('/tmp/x.mp3','rb').read()).decode();n+=1
      if len(sys.argv)>1:os.makedirs('/tmp/bona',exist_ok=True);subprocess.run(['cp','/tmp/x.wav',f'/tmp/bona/{city}_{who}_{n}.wav'])
json.dump(out,open(OUT,'w'),ensure_ascii=False)
print(n,len(out),os.path.getsize(OUT))
