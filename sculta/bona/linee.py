# Spoken lines for Bologna (bo) and Napoli (na) in Portici 2026, keyed by city and enemy type.
# Caricature on purpose (Saul asked for it). Shown on screen as written; say() below only fixes how espeak reads them.
VL={
 'bo':{
  # m: monopattino ribelle with the LED face
  'm':["Sòccmel, at ò vést! Adès at tir sotta!",
       "Mo ciò, levati dal portico, burdèl!",
       "Bologna Città 30? Io vado a novanta, ciò!",
       "Am fè girèr i maròn, pistòla!",
       "Pista ciclabile? Mo va là, vado dove mi pare!",
       "Ciò, cinno, sposta i piedi che arrivo!",
       "Umarell, guarda bene come ti stiro!",
       "Mo dai, t'î pròpi un patàca!",
       "Mi lasciano in mezzo al portico e poi si lamentano, sòccia!",
       "Fuorisede! Torna a casa tua, ciò!"],
  # d: drone Ragù Express
  'd':["Consegna ragù! Firma qui, burdèl!",
       "Spaghetti alla bolognese? Sòccmel, adesso ti bombardo!",
       "Tagliatelle con la panna? Mo sei matto?",
       "Ragù in arrivo dall'alto, ciò!",
       "Il tortellino si mangia in brodo, pistòla!",
       "Il cantiere del tram finisce nel 2030. Tu finisci adesso!",
       "Ragù Express: tre ore di cottura, tre secondi per beccarti!",
       "Mo va là, che in Via Rizzoli comando io!"],
 },
 'na':{
  # s: scooter, three on board and no helmets
  's':["Uè uè uè! Scànsate, guagliò!",
       "'O casco? E che simme, scieme?",
       "Simme tre ncopp' 'o scooter, e allora?",
       "Jamme, jà! Mo' te mettimmo sotto!",
       "Semaforo rosso? Pe' nuie è nu cunziglio!",
       "Mannaggia 'a Maronna, lèvate 'a miezo!",
       "Statte zitto e scànsate, sfaccimma!",
       "Quatto scudetti! E tu chi si'?",
       "Contromano è cchiù veloce, 'o sanno tutte quante!"],
  # w: parcheggiatore abusivo
  'w':["Dottò, ddoje euro p' 'o parcheggio!",
       "Ccà 'o posto 'o guardo io, capito?",
       "Si nun paghe, 'a machina 'a truove senza rote!",
       "Dottò, nu cafè ce scappa?",
       "È festa: tre euro! Ma pe' te faccio cinche!",
       "Ccà nisciuno è fesso! Paga!",
       "Parcheggia, parcheggia! Vieni, vieni, gira tutto!",
       "Ma che vuò? Je so' 'o guardiano 'e Toledo!"],
  # r: drone dei botti
  'r':["Auguri! A Napule è sempe Capodanno!",
       "Arriva 'a palla 'e Maradona!",
       "Bum! E nun fa' 'o fesso!",
       "Tienete forte, mo' sparo 'a cipolla!",
       "Fujte, fujte! Sto' arrivanno!"],
 }}

# pronunciation fixes for espeak's Italian reader (display text stays as above)
FIX=[("Sòccmel","Sòcmel"),("at ò vést","a tò vèst"),("Adès","Adèss"),("at tir","a tìr"),("Am fè girèr","A mè fè girèr"),("tram finisce","tram, finisce"),("t'î pròpi","tì pròpi"),("burdèl","burdèll"),
     ("Città 30","Città trenta"),("2030","duemilatrenta"),("Umarell","Umarèll"),("Ragù Express","Ragù Èxpress"),("ciò","ciò"),
     ("'O casco","O casco"),("ncopp' 'o","ncòppo"),("Jamme, jà","Iàmme, ià"),("Mo' te","Mo te"),("Pe' nuie","Pe nuie"),("'a Maronna","a Marònna"),("'a miezo","a mièzo"),
     ("chi si'","chi sì"),("'o sanno","o sanno"),("ddoje","dòie"),("p' 'o","po"),("'o posto 'o","o pòsto o"),("'a machina 'a truove","a màchina a truòve"),
     ("Je so' 'o guardiano 'e","Ie so o guardiàno e"),("Napule","Nàpule"),("'a palla 'e","a palla e"),("fa' 'o","fà o"),("mo' sparo 'a","mo sparo a"),
     ("Fujte, fujte","Fuìte, fuìte"),("Sto' arrivanno","Sto arrivànno"),("cchiù","chiù"),("guagliò","guagliò"),("sfaccimma","sfaccìmma"),("cunziglio","cunzìglio"),
     ("Dottò","Dottò"),("Ccà","Cà"),("cafè","caffè")]
def say(t):
  for a,b in FIX:t=t.replace(a,b)
  return t
