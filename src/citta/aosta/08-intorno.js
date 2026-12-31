// What stands round the monuments, after the photographs and the aerial view: the grass island of the Arch with the
// road round it and the park behind, the lawns and low Roman walls of the theatre, the pits with their walkway rails
// at the Porta Praetoria.
import * as THREE from '../../../three/three.module.min.js';
import {box, cyl, sph} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';

export function intorno(put){
  const erba=std(0x587a38,.98),asfalto=std(0x45464a,.95),riga=std(0xe8e8e2,.8),cordolo=std(0xc4c0b6,.9),fiore=std(0xc8201c,.8),ghiaia=std(0xbdb6a6,.98),
    rudere=std(0x8f897c,.98),rudere2=std(0x77736a,.98),scavo=std(0x6a5c48,.98),ferro=std(0x5a5e62,.4,.7),tronco=std(0x4a3424,.95),
    chiome=[std(0x2f5a28,.95),std(0x3e6a2c,.95),std(0x507434,.95)],siepe=std(0x2e4e26,.98);
  const piano=(g,mat,x,y,z)=>{const m=new THREE.Mesh(g,mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;return put(m)};
  const quadro=(mat,x0,x1,z0,z1,y)=>piano(new THREE.PlaneGeometry(x1-x0,z1-z0),mat,(x0+x1)/2,y,(z0+z1)/2);

  // ---- the Arch of Augustus stands on an oval of grass, with the road all round
  const cx=51.8,cz=27,A=5.3,B=6.4,STRADA=2.1;
  const ovale=(a,b,buco)=>{const s=new THREE.Shape();s.absellipse(0,0,a,b,0,Math.PI*2);if(buco){const h=new THREE.Path();h.absellipse(0,0,buco[0],buco[1],0,Math.PI*2,true);s.holes.push(h)}return new THREE.ShapeGeometry(s,48)};
  piano(ovale(A+STRADA,B+STRADA,[A,B]),asfalto,cx,.012,cz);piano(ovale(A,B),erba,cx,.016,cz);
  piano(ovale(A+.16,B+.16,[A,B]),cordolo,cx,.02,cz);piano(ovale(A+STRADA,B+STRADA,[A+STRADA-.08,B+STRADA-.08]),riga,cx,.018,cz);
  for(let i=0;i<30;i++){const t=i/30*Math.PI*2,x=cx+(A+STRADA/2)*Math.cos(t),z=cz+(B+STRADA/2)*Math.sin(t),r=box(.5,.006,.08,riga,x,.02,z);r.rotation.y=-Math.atan2((B+STRADA/2)*Math.cos(t),-(A+STRADA/2)*Math.sin(t));put(r)}
  for(const x of[50.6,55.3])for(let i=0;i<44;i++){const z=25.7+(i%11)*.25,d=(i>>2)%4*.11;put(sph(.055,fiore,x+d,.06,z+(i%3)*.05))}

  // ---- the trees of the park, north of the square and behind the arch
  const albero=(x,z,k)=>{const h=2+(k%3)*.3;put(cyl(.16,.24,h,tronco,x,h/2,z,8));
    for(const [dx,dy,dz,r]of[[0,.9,0,1.25],[.7,.35,.3,.85],[-.65,.45,-.25,.9],[.1,1.9,-.1,.8],[-.2,.3,.65,.7]])put(sph(r*(.9+(k%4)*.07),chiome[(k+(r>1?0:1))%3],x+dx,h+dy,z+dz))};
  let k=0;for(let x=47.2;x<60;x+=2.5){albero(x,17.9,k++);albero(x+1.2,15.8,k++)}
  for(let z=20.4;z<35;z+=2.7)albero(60.9,z,k++);
  for(let x=46.1;x<60;x+=.52)put(box(.55,.42+(x*7%3)*.04,.34,siepe,x,.22,18.85));
  for(let z=19.2;z<35;z+=.52)put(box(.34,.42+(z*7%3)*.04,.55,siepe,60.15,.22,z));

  // ---- the Roman theatre: lawns, a gravel path and the low walls of the excavations
  quadro(erba,24,38,18.1,22,.012);quadro(erba,24,38,9,15.9,.012);quadro(ghiaia,29.2,30.8,18.1,22,.016);quadro(ghiaia,24,38,15,15.9,.016);
  const muretto=(x0,x1,z0,z1)=>{const lungo=x1-x0>z1-z0,n=Math.ceil((lungo?x1-x0:z1-z0)/.3);
    for(let i=0;i<n;i++){const h=.28+((i*7+Math.floor(x0))%5)*.07,u=(i+.5)/n;
      put(box(lungo?(x1-x0)/n*.96:x1-x0,h,lungo?z1-z0:(z1-z0)/n*.96,i%3?rudere:rudere2,lungo?x0+(x1-x0)*u:(x0+x1)/2,h/2,lungo?(z0+z1)/2:z0+(z1-z0)*u))}};
  for(const [x0,x1,z]of[[25,27,19.3],[33,35,19.3],[36,38,20.3]]){muretto(x0,x1,z,z+.4);muretto(x0,x0+.35,z+.4,z+.7)}
  // loose blocks on the grass
  for(let i=0;i<22;i++){const x=24.4+(i*5.3)%13.2,z=(i%2?18.4:10)+(i*1.7)%(i%2?3.2:5),s=.14+(i%4)*.05;if(x>29&&x<31)continue;const b=box(s*1.5,s,s,i%3?rudere:rudere2,x,s/2,z);b.rotation.y=i;put(b)}

  // ---- the Porta Praetoria: the excavation pits at both ends of the court, with the metal railing of the walkway
  for(const [z0,z1,orlo]of[[22.05,23.85,23.92],[30.15,31.95,30.08]]){quadro(scavo,32.05,36.95,z0,z1,.012);
    for(let i=0;i<26;i++){const s=.14+(i%3)*.07;put(box(s*1.6,s*(.6+i%2*.5),s,i%2?rudere:rudere2,32.3+(i*1.37)%4.4,s*.35,z0+.2+(i*.61)%(z1-z0-.4)))}
    for(let x=32.15;x<=36.9;x+=.59)put(cyl(.022,.022,.52,ferro,x,.26,orlo,6));
    for(const y of[.34,.53])put(box(4.8,.035,.035,ferro,34.5,y,orlo))}
}
