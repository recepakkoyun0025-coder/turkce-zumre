// Ada macerası: çocuk kahramanla 3B haritada gezer; okuduğu kelime, hece ve cümle görevi ilerletir. Silah, süre ve kaybetme yoktur.
import {TK,ufuk} from "./takip.js";
import {T,M,model,afis,yazi,golgecik,isin,parcacik,duvar,kahraman,goster as sahneGoster,birak,doku,tuval} from "./motor.js";
import {dunya,YAR,zeminDoku,TEMA} from "./harita.js";
import {KAH,binek} from "./oyuncu.js";
const YARI=[13,17,21,25,29,33,37],DURMAZ="el kol kulak diş göz kar su deniz ada bulut yağmur dağ et".split(" "),BUYUK="okul otel kale cami ev gemi tren uçak ağaç çadır roket araba fil zürafa balina".split(" "),VERILMEZ="deniz yatak ada çiçek bulut çadır ev bisiklet".split(" ");
const L=(c,o={})=>new T.MeshStandardMaterial({color:c,...o}),kt=(w,h,d,m)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m);e.castShadow=true;return e};
const UF={sehir:{renk:["#7d8ea3","#93a5b5"],h:18,kar:0},col:{ust:"#e08a4a",alt:"#ffe2b0",renk:["#c58a52","#d9a56c"],kar:0,h:26,bulut:.25},kar:{ust:"#6fa6d6",alt:"#eaf4fc",renk:["#9db4c9","#b9cbdb"],h:52,bulut:.7},uzay:{ust:"#0a0826",alt:"#3a2a78",gece:1,dag:0,bulut:.2},gece:{ust:"#0a1533",alt:"#2b3a66",gece:1,renk:["#25324f","#2f3f60"]}};
export function adaKur(A,Y){
const{$,D,R,RESIM,KEL,kar,bek,sec,biliyor,kelimeler,benzer,heceHavuz,yanlisHece,heceli,cumleli,cal,sus,bip,dogruSes,tik,duduk,cekme,secmeli,hangiSes,kaydet,goster,HAYVAN,efekt}=A;
let g=null;const uz=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const havuz=()=>kelimeler().filter(k=>!DURMAZ.includes(k.w)&&RESIM[k.w]);
function yer(r0,r1,ara=6){for(let d=0;d<500;d++){const a=Math.random()*7,r=Math.sqrt(Math.random()*(r1*r1-r0*r0)+r0*r0),p={x:Math.cos(a)*r,z:Math.sin(a)*r},k=ara*(1-d/600);if(uz(p,g.k)<Math.min(k,5)||g.d.engel.some(q=>uz(p,q)<q.r+1.6)||g.n.some(q=>uz(p,q)<k))continue;return p}return{x:(Math.random()-.5)*r1,z:(Math.random()-.5)*r1}}
const halka=(r,c)=>{const m=new T.Mesh(new T.RingGeometry(r*.84,r,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.9,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.07;return m};
const kaide=(r,c)=>{const o=new T.Group,a=new T.Mesh(new T.CylinderGeometry(r,r*1.12,.28,32),L("#fff"));a.position.y=.14;a.castShadow=a.receiveShadow=true;const b=new T.Mesh(new T.CylinderGeometry(r*.86,r*.86,.06,32),L(c,{emissive:c,emissiveIntensity:.35}));b.position.y=.3;o.add(a,b);return o};
function sandikYap(){const o=new T.Group,a=L("#b8702f"),b=L("#ffc928",{emissive:"#7a5600",emissiveIntensity:.4}),k=L("#8f5320");const t=kt(1.7,.85,1.1,a);t.position.y=.43;o.add(t);for(const x of[-.6,.6]){const e=kt(.16,.9,1.16,b);e.position.set(x,.45,0);o.add(e)}const kap=new T.Group;const u=new T.Mesh(new T.CylinderGeometry(.55,.55,1.7,16,1,false,0,Math.PI),k);u.rotation.z=Math.PI/2;u.castShadow=true;kap.add(u);u.position.set(0,0,.55);for(const x of[-.6,.6]){const e=new T.Mesh(new T.CylinderGeometry(.59,.59,.16,16,1,false,0,Math.PI),b);e.rotation.z=Math.PI/2;e.position.set(x,0,.55);kap.add(e)}kap.position.set(0,.86,-.55);o.add(kap);const q=kt(.34,.34,.12,b);q.position.set(0,.8,.58);o.add(q);o.kap=kap;o.scale.setScalar(1.15);return o}
function kapiYap(h,renk){const o=new T.Group,m=L(renk,{emissive:renk,emissiveIntensity:.25});for(const x of[-1.25,1.25]){const e=kt(.42,2.5,.42,m);e.position.set(x,1.25,0);o.add(e)}const y=new T.Mesh(new T.TorusGeometry(1.25,.21,10,24,Math.PI),m);y.position.y=2.5;y.castShadow=true;o.add(y);const p=new T.Mesh(new T.CircleGeometry(1.2,24),new T.MeshBasicMaterial({color:renk,transparent:true,opacity:.38,side:T.DoubleSide,depthWrite:false}));p.scale.y=1.45;p.position.y=1.9;o.add(p);const s=yazi(h,1.5);s.position.y=3.6;o.add(s);o.boya=c=>{m.color.set(c);m.emissive.set(c);p.material.color.set(c)};o.p=p;return o}
/* ---------- nesneler ---------- */
function nesne(n,r0=5){Object.assign(n,n.x===undefined?yer(r0,g.r-3.2):{});const o=n.o=new T.Group;
  if(n.tip==="yer"){const b=BUYUK.includes(n.w)?3.5:2.7;o.add(kaide(1.55,n.hay?"#ff86ad":"#4fc3ff"),n.s=afis(n.w,b));n.s.position.y=.34;n.b=b;n.u=2.9}
  else if(n.tip==="esya"){o.add(halka(.9,"#ffc928"),golgecik(.7),n.s=afis(n.w,1.55));n.s.position.y=.5;n.b=1.9;n.u=2.2}
  else if(n.tip==="kisi"){o.add(kaide(1.2,"#7ee36a"),n.s=afis(n.w,2.4));n.s.position.y=.34;n.b=2.6;n.u=2.6}
  else if(n.tip==="sandik"){o.add(n.m=sandikYap(),n.i=isin("#ffd23d",11,.8),halka(1.5,"#ffc928"));n.b=1.8;n.u=2.7}
  else if(n.tip==="kapi"){o.add(n.m=kapiYap(n.h,"#8b5cf0"));n.b=4;n.u=1.9}
  o.position.set(n.x,0,n.z);o.scale.setScalar(.01);n.dog=0;g.d.s.add(o);g.n.push(n);return n}
const sil=n=>{g.d.s.remove(n.o);g.n=g.n.filter(x=>x!==n)};
const adla=n=>{if(n.ad)return;n.ad=yazi(n.w,.85);n.ad.position.y=n.b+.5;n.o.add(n.ad)};
const HUD=(h,ses)=>{$("agorev").innerHTML=h;g.ses=ses;$("ases").hidden=!ses;g.ip=0};
const altin=n=>{g.altin+=n;$("ayil").textContent=g.altin;const e=$("ayb");e.classList.remove("hop");void e.offsetWidth;e.classList.add("hop")};
/* ---------- kurulum ---------- */
function kur(harita){const d=dunya(harita),k=new T.PerspectiveCamera(50,1,.1,400);
  g={d,s:d.s,k:{x:0,z:0,y:0,vy:0,yon:0,hiz:0},n:[],r:YARI[0],ry:YARI[0],t:0,in:1,tus:{},altin:0,dur:0,yan:0,kutu:[],para:[],zip:[],npc:[]};
  const o=g.o=binek(Y.secili("kah"),Y.secili("arac"));o.g.traverse(q=>{if(q.isSkinnedMesh)q.castShadow=true});d.s.add(o.g);g.gol=golgecik(.75);d.s.add(g.gol);g.hal=halka(.95,"#fff");d.s.add(g.hal);
  g.kapcik=o.k;const ps=g.ps=new T.Group,re=doku(256,8,(c,w,h)=>{for(let i=0;i<12;i++){c.fillStyle=i%2?"#fff":"#ff3d3d";c.fillRect(i*w/12,0,w/12+1,h)}}),kb=new T.Mesh(new T.SphereGeometry(2.3,24,10,0,7,0,1.25),new T.MeshStandardMaterial({map:re,side:T.DoubleSide}));kb.position.y=3.2;kb.scale.y=.8;kb.castShadow=true;ps.add(kb);const ip=[];for(let i=0;i<8;i++){const a=i*Math.PI/4;ip.push(0,1.7,0,Math.cos(a)*2.15,3.8,Math.sin(a)*2.15)}const ig=new T.BufferGeometry;ig.setAttribute("position",new T.Float32BufferAttribute(ip,3));ps.add(new T.LineSegments(ig,new T.LineBasicMaterial({color:"#fff"})));d.s.add(ps);
  g.p=parcacik(d.s);g.duv=duvar(d.s);g.ok3=(()=>{const o=new T.Group,m=new T.MeshBasicMaterial({color:"#ffc928",depthTest:false,transparent:true}),a=new T.Mesh(new T.ConeGeometry(.42,.9,4),m);a.rotation.x=Math.PI/2;a.position.z=2;a.renderOrder=9;o.add(a);o.visible=false;d.s.add(o);return o})();
  g.isaret=(()=>{const a=new T.Mesh(new T.ConeGeometry(.38,.7,4),new T.MeshStandardMaterial({color:"#ffc928",emissive:"#a87400"}));a.rotation.x=Math.PI;a.visible=false;d.s.add(a);return a})();
  for(let i=0;i<16;i++){const p=yer(4,40,2.2),m=model("crate_A_big",{h:1.15});m.position.set(p.x,0,p.z);m.rotation.y=Math.random()*3;d.s.add(m);g.kutu.push({...p,m})}
  for(let i=0;i<4;i++){const p=yer(7,36,6),o=new T.Group,a=new T.Mesh(new T.CylinderGeometry(1.15,1.3,.22,28),L("#2b3355")),b=new T.Mesh(new T.CylinderGeometry(.9,.9,.1,28),L("#ff5db1",{emissive:"#ff2d92",emissiveIntensity:.6}));a.position.y=.11;b.position.y=.26;a.receiveShadow=true;o.add(a,b);o.position.set(p.x,0,p.z);d.s.add(o);g.zip.push({...p,b})}
  const bos=KAH.filter(q=>q.id!==Y.secili("kah"));for(let i=0;i<3;i++){const p=yer(6,30,5),k=kahraman(bos[i%bos.length].id);k.g.position.set(p.x,0,p.z);k.g.scale.setScalar(.92);k.oyna("Idle");const s=golgecik(.6);k.g.add(s);d.s.add(k.g);g.npc.push({...p,k,a:Math.random()*7,t:1+Math.random()*3,yur:0})}
  altinSac(26);const kv=tuval(200,200,c=>c.drawImage(zeminDoku(TEMA[harita],400).image,0,0,200,200));g.mini=kv;
  g.gk=ufuk(d.s,UF[harita]||{});TK.ac();g.sahne={s:d.s,k,ton:.92,doy:1.3,adim,boy:a=>{k.fov=a<1?57:46;const h=2*Math.atan(Math.tan(k.fov*Math.PI/360)*a);g.uz=Math.max(13,Math.min(21,12.5/(2*Math.tan(h/2))))}};return g}
function altinSac(n){for(let i=0;i<n;i++){const p=yer(2,40,1.6);paraKoy(p.x,p.z)}}
function paraKoy(x,z,vy=0){const m=model("coin",{h:.85,golge:false});m.position.set(x,.35,z);g.d.s.add(m);g.para.push({x,z,y:.35,vy,m,t:0})}
/* ---------- her kare ---------- */
function adim(d){if(!g)return;const k=g.k,b=g;g.t+=d;const zt=g.d.t.ziplama||1;
  for(const f of g.d.canli)f(d,k.x,k.z);for(const y of g.d.yapi){const u=y.z-k.z,h=u>.5&&u<y.r+8.5&&Math.abs(y.x-k.x)<y.r+2.2?.12:1;y.m.scale.y+=(h-y.m.scale.y)*Math.min(1,d*7)} // kahramanın önünü kapatan yapı alçalır
g.d.isigi(k.x,k.z);g.p.adim(d);g.ry+=(g.r-g.ry)*Math.min(1,d*2);g.duv(d,g.ry);
  let dx=0,dz=0;if(g.j){dx=g.j.dx;dz=g.j.dy}for(const[q,x,y]of[["ArrowLeft",-1,0],["ArrowRight",1,0],["ArrowUp",0,-1],["ArrowDown",0,1]])if(g.tus[q]){dx+=x;dz+=y}
  g.tkKapa=g.in||g.son;[dx,dz]=TK.yon(g,dx,dz,d);const bs=Math.min(1,Math.hypot(dx,dz)),yur=bs>.15&&!g.dur;
  if(yur){const h=(g.in?4:g.o.a.h)*bs,a=Math.atan2(dx,dz);let q=a-k.yon;q=Math.atan2(Math.sin(q),Math.cos(q));k.yon+=q*Math.min(1,d*(g.o.arac?7:12));k.hiz+=(h-k.hiz)*Math.min(1,d*7)}else k.hiz*=Math.max(0,1-d*9);
  const yx=g.o.arac?Math.sin(k.yon):dx/(Math.hypot(dx,dz)||1),yz=g.o.arac?Math.cos(k.yon):dz/(Math.hypot(dx,dz)||1);if(yur||g.o.arac){k.x+=yx*k.hiz*d;k.z+=yz*k.hiz*d}
  for(const q of g.d.engel){const ex=k.x-q.x,ez=k.z-q.z,u=Math.hypot(ex,ez)||1,rr=q.r+.45;if(u<rr&&k.y<3){k.x=q.x+ex/u*rr;k.z=q.z+ez/u*rr}}
  {const u=Math.hypot(k.x,k.z);if(u>g.ry-.9){k.x*=(g.ry-.9)/u;k.z*=(g.ry-.9)/u}}
  if(g.in){k.y=Math.max(0,k.y-d*(k.y>4?7.4:4.6));g.ps.position.set(k.x,k.y,k.z);g.ps.rotation.z=Math.sin(g.t*1.6)*.08;if(k.y<=0){g.in=0;g.ps.visible=false;g.p.patla(k.x,.2,k.z,34,["#fff",g.d.t.yol[1]],4);efekt("f:land");if(!g.o.arac)g.o.k.oyna("Jump_Land",{bir:1});g.kil=.45;g.indi()}}
  else{k.vy-=24/zt/zt*d;k.y+=k.vy*d;if(k.y<=0){if(k.vy<-5){g.p.patla(k.x,.1,k.z,8,["#fff",g.d.t.yol[1]],2);efekt("f:land",.35)}k.y=0;k.vy=0}
   for(const q of g.zip){q.b.position.y=.26+Math.sin(g.t*5)*.05;if(k.y<.4&&k.vy<=0&&uz(q,k)<1.15){k.vy=14/zt;efekt("f:jump");g.p.patla(q.x,.4,q.z,16,["#ff5db1","#fff"],4)}}}
  g.kil=Math.max(0,(g.kil||0)-d);
  const o=g.o;o.g.position.set(k.x,k.y,k.z);o.g.rotation.y=k.yon;if(!o.arac&&!g.kil){if(g.in)o.k.oyna("Jump_Idle");else if(k.y>.25)o.k.oyna("Jump_Idle");else if(yur)o.k.oyna(k.hiz>3.4?"Running_A":"Walking_A",{hiz:k.hiz>3.4?1.15:1.2});else o.k.oyna("Idle")}if(o.arac){o.g.position.y+=yur&&!k.y?Math.abs(Math.sin(g.t*17))*.05:0;o.m.rotation.x=k.y>.3?-.18:0}o.k.adim(d);
  g.gol.position.set(k.x,.05,k.z);g.gol.scale.setScalar(Math.max(.35,1-k.y*.09)*(o.arac?1.7:1));g.hal.position.set(k.x,.07,k.z);g.hal.scale.setScalar(1+Math.sin(g.t*4)*.05+(o.arac?.6:0));
  if(yur&&!k.y&&!g.in){g.toz=(g.toz||0)-d;if(g.toz<0){g.toz=o.arac?.07:.2;g.p.patla(k.x-Math.sin(k.yon)*.6,.1,k.z-Math.cos(k.yon)*.6,2,["#fff",g.d.t.yol[1]],1.1)}}
  for(const q of g.kutu)if(!q.yok&&k.y<1.4&&!g.in&&uz(q,k)<1.15+(o.arac?.4:0)){q.yok=1;g.d.s.remove(q.m);g.p.patla(q.x,.6,q.z,22,["#b8702f","#e0a35c","#7a4a20"],6);efekt("f:break");for(let i=0;i<3;i++)paraKoy(q.x+(Math.random()-.5)*2.4,q.z+(Math.random()-.5)*2.4,4+Math.random()*3)}
  for(const q of g.para){q.t+=d;q.m.rotation.y+=d*3.2;if(q.vy||q.y>.35){q.vy-=16*d;q.y=Math.max(.35,q.y+q.vy*d);if(q.y===.35)q.vy=0}q.m.position.y=q.y;const u=uz(q,k);if(u<2.3&&q.t>.35&&!g.in){q.x+=(k.x-q.x)*Math.min(1,d*9);q.z+=(k.z-q.z)*Math.min(1,d*9);q.m.position.x=q.x;q.m.position.z=q.z;if(u<.75&&k.y<2.4){q.al=1;g.d.s.remove(q.m);altin(1);efekt("f:coin",.5);g.p.patla(q.x,.7,q.z,6,["#ffc928","#fff3b0"],3)}}}
  if(g.para.some(q=>q.al))g.para=g.para.filter(q=>!q.al);
  for(const q of g.npc){q.t-=d;const y=uz(q,k)<4.5;if(q.sev>0){q.sev-=d;q.k.oyna("Cheer")}else if(y){q.k.g.rotation.y=Math.atan2(k.x-q.x,k.z-q.z);q.k.oyna(q.sel?"Idle":"Use_Item");q.selt=(q.selt||0)+d;if(q.selt>1.6)q.sel=1}else{q.sel=0;q.selt=0;if(q.t<0){q.yur=!q.yur;q.t=2+Math.random()*3;q.a=Math.random()*7;if(Math.hypot(q.x,q.z)>28)q.a=Math.atan2(-q.x,-q.z)}if(q.yur){const nx=q.x+Math.sin(q.a)*1.9*d,nz=q.z+Math.cos(q.a)*1.9*d;if(g.d.engel.some(e=>Math.hypot(e.x-nx,e.z-nz)<e.r+.7)||Math.hypot(nx,nz)>38)q.a+=2.2;else{q.x=nx;q.z=nz}q.k.g.rotation.y=q.a;q.k.oyna("Walking_A")}else q.k.oyna("Idle")}q.k.g.position.set(q.x,0,q.z);if(uz(q,k)<26)q.k.adim(d)}
  let yk=null;for(const n of g.n){if(n.dog<1){n.dog=Math.min(1,n.dog+d*2.6);const e=n.dog;n.o.scale.setScalar(e<1?1+2.7*(e-1)**3+1.7*(e-1)**2:1)}if(n.tip==="esya")n.s.position.y=.55+Math.sin(g.t*3+n.x)*.14;if(n.tip==="kisi"||n.hay)n.s.position.y=.34+Math.abs(Math.sin(g.t*2.6+n.x))*.22;if(n.tip==="sandik"){n.m.kap.rotation.x+=((n.acik?-1.9:0)-n.m.kap.rotation.x)*Math.min(1,d*6);n.m.rotation.z=n.acik?0:Math.sin(g.t*14)*.03*Math.max(0,Math.sin(g.t*2));if(n.acik)n.i.material.opacity*=.95}if(n.tip==="kapi")n.m.p.material.opacity=.3+Math.sin(g.t*4+n.x)*.12;
   if(!g.dur&&!g.in&&n.etk&&!n.kap&&uz(n,k)<n.u&&(!yk||uz(n,k)<uz(yk,k)))yk=n}
  if(yk!==g.yakin){g.yakin=yk;const e=$("aetki");e.hidden=!yk;if(yk)e.innerHTML=`<span>${yk.etk}</span>`}g.isaret.visible=!!yk;if(yk){g.isaret.position.set(yk.x,yk.b+(yk.ad?1.9:1)+Math.sin(g.t*6)*.18,yk.z);g.isaret.rotation.y+=d*3}
  if(g.canta)g.canta.position.set(k.x,k.y+(o.arac?3.3:2.75)+Math.sin(g.t*4)*.08,k.z);
  g.ok3.visible=!!g.ok;if(g.ok){g.ok3.position.set(k.x,k.y+.5,k.z);g.ok3.rotation.y=Math.atan2(g.ok.x-k.x,g.ok.z-k.z);g.ok3.children[0].position.z=2+Math.sin(g.t*7)*.25}
  g.gk?.adim(d,g.sahne.k);if(!TK.kam(g,g.sahne.k,{x:k.x,y:k.y,z:k.z,yur,gor:o.g,engel:g.d.engel,boy:o.arac?1.35:1},d)){const c=g.sahne.k,u=g.uz*(1+k.hiz*(o.arac?.014:0))*(g.son?.7:1)+(g.in?k.y*.28:0),e=g.son?.45:.76,hx=k.x+(yur?Math.sin(k.yon)*.9:0),hz=k.z+(yur?Math.cos(k.yon)*.7:0);g.hx=(g.hx??hx)+(hx-(g.hx??hx))*Math.min(1,d*5);g.hz=(g.hz??hz)+(hz-(g.hz??hz))*Math.min(1,d*5);g.cu=(g.cu??u)+(u-(g.cu??u))*Math.min(1,d*3);g.ce=(g.ce??e)+(e-(g.ce??e))*Math.min(1,d*2.5);const y=k.y*.75+1.1;c.position.set(g.hx,y+Math.sin(g.ce)*g.cu,g.hz+Math.cos(g.ce)*g.cu);c.lookAt(g.hx,y,g.hz)}
  g.hm=(g.hm||0)-d;if(g.hm<0&&g===b){g.hm=.1;mini()}}
function mini(){const c=$("amini").getContext("2d"),W=200,q=v=>W/2+v/50*W/2;c.clearRect(0,0,W,W);c.save();c.beginPath();c.arc(100,100,96,0,7);c.clip();c.drawImage(g.mini,0,0);c.fillStyle="#cfe6ffb5";c.beginPath();c.rect(0,0,W,W);c.arc(100,100,g.ry*2,0,7,true);c.fill();c.strokeStyle="#fff";c.lineWidth=5;c.beginPath();c.arc(100,100,g.ry*2,0,7);c.stroke();for(const n of g.n){c.fillStyle=n.tip==="yer"?"#fff":n.tip==="sandik"?"#ffc928":n.tip==="kapi"?"#8b5cf0":"#7ee36a";c.strokeStyle="#1c2547";c.lineWidth=3;c.beginPath();c.arc(q(n.x),q(n.z),7,0,7);c.fill();c.stroke()}c.translate(q(g.k.x),q(g.k.z));c.rotate(-g.k.yon);c.fillStyle="#e5322b";c.strokeStyle="#fff";c.lineWidth=3;c.beginPath();c.moveTo(0,15);c.lineTo(-10,-10);c.lineTo(0,-5);c.lineTo(10,-10);c.closePath();c.fill();c.stroke();c.restore()}
/* ---------- görevler ---------- */
const bekle=f=>new Promise(r=>{g.etki=async n=>{if(await f(n))r(n)}});
const kutla=(n,h=6)=>{g.p.patla(n.x,1.4,n.z,46,undefined,h);dogruSes();for(const q of g.npc)if(uz(q,g.k)<16)q.sev=2.2;if(!g.o.arac&&!g.k.y){g.o.k.oyna("Cheer",{bir:1,hiz:1.2});g.kil=1.1}for(let i=0;i<4;i++)paraKoy(n.x+(Math.random()-.5)*3.4,n.z+1.6+Math.random()*1.6,5+Math.random()*3)};
async function yanlis(n,ses){if(n.w)adla(n);tik();efekt("f:impact",.35);g.yan++;if(g.yan>=2)g.ok=g.hedef;await cal(ses)}
async function git(k,hayvan){const h=havuz(),var_=new Set(g.n.map(n=>n.w)),ad=hayvan?h.filter(x=>x.w!==k.w&&HAYVAN.includes(x.w)&&!var_.has(x.w)):benzer(k,h.filter(x=>!var_.has(x.w)));
  const ns=kar([k,...kar(ad).slice(0,2)]).map(x=>nesne({tip:"yer",w:x.w,hay:hayvan,etk:hayvan?"Buldum!":"Burası!"}));g.hedef=ns.find(n=>n.w===k.w);g.yan=0;const x=[];
  HUD(`<div class="kelime">${heceli(k.w,k.h)}</div>`,()=>{g.ip=1;return[...k.h.flatMap(q=>["s:"+q,120]),"k:"+k.w]});A.sure();cal(hayvan?"u:a_son":"u:a_git");
  await bekle(async n=>{if(n.tip!=="yer")return;if(n===g.hedef){adla(n);return true}x.push([k.w,n.w]);n.etk="";await yanlis(n,"u:a_degil")});
  g.ok=null;kaydet({t:"k",s:k.w,x,o:x.length?0:1,i:g.ip});for(const n of ns)n.etk="";kutla(g.hedef);await cal("k:"+k.w)}
async function gecit(){const hv=[];for(const k of kelimeler())if(k.h.length>1)k.h.forEach((h,i)=>{if(D.net.includes(h)&&!hv.some(x=>x.h===h))hv.push({h,k,i})});const q=sec(hv,"s",1,x=>x.h)[0];if(!q)return;
  let o=null;for(let d=0;d<200&&!o;d++){const p=yer(4,g.r-6.5,5);if([-3.4,0,3.4].every(e=>!g.d.engel.some(z=>Math.hypot(z.x-p.x-e,z.z-p.z)<z.r+1.7)&&Math.hypot(p.x+e,p.z)<g.r-2))o=p}o=o||{x:0,z:-3};
  const ns=kar([q.h,...yanlisHece(q.h,q.k,q.i).slice(0,2)]).map((h,i)=>nesne({tip:"kapi",h,x:o.x+(i-1)*3.4,z:o.z,etk:"Geç"}));for(const n of ns)for(const e of g.kutu)if(!e.yok&&uz(e,n)<2){e.yok=1;g.d.s.remove(e.m)}
  const x=[];g.hedef=ns.find(n=>n.h===q.h);g.yan=0;HUD(`<div class="asoz">${R("_kulak")}<b>Kapı</b></div>`,()=>["s:"+q.h,250,"s:"+q.h]);A.sure();cal("u:a_gecit",200,"s:"+q.h,300,"s:"+q.h);
  await bekle(async n=>{if(n===g.hedef)return true;if(n.tip!=="kapi")return;x.push([q.h,n.h]);n.kap=1;n.m.boya("#9aa3b8");tik();efekt("f:impact",.35);g.yan++;if(g.yan>=2)g.ok=g.hedef;await cal("u:tekrar1","s:"+q.h)});
  g.ok=null;g.hedef.m.boya("#45c95a");kaydet({t:"s",s:q.h,x,o:x.length?0:1});ns.forEach(n=>n.etk="");kutla(g.hedef,8);g.k.vy=9;efekt("f:jump");await cal("s:"+q.h);await bek(500);ns.forEach(sil)}
async function sandik(tur){const s=nesne({tip:"sandik",etk:"Aç"},6),b=g;HUD(`<div class="asoz"><b>Sandığı bul</b></div>`,null);g.ok=s;cal("u:a_sandik");await bekle(n=>n===s);g.ok=null;s.etk="";const t=g.tur;g.dur=1;goster("oyun");A.yolCiz(g.top,g.is);
  if(tur==="hece"){const hv=heceHavuz();for(const h of sec(hv,"j",2)){await cekme([...h],"",0);if(!A.canli(t))return;await hangiSes(h,hv);if(!A.canli(t))return}}
  else{const p=kelimeler();for(const k of sec(p.filter(k=>k.h.length>1),"k",2,x=>x.w)){await cekme(k.h,"",0);if(!A.canli(t))return;let ip=0;const m=secmeli({ust:`<div class="soru"><div class="kelime">${heceli(k.w,k.h)}</div>${A.IPUCU}</div>`,dizi:kar([k,...benzer(k,p)]),dogru:k,html:x=>R(x.w),kayit:y=>({t:"k",s:k.w,x:y.map(c=>[k.w,c.w]),i:ip}),sonra:["k:"+k.w]});$("ipucu").onclick=()=>{ip=1;cal(...k.h.flatMap(h=>["s:"+h,150]))};await m;if(!A.canli(t))return}}
  if(g!==b)return;$("dinle").style.visibility="";goster("ada");g.dur=0;s.acik=1;await bek(350);if(g!==b)return;g.p.patla(s.x,1.2,s.z,60,["#ffc928","#fff3b0","#ff9d2e"],9);for(let i=0;i<10;i++)paraKoy(s.x+(Math.random()-.5)*4.5,s.z+(Math.random()-.5)*4.5,7+Math.random()*4);bip([660,0,.15],[880,.12,.15],[1100,.24,.3]);await bek(1100)}
async function cumle(){const c=sec(cumleHav(),"c",1,x=>x.c)[0];const m=kar([c.k,c.yk]).map(w=>nesne({tip:"kisi",w,etk:""})),e=kar([c.n,c.yn]).map(w=>nesne({tip:"esya",w,etk:"Al"}));
  const x=[];HUD(`<div class="cumle">${cumleli(c.c)}</div>`,()=>{g.ip=1;return["c:"+c.c]});A.sure();g.yan=0;g.hedef=e.find(n=>n.w===c.n);cal("u:a_cumle");
  await bekle(async n=>{if(n.tip!=="esya")return;if(n===g.hedef)return true;x.push([c.n,n.w]);n.etk="";await yanlis(n,"u:a_esya")});
  g.p.patla(g.hedef.x,1,g.hedef.z,24);sil(g.hedef);g.canta=afis(c.n,1.25);g.d.s.add(g.canta);g.ok=null;g.yan=0;g.hedef=m.find(n=>n.w===c.k);e.forEach(n=>n.etk="");m.forEach(n=>n.etk="Ver");dogruSes();cal("u:a_ver");
  await bekle(async n=>{if(n.tip!=="kisi")return;if(n===g.hedef)return true;x.push([c.k,n.w]);n.etk="";await yanlis(n,"u:a_esya")});
  g.d.s.remove(g.canta);g.canta=null;g.ok=null;m.forEach(n=>n.etk="");kaydet({t:"c",s:c.c,x,o:x.length?0:1,i:g.ip});kutla(g.hedef);await cal("c:"+c.c)}
const cumleHav=()=>D.cum.filter(x=>biliyor(x.c)&&!VERILMEZ.includes(x.n)&&!VERILMEZ.includes(x.yn));
/* ---------- akış ---------- */
const nokta=()=>$("anok").innerHTML=Array.from({length:g.top},(_,j)=>`<i class="${j<g.is?"d":j===g.is?"s":""}"></i>`).join("");
async function oyna(){const t=A.yeniTur();A.basla("ada");kur(Y.secili("harita"));g.tur=t;const b=g;g.k.y=30;
  const h=havuz(),hy=h.filter(x=>HAYVAN.includes(x.w)),ks=sec(h,"k",3,x=>x.w),kurt=hy.length?sec(hy,"k",1,x=>x.w)[0]:ks[2]||ks[0],gk=ks.filter(x=>x!==kurt);
  const S=[()=>git(gk[0]),()=>sandik("hece"),gecit,()=>git(gk[1]||gk[0]),()=>sandik("kelime"),...(cumleHav().length?[cumle]:[gecit]),()=>git(kurt,hy.length>0)];g.top=S.length;g.is=0;
  $("ayil").textContent=0;$("aetki").hidden=true;$("abaslik").textContent=TEMA[Y.secili("harita")].ad;HUD(`<div class="asoz"><b>${TEMA[Y.secili("harita")].ad}</b></div>`,null);nokta();document.body.dataset.uc="ada";goster("ada");const indi=new Promise(r=>g.indi=r);sahneGoster($("atuval"),g.sahne);g.mini&&mini();cal("u:a_bas");await indi;await bek(500);
  for(const[i,f]of S.entries()){if(g!==b||!A.canli(t))return;for(const n of[...g.n])if(n.tip==="esya"||n.tip==="kisi"||(n.tip==="sandik"&&n.acik)||(i>1&&n.tip==="yer"&&!n.ad))sil(n);if(g.para.length<14)altinSac(12);
    await f();if(g!==b||!A.canli(t))return;g.is=i+1;nokta();if(i<S.length-1){g.r=YARI[Math.min(i+1,YARI.length-1)];if(i===0)await cal("u:a_sis")}await bek(250)}
  if(g!==b||!A.canli(t))return;const yol=hy.length&&!A.yolcular().includes(kurt.w)?kurt.w:A.yeniYolcu();g.dur=1;g.son=1;g.k.yon=0;if(!g.o.arac){g.kil=99;g.o.k.oyna("Cheer")}for(const q of g.npc)q.sev=99;let n=0;const f=setInterval(()=>{if(g!==b||n++>9)return clearInterval(f);g.p.patla(g.k.x+(Math.random()-.5)*8,3+Math.random()*2,g.k.z+(Math.random()-.5)*5,26,undefined,7)},420);
  duduk();Y.odul("ada",yol,`${g.altin} altın topladın.`,"u:a_bitti",()=>{kapat();A.cik()})}
function kapat(){if(!g)return;const b=g;g=null;document.body.dataset.uc="";birak(b.sahne)}
/* ---------- kumanda ---------- */
{const C=$("atuval");let id=null;C.addEventListener("pointerdown",e=>{if(!g||id!==null||document.body.dataset.uc!=="ada")return;id=e.pointerId;try{C.setPointerCapture(id)}catch{}const b=C.getBoundingClientRect(),J=$("ajoy");g.j={x:e.clientX-b.left,y:e.clientY-b.top,dx:0,dy:0};J.style.left=g.j.x+"px";J.style.top=g.j.y+"px";J.style.bottom="auto";J.classList.add("ac")});C.addEventListener("pointermove",e=>{if(e.pointerId!==id||!g?.j)return;const b=C.getBoundingClientRect(),x=(e.clientX-b.left-g.j.x)/42,y=(e.clientY-b.top-g.j.y)/42,u=Math.max(1,Math.hypot(x,y));g.j.dx=x/u;g.j.dy=y/u;$("ajoy").firstElementChild.style.transform=`translate(${x/u*34}px,${y/u*34}px)`});const up=e=>{if(e.pointerId!==id)return;id=null;if(g)g.j=null;const J=$("ajoy");J.removeAttribute("style");J.classList.remove("ac");J.firstElementChild.style.transform=""};C.addEventListener("pointerup",up);C.addEventListener("pointercancel",up)}
const zipla=()=>{if(g&&!g.in&&!g.dur&&g.k.y<=.05){g.k.vy=9.2/(g.d.t.ziplama?1.12:1);efekt("f:jump",.6)}};$("azip").onpointerdown=zipla;
addEventListener("keydown",e=>{if(!g||$("ada").hidden)return;if(e.key.startsWith("Arrow")){g.tus[e.key]=1;e.preventDefault()}if(e.key===" "){e.preventDefault();zipla()}if(e.key==="Enter"&&g.yakin)$("aetki").click()});addEventListener("keyup",e=>g&&delete g.tus[e.key]);
$("aetki").onclick=async()=>{const n=g?.yakin;if(!n||g.mesgul||!g.etki)return;const b=g;g.mesgul=1;try{await g.etki(n)}finally{b.mesgul=0}};
return{oyna,kapat,ses:()=>g?.ses&&cal(...g.ses()),durum:()=>g}}
