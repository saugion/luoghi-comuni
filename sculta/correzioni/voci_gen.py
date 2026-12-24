# Re-records the lines that sounded like a woman although a man says them: mbrola it4 is a female voice (use it3 for men),
# and it3 pitched very high sounds female too. Reads the texts from src/ and replaces the clips in
# modelli-originali/voci.json (then run strumenti/comprimi.sh).
import subprocess,json,base64,re,os,tempfile
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');OUT=R+'/modelli-originali/voci.json';T=tempfile.mkdtemp()
STR=r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\""
def lines(path,start,close=r'\]'):   # the quoted strings between the pattern `start` and `close`
  src=open(f'{R}/src/citta/{path}',encoding='utf-8').read()
  body=re.search(start+'(.*?)'+close,src,re.S).group(1)
  return [(a or b).replace("\\'","'") for a,b in re.findall(STR,body)]
def flt(highpass,extra='',ratio=3,volume=1.9): return f'highpass=f={highpass},{extra}acompressor=threshold=-17dB:ratio={ratio},volume={volume}'
GROUPS=[ # speaker: speed, pitch, filter, lines
  ('Bologna, junkie',125,30,flt(70,'tremolo=f=6:d=0.2,',volume=2.0),lines('bologna/02-studenti-montagnola.js',r'\n  fz:\[')),
  ('Napoli, scooter',205,55,flt(140,ratio=4),lines('bologna-napoli/01-dati.js',r'vl:\{"s": \[',r'\], "w"')),
  ('Napoli, fireworks drone',175,40,flt(120,'aecho=0.8:0.5:60:0.2,'),lines('bologna-napoli/01-dati.js',r'"r": \[')),
  ('Palermo, scooter',195,55,flt(150,ratio=4),lines('palermo/01-dati.js',r'mline:\[')),
  ('Venezia, street seller',190,55,flt(140,ratio=4),lines('venezia/01-dati.js',r'vline:\[')+lines('venezia/01-dati.js',r'furti:\[')),
  ('Cagliari, sand thief',180,45,flt(120),lines('cagliari/01-dati.js',r'brag:\[')),
  ('Cagliari, murra players',170,25,'silenceremove=start_periods=1:start_threshold=-45dB,'+flt(90,ratio=4,volume=2.0),
   list(dict.fromkeys(lines('cagliari/01-dati.js',r'chic:\[')+lines('cagliari/02-3d.js',r'CASH=\{',r'\}'))))]
# spellings that make the synthesiser say it right
SAY=[('...',', '),('’',"'"),('Ajò','Aiò'),('ajò','aiò')]
# mbrola Italian lacks a few espeak phonemes, which would leave silent gaps
PHO=[(r'^i/(\s)',r'i\1'),(r'^(ts|dz)2(\s)',r'\1\2'),(r'^j(\s)',r'i\1'),(r'^ss(\s)',r's\1')]
clips=json.load(open(OUT))
for who,speed,pitch,f,texts in GROUPS:
  for line in texts:
    key=line.replace('«','').replace('»','');assert key in clips,(who,line)
    text=key
    for a,b in SAY: text=text.replace(a,b)
    pho=subprocess.run(['espeak-ng','-v','mb-it3','-s',str(speed),'-p',str(pitch),'-q','--pho',text],check=True,capture_output=True,text=True).stdout
    for a,b in PHO: pho=re.sub(a,b,pho,flags=re.M)
    open(T+'/x.pho','w').write(pho)
    subprocess.run(['mbrola','-e','-v','1.3','/usr/share/mbrola/it3/it3',T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',f,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    clips[key]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode()
  print(who,len(texts))
json.dump(clips,open(OUT,'w'),ensure_ascii=False,separators=(',',':'))
