# v24 = three difficulty levels, solid extras, gondolier ducking under bridges; runs v23/patch.py first (which runs v22 and v21)
import os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v23/patch.py'],check=True)
s=open(R+'index.html').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
one("['easy','Modalità facile'],","")
one("if(OPT.easy)n*=.5;","n*=LV.dmg;")
# ammunition: enemies drop it often, and always when you are running short
one("if(C.drop&&rnd()<C.drop){","if(rnd()<(P.ammo<30?1:Math.max(C.drop||0,.35))){")
a=s.index("if(u.man){const under=veBH(g.x,g.y)>0");b=s.index("u.man.scale.y+=(tg*.56-u.man.scale.y)*.15}",a)+len("u.man.scale.y+=(tg*.56-u.man.scale.y)*.15}")
s=s[:a]+"if(u.man)veDuck(g,u)"+s[b:]
one('<div class="cities" id="cities"></div>','<div class="liv" data-liv="start"></div>\n    <div class="cities" id="cities"></div>')
one('<div class="opts" id="opts2"></div>','<div class="liv" data-liv="pause"></div>\n    <div class="opts" id="opts2"></div>')
# tourists can be scared off now, so the texts say it
one("'Turisti: ostacoli, non bersagli'","'Turisti: se ti chiudono, spara e scappano'")
one("non sparare a loro, fatti largo.","se ti chiudono in un angolo, un colpo e scappano.")
one("i turisti non si sparano, si aggirano;","se i turisti ti chiudono, un colpo e scappano;")
s=s.replace("Ai turisti non si spara.","Se i turisti ti chiudono, spara: scappano.")
one("buildCards();\n(async()=>{try{",open(H+'/extra.js').read()+"buildCards();\n(async()=>{try{")
open(R+'index.html','w').write(s);print('v24',len(s))
