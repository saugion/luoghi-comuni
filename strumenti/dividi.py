# One-off migration: cuts the generated index.html into one file per part, at its own section headings.
# Order is kept and nothing is rewritten, so joining the files gives back the same page byte for byte.
import os,sys,shutil
R=os.path.dirname(os.path.abspath(__file__))+'/..'
s=open(R+'/index.html',encoding='utf-8',newline='').read()
EQ='// ================= ';DASH='// ---------- '
CUTS=[(EQ+'options','motore/01-opzioni'),(EQ+'wall textures','motore/02-grafica-2d'),(EQ+'cities','citta/napoli/01-dati'),
(EQ+'Milano','citta/milano/01-dati'),('// voices:','motore/03-voci'),(EQ+'Roma','citta/roma/01-dati'),(EQ+'Palermo','citta/palermo/01-dati'),
(EQ+'Venezia','citta/venezia/01-dati'),(EQ+'game state','motore/04-stato-audio-input'),(EQ+'game logic','motore/05-logica'),
(EQ+'3D renderer','motore/06-render-base'),(DASH+'Napoli in 3D','citta/napoli/02-3d'),(EQ+'detailed enemy','motore/07-nemici-3d'),
(DASH+'Milano: props','citta/milano/02-3d'),(DASH+'Roma: models','citta/roma/02-3d'),(DASH+'Palermo: models','citta/palermo/02-3d'),
(DASH+'Venezia: models','citta/venezia/02-3d'),(EQ+'loop','motore/08-ciclo'),(EQ+'v21: town plans','citta/piante/01-comune'),
(EQ+'v21: one architecture','motore/09-architetture'),(DASH+'Bologna: Rizzoli','citta/bologna/01-pianta'),(DASH+'Napoli: Quartieri','citta/napoli/03-pianta'),
(DASH+'Milano: the Duomo','citta/milano/03-pianta'),(DASH+'Roma: the Fori','citta/roma/03-pianta'),(DASH+'Palermo: the Cassaro','citta/palermo/03-pianta'),
(DASH+'Venezia: the reverse','citta/venezia/03-pianta'),('// ---- herring gull','motore/10-gabbiano-menu'),(EQ+'v22: graphics','motore/11-grafica'),
(EQ+'solid things','motore/12-collisioni'),(EQ+'a different game','motore/13-casualita'),(EQ+'loading','motore/14-caricamento'),
(EQ+'v23:','motore/15-ottimizzazione'),(EQ+'Cagliari','citta/cagliari/01-dati'),(DASH+'Cagliari: models','citta/cagliari/02-3d'),
(EQ+'Bologna: the drunk','citta/bologna/02-studenti-montagnola'),(EQ+'Firenze','citta/firenze/01-dati'),(DASH+'Firenze: models','citta/firenze/02-3d'),
(EQ+'Torino','citta/torino/01-dati'),(DASH+'Torino: models','citta/torino/02-3d'),(EQ+'Bari','citta/bari/01-dati'),(DASH+'Bari: models','citta/bari/02-3d'),
(EQ+'three difficulty','motore/16-difficolta'),(EQ+'extras and street','motore/17-passanti'),(EQ+'the gondolier','citta/venezia/04-gondoliere'),
(EQ+'scritte sui muri','motore/18-scritte-muri'),(EQ+'v26:','motore/19-grafica-2'),(EQ+'v27:','motore/20-monumenti'),(DASH+'Torino: menu','citta/torino/03-menu')]
pos=[];at=0
for head,name in CUTS:
    i=s.find('\n'+head,at)
    if i<0:sys.exit('manca il titolo: '+head)
    at=i+1;pos.append((at,name))
end=s.rindex('</script>')
parts=[(0,'pagina/inizio.html')]+[(p,n+'.js') for p,n in pos]+[(end,'pagina/fine.html')]
shutil.rmtree(R+'/src',ignore_errors=True)
for (a,n),(b,_) in zip(parts,parts[1:]+[(len(s),None)]):
    os.makedirs(os.path.dirname(f'{R}/src/{n}'),exist_ok=True)
    open(f'{R}/src/{n}','w',encoding='utf-8',newline='').write(s[a:b])
open(R+'/src/ordine.txt','w').write(''.join(n+'\n' for _,n in parts))
print(len(parts),'file')
