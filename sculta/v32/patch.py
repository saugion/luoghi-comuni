# v32 = on narrow screens the green "under the portico" box no longer covers the goal text or pushes the pause
# button behind the minimap; runs v31/patch.py first (which runs everything before)
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));P=H+'/../../index.html'
subprocess.run([sys.executable,'-I',H+'/../v31/patch.py'],check=True)
s=open(P).read()
a="#cover.on{display:flex}"
assert s.count(a)==1
s=s.replace(a,a+"\n@media(max-width:700px){#hud #cover.on{position:fixed;left:max(10px,env(safe-area-inset-left));top:146px;min-height:0;padding:4px 10px;max-width:60vw}#cover.on small{display:none}}")
open(P,'w').write(s);print('v32',len(s))
