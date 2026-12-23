# Builds index.html from the files listed in src/ordine.txt, in that order.
import os,sys
R=os.path.dirname(os.path.abspath(__file__))+'/..'
out=''.join(open(f'{R}/src/{n}',encoding='utf-8',newline='').read() for n in open(R+'/src/ordine.txt').read().split())
open(sys.argv[1] if len(sys.argv)>1 else R+'/index.html','w',encoding='utf-8',newline='').write(out)
print('index.html',len(out))
