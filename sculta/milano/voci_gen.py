import subprocess,json,base64,re,os
A=open('/tmp/mi/partA.js').read()
def arr(name):
  m=re.search(name+r":\[(.*?)\],\n",A,re.S)
  items=re.findall(r"'((?:[^'\\]|\\.)*)'",m.group(1))
  return [i.replace("\\'","'") for i in items]
brag=sorted(set(arr('brag'))); zl=arr('zline'); chic=[c.replace('«','').replace('»','') for c in arr('chic')]
steal=['Fra, mi dai una cotoletta?','Fra, che guardi?']
print(len(brag),len(zl),len(chic))
def say(t): return t.replace('terún','terùn').replace('deal','dìil').replace('CC','ci ci').replace('CEO','si-ì-o').replace('crossfit','crossfìt').replace('call','col').replace('networking','nètuorchin').replace('startup','startàp').replace('brainstorming','brèinstorming').replace('asap','èi-sap').replace('Taac','Taaac').replace('Fashion week','Fèscion uìk').replace('round','raund').replace('Uè','Uè,')
V={'i':('mb-it3',150,30),'z':('mb-it3',200,75),'mo':('mb-it4',140,75)}
out={}
for who,lines in [('i',brag),('z',zl+steal),('mo',chic)]:
  v,s,p=V[who]
  for i,t in enumerate(lines):
    subprocess.run(['espeak-ng','-v',v,'-s',str(s),'-p',str(p),'-a','180','-w','x.wav',say(t)],check=True)
    flt='highpass=f=90,acompressor=threshold=-18dB:ratio=3,volume=1.6' if who!='i' else 'highpass=f=70,aecho=0.8:0.6:25:0.15,acompressor=threshold=-18dB:ratio=3,volume=1.6'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','x.wav','-af',flt,'-ac','1','-ar','22050','-b:a','40k','x.mp3'],check=True)
    out[t]=base64.b64encode(open('x.mp3','rb').read()).decode()
json.dump(out,open('/mnt/project-files/portici2026/models/voci.json','w'),ensure_ascii=False)
print(len(out),os.path.getsize('/mnt/project-files/portici2026/models/voci.json'))
