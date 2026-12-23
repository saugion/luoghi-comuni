# v26 = second graphics pass (gfx2.js: skies, ambient light, glass, stone, paving, cheaper shadow filter); runs v25/patch.py first
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v25/patch.py'],check=True)
s=open(R+'index.html').read()
a="buildCards();\n(async()=>{try{"
assert s.count(a)==1
s=s.replace(a,open(H+'/gfx2.js').read()+a)
open(R+'index.html','w').write(s);print('v26',len(s))
