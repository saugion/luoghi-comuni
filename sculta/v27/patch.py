# v27 = the named monuments on the corrected town plans ('Z' cells); runs v26/patch.py first
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v26/patch.py'],check=True)
s=open(R+'index.html').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a));s=s.replace(a,b)
# 'Z' cells are solid ground for a monument: no ordinary walls are drawn for them
one("if(n==='p'&&!(C.noShop||'').includes(ch)){","if(ch==='Z')continue;if(n==='p'&&!(C.noShop||'').includes(ch)){")
# blocks that a model stands on get no walls, but they still need ground: without it the sky shows through
one("if(ch==='A'||ch==='G'||ch==='W'||ch==='B')continue;","if(ch==='A'||ch==='G'||ch==='W'||ch==='B')continue;if((ch==='Z'||C.mdl&&C.mdl[ch])&&ch!=='C'){const ft=grp(C.floors[0]),c=warm(lmAt(x+.5,y+.5)*.9);ft.quad([x,0,y+1],[x+1,0,y+1],[x+1,0,y],[x,0,y],[[x,-y-1],[x+1,-y-1],[x+1,-y],[x,-y]],[c,c,c,c])}")
# houses next to a monument need their side walls: the monument rarely fills its whole block
one("if(!(open(n)||n==='W'||n==='B')||x+dx<0","if(!(open(n)||n==='W'||n==='B'||(n==='Z'&&ch!=='Z'))||x+dx<0")
# one ticket, not "1 tickets"
one("C.txt.obj(Math.max(0,need-coll))","C.txt.obj(Math.max(0,need-coll)).replace(/ancora 1 (nemici|biglietti|cani randagi|stivali|bici rubate|cornetti|borse rubate|bottiglie)/,(a,w)=>'ancora 1 '+({nemici:'nemico',biglietti:'biglietto','cani randagi':'cane randagio',stivali:'stivale','bici rubate':'bici rubata',cornetti:'cornetto','borse rubate':'borsa rubata',bottiglie:'bottiglia'})[w])")
a="buildCards();\n(async()=>{try{"
one(a,open(H+'/monumenti.js').read()+a)
open(R+'index.html','w').write(s);print('v27',len(s))
