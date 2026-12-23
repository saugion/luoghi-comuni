import sys,re
def split(a):
    out=[];d=0;cur=''
    for ch in a:
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==',' and d==0: out.append(cur.strip());cur=''
        else: cur+=ch
    out.append(cur.strip());return out
s=open(sys.argv[1]).read()
s=re.sub(r'^def M\(.*\n','',s,flags=re.M)
res='';i=0
while True:
    j=s.find('| M(',i)
    if j<0: res+=s[i:];break
    res+=s[i:j];k=j+4;d=1
    while d: 
        if s[k]=='(':d+=1
        if s[k]==')':d-=1
        k+=1
    a=split(s[j+4:k-1]);r=a[2] if len(a)>2 else '0.6';m=a[3] if len(a)>3 else '0.0'
    res+=f'| mat({a[0]}, color={a[1]}, roughness={r}, metallic={m})';i=k
open(sys.argv[1],'w').write(res)
