# v23 = performance pass on top of v22: runs v22/patch.py first (which runs v21), then adds perf.js. Picture unchanged.
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v22/patch.py'],check=True)
s=open(R+'index.html').read()
a="buildCards();\n(async()=>{await nap(60);"
assert s.count(a)==1
s=s.replace(a,open(H+'/perf.js').read()+open(H+'/scroll.js').read()+a)
# the acqua alta: the new water has no picture to slide, and reading it stopped the game dead when the tide came up
b="VFLOOD.material.map.offset.set(t*.03,t*.01)"
assert s.count(b)==1
s=s.replace(b,"VFLOOD.material.map&&"+b)
# loading screen: in the page itself, so it is there from the first paint
def one(a,b):
    global s
    assert s.count(a)==1,a[:80]
    s=s.replace(a,b)
one('<div class="screen" id="start">','''<style>#boot{position:fixed;inset:0;z-index:98;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;padding:24px;text-align:center;background:#170c12;color:#fff;font:800 20px/1.4 Rubik,system-ui,sans-serif;touch-action:none}#boot.hide{display:none}#boot i{width:56px;height:56px;border-radius:50%;border:6px solid #e8a83a44;border-top-color:#e8a83a;animation:bootspin 1s linear infinite;will-change:transform}@keyframes bootspin{to{transform:rotate(360deg)}}</style>
<div id="boot" role="status"><i></i><b>Sto caricando il gioco…</b></div>
<script>setTimeout(function(){var b=document.getElementById('boot');if(b)b.classList.add('hide')},30000)</script>
<div class="screen" id="start">''')
# Bologna is built under the cover; the other cities load when picked, not while someone is scrolling the list
a=s.index("(async()=>{await nap(60);await cityGLB('bo')");b=s.index("await preloadGLB([k])}})();",a)+len("await preloadGLB([k])}})();")
s=s[:a]+"(async()=>{try{await nap(60);await cityGLB('bo');if(!RND&&!wanted){boot3d('bo');await settled()}}finally{if(!wanted)COVER.classList.add('hide');loadVoices()}})();"+s[b:]
one("buildCards();\n(async()=>{try{",open(H+'/cover.js').read()+"buildCards();\n(async()=>{try{")
open(R+'index.html','w').write(s);print('v23',len(s))
