# Roma voices for Portici 2026: espeak-ng + mbrola it3, merged into models/voci.json (keyed by line text, «» stripped)
import subprocess,json,base64,re,os
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json'
A=open(H+'/partA.js').read()
def arr(name):
  m=re.search(name+r":\[(.*?)\],\n",A,re.S)
  return [i.replace("\\'","'") for i in re.findall(r"'((?:[^'\\]|\\.)*)'",m.group(1))]
cl=arr('cline')+["Foto co' er centurione? So' dieci euro!"]
tx=[t.replace('«','').replace('»','') for t in arr('honkTxt')]
def say(t): return t.replace('Ahó','Aò').replace("'na","na").replace("so'","so").replace("So'","So").replace("co'","co").replace("fa'","fa").replace("'ndo","ndo").replace("er ","er ").replace('bancomat','bàncomat')
V={'ce':('mb-it3',135,28),'tx':('mb-it3',185,55)}
out=json.load(open(OUT))
for who,lines in [('ce',cl),('tx',tx)]:
  v,s,p=V[who]
  for t in lines:
    subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-a','190','-w','/tmp/x.wav',say(t)],check=True)
    flt='highpass=f=70,aecho=0.8:0.5:30:0.12,acompressor=threshold=-18dB:ratio=3,volume=1.7' if who=='ce' else 'highpass=f=120,acompressor=threshold=-16dB:ratio=4,volume=1.9'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k','/tmp/x.mp3'],check=True)
    out[t]=base64.b64encode(open('/tmp/x.mp3','rb').read()).decode()
json.dump(out,open(OUT,'w'),ensure_ascii=False)
print(len(cl),len(tx),len(out),os.path.getsize(OUT))
