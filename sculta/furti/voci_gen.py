# Voices for the lines added to thieves, the Cagliari shepherd and the Bari ladies: espeak-ng + mbrola,
# merged into modelli-originali/voci.json (then run strumenti/comprimi.sh). Each speaker keeps the voice of his city.
import subprocess,json,base64,re,os,tempfile
H=os.path.dirname(os.path.abspath(__file__));OUT=H+'/../../modelli-originali/voci.json';T=tempfile.mkdtemp()
def voice(v,speed,pitch,highpass,extra='',ratio=3,volume=1.9):
  return v,speed,pitch,f'highpass=f={highpass},{extra}acompressor=threshold=-17dB:ratio={ratio},volume={volume}'
LINES=[
  (voice('mb-it3',145,28,70,'aecho=0.8:0.4:30:0.12,'),                  # Napoli, parking attendant
   ["Dottò, so' 2 euro!","Dottò, 'a machina 'a guardo io!","Nu cafè nun me l'offrite?","Senza pagà? E che maniere!"]),
  (voice('mb-it3',200,75,90),                                           # Milano, maranza
   ["Bro, fammi assaggiare, giuro te la ridò","Zio, è un prestito, fidati","Fra, non fare il tirchio dai"]),
  (voice('mb-it3',135,28,70,'aecho=0.8:0.5:30:0.12,',volume=1.7),       # Roma, centurion
   ["Selfie fatto, mo' se paga!","Cesare nun fa sconti","Senza scontrino, è tradizione antica"]),
  (voice('mb-it3',165,42,90),                                           # Palermo, picciotto
   ["È 'na tassa di quartiere, cumpà","Pi' la festa d'a santuzza, offri!","Paga e stai sereno"]),
  (voice('mb-it3',190,55,140,ratio=4),                                  # Venezia, street seller
   ["Selfie stick in omaggio, paga solo il resto!","Amico, oggi offri tu!","Prezzo speciale: tutto quello che hai!"]),
  (voice('mb-it3',185,60,90),                                           # Firenze, leather seller
   ["L'è vera pelle, te lo giuro sulla mi' nonna!","Un portafoglio? Tanto ti resta vòto!","Sconto fiorentino: paghi doppio!"]),
  (voice('mb-it3',160,48,80,volume=2.0),                                # Genova, braccino
   ["Belin, me li tengo io che è più sicuro","Sprecone! Sparare costa!","Te li rendo a Pasqua. Forse"]),
  (voice('mb-it3',150,30,70,volume=2.0),                                # Cagliari, shepherd
   ["Ohi! E chi le munge domani?","Ajò, mira da un'altra parte!"]),
  (voice('mb-it4',165,70,130),                                          # Bari, orecchiette ladies
   ["Le ho fatte una per una, disgraziato!","Mo' chiamo mio figlio!"])]
# spellings that make the synthesiser say it right
SAY=[('...',', '),('’',"'"),('Belin','Belìn'),('Ajò','Aiò'),("Mo'",'Mò'),("mo'",'mò'),("so'",'so'),("'na ",'na '),("Pi' ",'Pi '),("mi' ",'mi ')]
# mbrola Italian lacks a few espeak phonemes, which would leave silent gaps
PHO=[(r'^i/(\s)',r'i\1'),(r'^(ts|dz)2(\s)',r'\1\2'),(r'^j(\s)',r'i\1'),(r'^ss(\s)',r's\1')]
clips=json.load(open(OUT));n=0
for (v,speed,pitch,flt),lines in LINES:
  for line in lines:
    text=line
    for a,b in SAY: text=text.replace(a,b)
    pho=subprocess.run(['espeak-ng','-v',v,'-s',str(speed),'-p',str(pitch),'-q','--pho',text],check=True,capture_output=True,text=True).stdout
    for a,b in PHO: pho=re.sub(a,b,pho,flags=re.M)
    open(T+'/x.pho','w').write(pho)
    subprocess.run(['mbrola','-e','-v','1.3',f'/usr/share/mbrola/{v[3:]}/{v[3:]}',T+'/x.pho',T+'/x.wav'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'/x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k',T+'/x.mp3'],check=True)
    clips[line]=base64.b64encode(open(T+'/x.mp3','rb').read()).decode();n+=1
json.dump(clips,open(OUT,'w'),ensure_ascii=False,separators=(',',':'));print(n,'lines')
