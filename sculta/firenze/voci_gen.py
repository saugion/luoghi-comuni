# Firenze voices: espeak-ng + mbrola Italian voices, merged into models/voci.json
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../models/voci.json';T=tempfile.mkdtemp()
B=open(H+'/partB.js').read();Q=r"'((?:[^'\\]|\\.)*)'"
block=re.search(r'const FISAY=\{(.*?)\};\n',B,re.S).group(1)
arr=lambda k:re.findall(Q,re.search(k+r':\[(.*?)\]',block,re.S).group(1))
V={'cal':('mb-it3',165,25),'mac':('mb-it3',160,40),'pel':('mb-it3',185,60),'ame':('mb-us1',165,70)}
out=json.load(open(OUT));n=0
extra={'pel':['Vera pelle, amico! Me la paghi in cantucci!']}
for who,(v,s,p) in V.items():
  for t in arr(who)+extra.get(who,[]):
    voice=v if not (who=='ame' and t.startswith('Ciao')) else 'mb-us1'
    pho=subprocess.run(['espeak-ng','-v',voice,'-s',str(s),'-p',str(p),'-q','--pho',t.replace('’',"'")],check=True,capture_output=True,text=True).stdout
    if voice.startswith('mb-it'):
      for a,b in [(r'^i/(\s)',r'i\1'),(r'^(ts|dz)2(\s)',r'\1\2'),(r'^j(\s)',r'i\1'),(r'^ss(\s)',r's\1')]: pho=re.sub(a,b,pho,flags=re.M)
    open(T+'/x.pho','w').write(pho);subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/'+voice[3:]+'/'+voice[3:],T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af','highpass=f=90,acompressor=threshold=-17dB:ratio=3,volume=1.9','-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    out[t.replace('«','').replace('»','')]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode();n+=1
json.dump(out,open(OUT,'w'),ensure_ascii=False,separators=(',',':'));print(n,'lines')
