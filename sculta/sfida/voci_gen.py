# Voices for the lines of the daily challenge (src/citta/*/sfida.js): espeak-ng + mbrola, merged into
# modelli-originali/voci.json, then run strumenti/comprimi.sh. Men only, so mbrola it3 (it4 sounds female).
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';OUT=R+'/modelli-originali/voci.json';T=tempfile.mkdtemp()
# city: speed, pitch (55 at most), high-pass, volume
VOICES={'roma':(185,45,90,2.0),'napoli':(175,48,90,1.9),'torino':(135,35,80,1.9),'bologna':(105,25,70,1.9)}
# spellings that make the synthesiser say it right
SAY=[('…',', '),('’',"'"),('cojone','coione'),("'mbecille",'mbecille'),("'sto",'sto'),("'na ",'na '),("'n ",'n '),("'ndo",'ndo'),("du'",'du'),("mi'",'mi'),('fijo','fìio'),('pijà','piià'),('TIÈ','tiè'),('NEH','neh'),('PIGLIA','piglia'),('ADESSO','adesso')]
# mbrola Italian lacks a few espeak phonemes, which would leave silent gaps
PHO=[(r'^i/(\s)',r'i\1'),(r'^(ts|dz)2(\s)',r'\1\2'),(r'^j(\s)',r'i\1'),(r'^ss(\s)',r's\1')]
clips=json.load(open(OUT));n=0
for city,(speed,pitch,highpass,volume) in VOICES.items():
  src=open(f'{R}/src/citta/{city}/sfida.js',encoding='utf-8').read().split('=[',1)[1]
  for line in re.findall(r"'([^']*)'",src):
    text=line
    for a,b in SAY: text=text.replace(a,b)
    pho=subprocess.run(['espeak-ng','-v','mb-it3','-s',str(speed),'-p',str(pitch),'-q','--pho',text],check=True,capture_output=True,text=True).stdout
    for a,b in PHO: pho=re.sub(a,b,pho,flags=re.M)
    open(T+'/x.pho','w').write(pho)
    subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/it3/it3',T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',f'highpass=f={highpass},acompressor=threshold=-17dB:ratio=3,volume={volume}','-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    clips[line]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode();n+=1
json.dump(clips,open(OUT,'w'),ensure_ascii=False,separators=(',',':'));print(n,'lines')
