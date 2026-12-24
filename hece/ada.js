// Ada macerası: çocuk kaşifle haritada gezer; okuduğu kelime, hece ve cümle görevi ilerletir. Silah, süre ve kaybetme yoktur.
window.ADA=A=>{
const{$,D,R,RESIM,KEL,kel,kar,kac,bek,sec,biliyor,kelimeler,benzer,heceHavuz,yanlisHece,heceli,cumleli,cal,sus,bip,dogruSes,tik,duduk,cekme,secmeli,hangiSes,kaydet,goster,HAYVAN}=A;
const DUNYA=2400,M=1200,YARI=[430,520,610,700,780,850,910,950],DURMAZ="el kol kulak diş göz kar su deniz ada bulut yağmur dağ et".split(" "),BUYUK="okul otel kale cami ev gemi tren uçak ağaç çadır roket araba fil zürafa balina".split(" ");
const VERILMEZ="deniz yatak ada çiçek bulut çadır ev bisiklet".split(" ");
const ESYA=[ // tamamlanan macera sayısına göre açılır
 {id:"kirmizi",ad:"Kırmızı kask",tur:"giysi",n:0,k:["#e5322b","#1456c4","#8a5a2b"]},{id:"yaya",ad:"Yürüyüş",tur:"arac",n:0,h:1},
 {id:"kaykay",ad:"Kaykay",tur:"arac",n:1,h:1.3},{id:"orman",ad:"Orman kaşifi",tur:"giysi",n:2,k:["#4d7c2f","#7a9b3d","#5b3d1f"]},{id:"bisiklet",ad:"Bisiklet",tur:"arac",n:3,h:1.5},
 {id:"gece",ad:"Gece kaşifi",tur:"giysi",n:4,k:["#2b3355","#3d4872","#ffc928"]},{id:"araba",ad:"Araba",tur:"arac",n:5,h:1.75},{id:"altin",ad:"Altın kask",tur:"giysi",n:7,k:["#ffc928","#e5322b","#1456c4"]},{id:"jet",ad:"Roket çantası",tur:"arac",n:9,h:2}];
const biten=()=>A.liste().filter(o=>o.oy?.includes("ada")).length,acikMi=e=>biten()>=e.n;
const giyili=t=>{const a=ESYA.filter(e=>e.tur===t&&acikMi(e)),s=A.ayar()[t];return a.find(e=>e.id===s)||a.at(-1)};
const tuval=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"));return c};
const res={};async function yukle(k){if(res[k]||!RESIM[k])return;const i=new Image;i.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="192" height="192" viewBox="0 0 32 32">${RESIM[k]}</svg>`);try{await i.decode();res[k]=tuval(192,192,c=>c.drawImage(i,0,0,192,192))}catch{}}
const agac=[["#2f8f4c","#43ab5c"],["#3a9a3f","#5abf4f"],["#1f7a55","#36a071"]].map(([a,b])=>tuval(140,180,c=>{c.fillStyle="#0002";c.beginPath();c.ellipse(70,166,42,12,0,0,7);c.fill();c.fillStyle="#7a4a26";c.fillRect(62,120,16,46);for(const[y,w]of[[132,58],[96,48],[62,36]]){c.fillStyle=a;c.beginPath();c.moveTo(70,y-62);c.lineTo(70+w,y);c.quadraticCurveTo(70,y+14,70-w,y);c.fill();c.fillStyle=b;c.beginPath();c.moveTo(70,y-62);c.lineTo(70,y+6);c.quadraticCurveTo(70-w/2,y+5,70-w,y);c.fill()}}));
const palmiye=tuval(160,180,c=>{c.fillStyle="#0002";c.beginPath();c.ellipse(80,168,34,9,0,0,7);c.fill();c.strokeStyle="#9a6a38";c.lineWidth=13;c.lineCap="round";c.beginPath();c.moveTo(80,166);c.quadraticCurveTo(70,110,88,62);c.stroke();for(let i=0;i<7;i++){const a=-Math.PI*(i/6);c.strokeStyle=i%2?"#36a04a":"#56bf55";c.lineWidth=13;c.beginPath();c.moveTo(88,62);c.quadraticCurveTo(88+Math.cos(a)*44,62+Math.sin(a)*46-16,88+Math.cos(a)*66,62+Math.sin(a)*34+18);c.stroke()}c.fillStyle="#7a4a26";c.beginPath();c.arc(82,70,7,0,7);c.arc(95,72,7,0,7);c.fill()});
const kaya=tuval(90,70,c=>{c.fillStyle="#0002";c.beginPath();c.ellipse(45,60,40,9,0,0,7);c.fill();c.fillStyle="#8b93a8";c.beginPath();c.moveTo(6,58);c.quadraticCurveTo(8,24,34,14);c.quadraticCurveTo(66,4,84,58);c.fill();c.fillStyle="#aeb6c8";c.beginPath();c.moveTo(12,48);c.quadraticCurveTo(18,24,36,17);c.quadraticCurveTo(54,16,46,34);c.fill()});
const calilik=tuval(90,60,c=>{c.fillStyle="#0002";c.beginPath();c.ellipse(45,52,40,8,0,0,7);c.fill();c.fillStyle="#3fa345";for(const[x,y,r]of[[24,38,18],[46,28,23],[68,38,18]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillStyle="#6cc95a";for(const[x,y,r]of[[20,31,9],[42,19,12],[64,31,9]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}});
const sandikR=ac=>tuval(120,110,c=>{c.fillStyle="#0002";c.beginPath();c.ellipse(60,98,52,10,0,0,7);c.fill();c.fillStyle="#a5642c";c.fillRect(14,50,92,46);c.fillStyle="#8a4f20";c.fillRect(14,80,92,16);if(ac){c.fillStyle="#ffe98a";c.fillRect(20,38,80,16);c.fillStyle="#c27a38";c.fillRect(14,8,92,24)}else{c.fillStyle="#c27a38";c.beginPath();c.moveTo(14,52);c.lineTo(14,38);c.quadraticCurveTo(16,18,36,18);c.lineTo(84,18);c.quadraticCurveTo(104,18,106,38);c.lineTo(106,52);c.fill()}c.fillStyle="#ffc928";c.fillRect(28,ac?50:18,9,ac?46:78);c.fillRect(83,ac?50:18,9,ac?46:78);c.fillRect(50,46,20,20);c.fillStyle="#8a4f20";c.beginPath();c.arc(60,55,4,0,7);c.fill()});
const SAN=[sandikR(0),sandikR(1)];
const kiyi=(a,r)=>r*(1+.05*Math.sin(a*3+1)+.035*Math.sin(a*5+.5)+.02*Math.sin(a*9));
let zemin,GOL=[],sus_=[];
function dunya(){if(zemin)return;
  GOL=[{x:1560,y:900,r:120},{x:760,y:1530,r:140},{x:1480,y:1700,r:95}];
  zemin=tuval(1200,1200,c=>{c.scale(.5,.5);const bl=(r,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,q=kiyi(a,r);c.lineTo(M+Math.cos(a)*q,M+Math.sin(a)*q)}c.fill()};
   c.fillStyle="#1f9fdc";c.fillRect(0,0,DUNYA,DUNYA);bl(1150,"#4fc3ea");bl(1105,"#c9f1f5");bl(1080,"#ffe3a0");bl(1000,"#8fd45f");bl(960,"#7bc950");
   for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(i/70)*900;c.fillStyle=i%2?"#8ad65c":"#6fbe48";c.beginPath();c.ellipse(M+Math.cos(a)*r,M+Math.sin(a)*r,60+i%5*18,34+i%4*10,a,0,7);c.fill()}
   c.lineCap="round";for(const[w,f]of[[62,"#d9b36a"],[46,"#f0d190"]]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(500,900);c.bezierCurveTo(850,1150,1000,1050,1200,1200);c.bezierCurveTo(1400,1350,1650,1200,1950,1400);c.moveTo(1200,1200);c.bezierCurveTo(1100,1500,1250,1700,1150,2000);c.moveTo(1200,1200);c.bezierCurveTo(1300,950,1100,700,1300,420);c.stroke()}
   for(const g of GOL){c.fillStyle="#ffe3a0";c.beginPath();c.ellipse(g.x,g.y,g.r+16,g.r*.8+16,0,0,7);c.fill();c.fillStyle="#35b6e6";c.beginPath();c.ellipse(g.x,g.y,g.r,g.r*.8,0,0,7);c.fill();c.fillStyle="#7fd6f2";c.beginPath();c.ellipse(g.x-g.r*.3,g.y-g.r*.25,g.r*.35,g.r*.12,0,0,7);c.fill()}
   for(let i=0;i<260;i++){const a=i*2.399,r=Math.sqrt(i/260)*930;c.fillStyle=["#fff","#ffe14d","#ff9ac0"][i%3];c.beginPath();c.arc(M+Math.cos(a)*r+i%7*5,M+Math.sin(a)*r,5,0,7);c.fill()}});
  for(let i=0;i<120;i++){const a=i*2.399+.7,r=140+Math.sqrt(i/120)*890,x=M+Math.cos(a)*r,y=M+Math.sin(a)*r;if(GOL.some(g=>Math.hypot(g.x-x,g.y-y)<g.r+50))continue;sus_.push({x,y,s:r>960?palmiye:i%6===0?kaya:i%4===0?calilik:agac[i%3],w:r>960?120:i%6===0?62:i%4===0?66:92+i%3*12})}}

let g=null; // oyun durumu
const uz=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function yer(r0,r1,ara=170){for(let d=0;d<400;d++){const a=Math.random()*7,r=r0+Math.random()*(r1-r0),p={x:M+Math.cos(a)*r,y:M+Math.sin(a)*r},k=ara*(1-d/500);if(uz(p,g.k)<k+20||GOL.some(q=>uz(p,q)<q.r+80)||g.n.some(q=>uz(p,q)<k))continue;return p}return{x:M+(Math.random()-.5)*r1,y:M+(Math.random()-.5)*r1}}
const ekle=(n,r0=90)=>{Object.assign(n,yer(r0,g.r-90));g.n.push(n);sus_.forEach(s=>{if(uz(s,n)<95)s.gizli=g.id});return n};
const HUD=(h,ses,i=0)=>{$("agorev").innerHTML=h;g.ses=ses;$("ases").hidden=!ses;g.ip=0;g.ipsay=i};
const puf=(x,y,r=["#ffc928","#fff","#ff86ad"])=>{for(let i=0;i<22;i++){const a=Math.random()*7,v=60+Math.random()*160;g.p.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:.9,c:r[i%r.length]})}};

/* ---------- çizim ---------- */
function kasif(c,x,y,o,zip=0){const[kask,ust,canta]=giyili("giysi").k,ar=giyili("arac").id,yur=o.yur,s=Math.sin(o.adim)*(yur?1:0),f=o.yon;c.save();c.translate(x,y);
  c.fillStyle="#0003";c.beginPath();c.ellipse(0,2,24*(1-zip*.4),8*(1-zip*.4),0,0,7);c.fill();c.translate(0,-zip*330);c.scale(f,1);
  let k=0;if(ar==="araba"&&!zip){if(res.araba)k=-8}else if(ar==="bisiklet"&&!zip){res.bisiklet&&c.drawImage(res.bisiklet,-36,-60,72,72);k=-20}else if(ar==="kaykay"&&!zip){c.fillStyle="#2b3355";c.beginPath();c.arc(-15,-3,5,0,7);c.arc(15,-3,5,0,7);c.fill();c.strokeStyle="#ff8f3d";c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(-26,-14);c.lineTo(-19,-10);c.lineTo(19,-10);c.lineTo(26,-14);c.stroke();k=-11}
  else if(ar==="jet"&&!zip){k=-16-Math.abs(Math.sin(o.t*4))*4;c.fillStyle="#ff8f3d";c.beginPath();c.moveTo(-26,k-24);c.lineTo(-14,k-24);c.lineTo(-20,k-2+Math.random()*10);c.fill()}
  c.translate(0,k);const by=yur&&k===0?Math.abs(Math.cos(o.adim))*3:0;
  c.lineCap="round";c.strokeStyle="#33406b";c.lineWidth=10;if(!(ar==="araba"&&!zip)){const b=k&&ar!=="jet"?0:s*9;c.beginPath();c.moveTo(-6,-20-by);c.lineTo(-6+b,-4);c.moveTo(6,-20-by);c.lineTo(6-b,-4);c.stroke()}
  c.translate(0,-by);c.fillStyle=ar==="jet"?"#c9d0e4":canta;c.beginPath();c.roundRect(-27,-50,18,28,7);c.fill();c.fillStyle=ust;c.beginPath();c.roundRect(-15,-50,30,33,10);c.fill();c.strokeStyle="#f2c29a";c.lineWidth=8;c.beginPath();if(zip){c.moveTo(-13,-44);c.lineTo(-20,-74);c.moveTo(13,-44);c.lineTo(20,-74)}else{c.moveTo(4,-42);c.lineTo(12+s*6,-26)}c.stroke();
  c.fillStyle="#f7cda8";c.beginPath();c.arc(2,-65,19,0,7);c.fill();c.fillStyle=kask;c.beginPath();c.arc(0,-69,21,Math.PI,0);c.lineTo(25,-66);c.quadraticCurveTo(26,-61,18,-62);c.lineTo(-21,-62);c.fill();c.fillStyle="#fff6";c.beginPath();c.ellipse(-6,-81,7,4,-.5,0,7);c.fill();
  c.fillStyle="#1c2547";c.beginPath();c.arc(7,-60,2.7,0,7);c.arc(15,-60,2.7,0,7);c.fill();c.strokeStyle="#1c2547";c.lineWidth=2;c.beginPath();c.arc(11,-55,4,.3,2.6);c.stroke();
  if(ar==="araba"&&!zip&&res.araba){c.translate(0,by-k);c.scale(-1,1);c.drawImage(res.araba,-48,-66,96,96)}
  c.restore();
  if(zip){c.save();c.translate(x,y-zip*330);c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();for(const q of[-70,-25,25,70]){c.moveTo(q,-160);c.lineTo(q>0?20:-20,-74)}c.stroke();for(let i=0;i<6;i++){c.fillStyle=i%2?"#fff":"#e5322b";c.beginPath();c.moveTo(0,-232);c.quadraticCurveTo(-80+i*32-(3-i)*8,-228,-80+i*26.7,-158);c.quadraticCurveTo(-67+i*26.7,-172,-53.3+i*26.7,-158);c.quadraticCurveTo(-80+(i+1)*32-(2-i)*8,-228,0,-232);c.fill()}c.restore()}}
const yazi=(c,t,x,y,b=30,f="#1c2547")=>{c.font=`700 ${b}px Andika,sans-serif`;c.textAlign="center";c.textBaseline="middle";const w=c.measureText(t).width+26;c.fillStyle="#fff";c.beginPath();c.roundRect(x-w/2,y-b*.75,w,b*1.5,12);c.fill();c.fillStyle=f;c.fillText(t,x,y+1)};
function nesne(c,n){const t=g.t;c.fillStyle="#0002";if(n.tip==="yer"||n.tip==="esya"||n.tip==="kisi"){const im=res[n.w],w=n.b;if(n.tip==="yer"){c.fillStyle="#fff8";c.beginPath();c.ellipse(n.x,n.y,w*.62,w*.24,0,0,7);c.fill()}else{c.beginPath();c.ellipse(n.x,n.y,w*.4,w*.13,0,0,7);c.fill()}
    const y=n.tip==="esya"?Math.sin(t*3+n.x)*5-6:n.tip==="kisi"?Math.abs(Math.sin(t*2.5+n.x))*-4:0;im&&c.drawImage(im,n.x-w/2,n.y-w*.93+y,w,w);if(n.ad)yazi(c,n.w,n.x,n.y-w-20,24)}
  else if(n.tip==="sandik")c.drawImage(SAN[n.acik?1:0],n.x-42,n.y-74+(n.acik?0:Math.max(0,Math.sin(t*5))*-5),84,77);
  else if(n.tip==="kapi"){c.fillStyle="#0002";c.beginPath();c.ellipse(n.x,n.y,54,11,0,0,7);c.fill();const f=n.y_?"#aeb6c8":n.ok?"#58b947":"#8b5cf0";c.strokeStyle=f;c.lineWidth=15;c.beginPath();c.moveTo(n.x-43,n.y);c.lineTo(n.x-43,n.y-68);c.arc(n.x,n.y-68,43,Math.PI,0);c.lineTo(n.x+43,n.y);c.stroke();c.fillStyle=n.ok?"#d9f7c8":n.y_?"#dfe3ee":"#efe7ff";c.fillRect(n.x-36,n.y-68,72,68);yazi(c,n.h,n.x,n.y-116,38)}
  else if(n.tip==="yildiz"){const w=30+Math.sin(t*4+n.x)*4;res["yıldız"]&&c.drawImage(res["yıldız"],n.x-w/2,n.y-w,w,w)}}
function ciz(){const C=g.C,c=g.c,W=C.width,H=C.height,s=g.s;c.setTransform(1,0,0,1,0,0);c.fillStyle="#1f9fdc";c.fillRect(0,0,W,H);
  const kx=g.k.x,ky=g.k.y-50-g.zip*150;c.setTransform(s,0,0,s,W/2-kx*s,H/2-ky*s+20*s);const x0=kx-W/2/s-90,x1=kx+W/2/s+90,y0=ky-H/2/s-60,y1=ky+H/2/s+190;
  c.drawImage(zemin,0,0,DUNYA,DUNYA);const hepsi=[];
  for(const n of sus_)if(n.gizli!==g.id&&n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1)hepsi.push([n.y,0,n]);for(const n of g.n)if(n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1)hepsi.push([n.y,1,n]);hepsi.push([g.k.y,2]);hepsi.sort((a,b)=>a[0]-b[0]);
  for(const[,t,n]of hepsi)if(t===0){const h=n.w*n.s.height/n.s.width;if(n.y>g.k.y&&n.y-h<g.k.y&&Math.abs(n.x-g.k.x)<n.w*.6)c.globalAlpha=.45;c.drawImage(n.s,n.x-n.w/2,n.y-h*.93,n.w,h);c.globalAlpha=1}else if(t===1)nesne(c,n);else kasif(c,g.k.x,g.k.y,g.k,g.zip);
  if(g.yakin&&!g.dur){const y=g.yakin.y-(g.yakin.b||110)-34+Math.sin(g.t*6)*6;c.fillStyle="#ffc928";c.strokeStyle="#1c2547";c.lineWidth=4;c.beginPath();c.moveTo(g.yakin.x-17,y-20);c.lineTo(g.yakin.x+17,y-20);c.lineTo(g.yakin.x,y+4);c.closePath();c.stroke();c.fill()}
  for(const p of g.p){c.globalAlpha=Math.min(1,p.t*2);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,6,0,7);c.fill()}c.globalAlpha=1;
  if(g.canta&&res[g.canta])c.drawImage(res[g.canta],g.k.x-22,g.k.y-142,44,44);
  // sis: bölge görev bittikçe büyür
  c.fillStyle="#dcecffd9";c.beginPath();c.rect(x0-300,y0-300,x1-x0+600,y1-y0+600);c.arc(M,M,g.ry,0,Math.PI*2,true);c.fill();c.strokeStyle="#fff";c.lineWidth=9;c.setLineDash([26,18]);c.lineDashOffset=-g.t*20;c.beginPath();c.arc(M,M,g.ry,0,7);c.stroke();c.setLineDash([]);
  if(g.ok){const a=Math.atan2(g.ok.y-g.k.y,g.ok.x-g.k.x);c.save();c.translate(g.k.x+Math.cos(a)*78,g.k.y-34+Math.sin(a)*78);c.rotate(a);c.fillStyle="#ffc928";c.strokeStyle="#1c2547";c.lineWidth=4;c.beginPath();c.moveTo(20,0);c.lineTo(-12,-16);c.lineTo(-5,0);c.lineTo(-12,16);c.closePath();c.stroke();c.fill();c.restore()}
  // küçük harita ve kumanda
  const d=g.d;c.setTransform(d,0,0,d,0,0);const w=W/d,h=H/d,R0=48,mx=w-R0-14,my=R0+112;c.save();c.beginPath();c.arc(mx,my,R0,0,7);c.fillStyle="#fff";c.fill();c.beginPath();c.arc(mx,my,R0-4,0,7);c.clip();c.drawImage(zemin,mx-R0,my-R0,R0*2,R0*2);const q=v=>(v-M)/M*R0;c.fillStyle="#dcecffb0";c.beginPath();c.rect(mx-R0,my-R0,R0*2,R0*2);c.arc(mx,my,g.ry/M*R0,0,7,true);c.fill();for(const n of g.n)if(n.tip!=="yildiz"){c.fillStyle=n.tip==="yer"?"#fff":n.tip==="sandik"?"#ffc928":"#8b5cf0";c.strokeStyle="#1c2547";c.lineWidth=1.2;c.beginPath();c.arc(mx+q(n.x),my+q(n.y),3,0,7);c.fill();c.stroke()}c.fillStyle="#e5322b";c.beginPath();c.arc(mx+q(g.k.x),my+q(g.k.y),4.5,0,7);c.fill();c.restore();
  const J=g.j||{x:78,y:h-88,dx:0,dy:0};if(!g.zip&&!g.dur){c.fillStyle=g.j?"#fff7":"#fff5";c.beginPath();c.arc(J.x,J.y,52,0,7);c.fill();c.fillStyle="#fffd";c.beginPath();c.arc(J.x+J.dx*34,J.y+J.dy*34,25,0,7);c.fill()}}

/* ---------- hareket ---------- */
function adim(dt){g.t+=dt;g.k.t=g.t;g.ry+=(g.r-g.ry)*Math.min(1,dt*2.5);for(const p of g.p){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt}g.p=g.p.filter(p=>p.t>0);
  if(g.zip>0){g.zip=Math.max(0,g.zip-dt/2.8);g.k.x=M+Math.sin(g.zip*7)*70*g.zip;if(!g.zip){puf(g.k.x,g.k.y,["#fff","#f0d190"]);tik();g.indi()}return}
  let dx=0,dy=0;if(g.j){dx=g.j.dx;dy=g.j.dy}for(const[k,x,y]of[["ArrowLeft",-1,0],["ArrowRight",1,0],["ArrowUp",0,-1],["ArrowDown",0,1]])if(g.tus[k]){dx+=x;dy+=y}
  const b=Math.hypot(dx,dy);g.k.yur=b>.15&&!g.dur;if(g.k.yur){const v=205*giyili("arac").h*Math.min(1,b)*dt;g.k.x+=dx/b*v;g.k.y+=dy/b*v;g.k.adim+=dt*11;if(Math.abs(dx)>.15)g.k.yon=dx<0?-1:1;
    for(const q of GOL){const ex=g.k.x-q.x,ey=(g.k.y-q.y)/.8,u=Math.hypot(ex,ey)||1;if(u<q.r+12){g.k.x=q.x+ex/u*(q.r+12);g.k.y=q.y+ey/u*(q.r+12)*.8}}
    const u=Math.hypot(g.k.x-M,g.k.y-M);if(u>g.ry-26){g.k.x=M+(g.k.x-M)/u*(g.ry-26);g.k.y=M+(g.k.y-M)/u*(g.ry-26)}}
  for(const n of g.n)if(n.tip==="yildiz"&&uz(n,g.k)<44){n.sil=1;g.yildiz++;$("ayil").textContent=g.yildiz;puf(n.x,n.y-15,["#ffc928"]);bip([880,0,.1,.06],[1320,.07,.15,.06])}g.n=g.n.filter(n=>!n.sil);
  let y=null;if(!g.dur)for(const n of g.n)if(n.etk&&!n.y_&&uz(n,g.k)<(n.b?Math.max(74,n.b*.6):70)&&(!y||uz(n,g.k)<uz(y,g.k)))y=n;if(y!==g.yakin){g.yakin=y;const e=$("aetki");e.hidden=!y;if(y)e.innerHTML=`<span>${y.etk}</span>`}}
const bekle=f=>new Promise(r=>{g.etki=async n=>{if(await f(n))r(n)}});
async function dongu(){const b=g;let s=performance.now();const f=z=>{if(g!==b||!A.canli(b.tur))return;const dt=Math.min(.05,(z-s)/1000);s=z;if(!$("ada").hidden){adim(dt);if(g===b)ciz()}requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- görevler ---------- */
const havuz=()=>kelimeler().filter(k=>!DURMAZ.includes(k.w)&&RESIM[k.w]);
const boy=w=>BUYUK.includes(w)?138:96;
const yer_=async(w,tip="yer",b=boy(w))=>{await yukle(w);return ekle({tip,w,b,etk:tip==="yer"?"Burası!":tip==="esya"?"Al":"Ver"},120)};
async function yanlis(n,ses){n.ad=1;tik();g.yan++;if(g.yan>=2)g.ok=g.hedef;await cal(ses)}
async function git(k,hayvan){const h=havuz(),var_=new Set(g.n.map(n=>n.w)),ad=hayvan?h.filter(x=>x.w!==k.w&&HAYVAN.includes(x.w)&&!var_.has(x.w)):benzer(k,h.filter(x=>!var_.has(x.w)));
  const ye=[k,...kar(ad).slice(0,2)];const ns=[];for(const x of kar(ye)){const n=await yer_(x.w,"yer");if(hayvan)n.etk="Buldum!";ns.push(n)}
  g.hedef=ns.find(n=>n.w===k.w);g.yan=0;const x=[];HUD(`<div class="kelime">${heceli(k.w,k.h)}</div>`,()=>{g.ip=1;return[...k.h.flatMap(q=>["s:"+q,120]),"k:"+k.w]});A.sure();cal(hayvan?"u:a_son":"u:a_git");
  await bekle(async n=>{if(n.tip!=="yer")return;if(n===g.hedef){n.ad=1;return true}x.push([k.w,n.w]);n.etk="";await yanlis(n,"u:a_degil")});
  g.ok=null;kaydet({t:"k",s:k.w,x,o:x.length?0:1,i:g.ip});for(const n of ns)n.etk="";puf(g.hedef.x,g.hedef.y-60);dogruSes();await cal("k:"+k.w)}
async function gecit(){const hv=[];for(const k of kelimeler())if(k.h.length>1)k.h.forEach((h,i)=>{if(D.net.includes(h)&&!hv.some(x=>x.h===h))hv.push({h,k,i})});const q=sec(hv,"s",1,x=>x.h)[0];if(!q)return;
  const o=yer(130,g.r-240,150),ns=kar([q.h,...yanlisHece(q.h,q.k,q.i).slice(0,2)]).map((h,i)=>({tip:"kapi",h,x:o.x+(i-1)*118,y:o.y,etk:"Geç"}));g.n.push(...ns);sus_.forEach(s=>{if(ns.some(n=>uz(s,n)<110))s.gizli=g.id});const x=[];
  g.hedef=ns.find(n=>n.h===q.h);g.yan=0;HUD(`<div class="asoz">${R("_kulak")}<b>Kapı</b></div>`,()=>["s:"+q.h,250,"s:"+q.h]);A.sure();cal("u:a_gecit",200,"s:"+q.h,300,"s:"+q.h);
  await bekle(async n=>{if(n===g.hedef)return true;if(n.tip!=="kapi")return;x.push([q.h,n.h]);n.y_=1;tik();g.yan++;if(g.yan>=2)g.ok=g.hedef;await cal("u:tekrar1","s:"+q.h)});
  g.ok=null;g.hedef.ok=1;kaydet({t:"s",s:q.h,x,o:x.length?0:1});dogruSes();puf(g.hedef.x,g.hedef.y-60);ns.forEach(n=>n.etk="");await cal("s:"+q.h);g.n=g.n.filter(n=>!ns.includes(n))}
async function sandik(tur){const s=ekle({tip:"sandik",etk:"Aç"});HUD(`<div class="asoz"><b>Sandığı bul</b></div>`,null);g.ok=s;cal("u:a_sandik");await bekle(n=>n===s);g.ok=null;s.etk="";const t=g.tur;g.dur=1;goster("oyun");A.yolCiz(g.top,g.is);
  if(tur==="hece"){const hv=heceHavuz();for(const h of sec(hv,"j",2)){await cekme([...h],"",0);if(!A.canli(t))return;await hangiSes(h,hv);if(!A.canli(t))return}}
  else{const p=kelimeler();for(const k of sec(p.filter(k=>k.h.length>1),"k",2,x=>x.w)){await cekme(k.h,"",0);if(!A.canli(t))return;let ip=0;const m=secmeli({ust:`<div class="soru"><div class="kelime">${heceli(k.w,k.h)}</div>${A.IPUCU}</div>`,dizi:kar([k,...benzer(k,p)]),dogru:k,html:x=>R(x.w),kayit:y=>({t:"k",s:k.w,x:y.map(c=>[k.w,c.w]),i:ip}),sonra:["k:"+k.w]});$("ipucu").onclick=()=>{ip=1;cal(...k.h.flatMap(h=>["s:"+h,150]))};await m;if(!A.canli(t))return}}
  $("dinle").style.visibility="";goster("ada");boyut();g.dur=0;s.acik=1;puf(s.x,s.y-40);g.yildiz+=5;$("ayil").textContent=g.yildiz;bip([660,0,.15],[880,.12,.15],[1100,.24,.3])}
async function cumle(){const q=D.cum.filter(x=>biliyor(x.c)&&!VERILMEZ.includes(x.n)&&!VERILMEZ.includes(x.yn)),c=sec(q,"c",1,x=>x.c)[0];const m=[];for(const w of kar([c.k,c.yk]))m.push(await yer_(w,"kisi",92));const e=[];for(const w of kar([c.n,c.yn]))e.push(await yer_(w,"esya",62));m.forEach(n=>n.etk="");
  const x=[],ck=[];HUD(`<div class="cumle">${cumleli(c.c)}</div>`,()=>{g.ip=1;return["c:"+c.c]});A.sure();g.yan=0;g.hedef=e.find(n=>n.w===c.n);cal("u:a_cumle");
  await bekle(async n=>{if(n.tip!=="esya")return;if(n===g.hedef)return true;x.push([c.n,n.w]);n.etk="";await yanlis(n,"u:a_esya")});
  g.n=g.n.filter(n=>n!==g.hedef);g.canta=c.n;g.ok=null;g.yan=0;g.hedef=m.find(n=>n.w===c.k);e.forEach(n=>n.etk="");m.forEach(n=>n.etk="Ver");dogruSes();cal("u:a_ver");
  await bekle(async n=>{if(n.tip!=="kisi")return;if(n===g.hedef)return true;ck.push([c.k,n.w]);n.etk="";await yanlis(n,"u:a_esya")});
  g.canta=null;g.ok=null;m.forEach(n=>n.etk="");const h=[...x,...ck];kaydet({t:"c",s:c.c,x:h,o:h.length?0:1,i:g.ip});dogruSes();puf(g.hedef.x,g.hedef.y-50);await cal("c:"+c.c)}

/* ---------- ekran ---------- */
function boyut(){const C=g?.C;if(!C)return;g.d=Math.min(2,devicePixelRatio||1);const w=C.clientWidth,h=C.clientHeight;if(!w)return;C.width=w*g.d;C.height=h*g.d;g.s=Math.max(.8,Math.min(1.5,Math.min(w,h)/410))*g.d}
addEventListener("resize",()=>g&&boyut());
addEventListener("keydown",e=>{if(!g||$("ada").hidden)return;if(e.key.startsWith("Arrow")){g.tus[e.key]=1;e.preventDefault()}if(e.key===" "||e.key==="Enter"){if(g.yakin){e.preventDefault();$("aetki").click()}}});addEventListener("keyup",e=>g&&delete g.tus[e.key]);
{const C=$("atuval");let id=null;C.onpointerdown=e=>{if(!g||id!==null)return;id=e.pointerId;try{C.setPointerCapture(id)}catch{}const b=C.getBoundingClientRect();g.j={x:e.clientX-b.left,y:e.clientY-b.top,dx:0,dy:0}};C.onpointermove=e=>{if(e.pointerId!==id||!g?.j)return;const b=C.getBoundingClientRect(),x=(e.clientX-b.left-g.j.x)/42,y=(e.clientY-b.top-g.j.y)/42,u=Math.max(1,Math.hypot(x,y));g.j.dx=x/u;g.j.dy=y/u};C.onpointerup=C.onpointercancel=e=>{if(e.pointerId===id){id=null;if(g)g.j=null}}}
$("aetki").onclick=async()=>{const n=g?.yakin;if(!n||g.mesgul||!g.etki)return;g.mesgul=1;try{await g.etki(n)}finally{if(g)g.mesgul=0}};
$("ases").onclick=()=>g?.ses&&cal(...g.ses());$("aeve").onclick=()=>{g=null;A.cik()};

const kart=e=>{const a=acikMi(e),s=giyili(e.tur).id===e.id;return`<button class="esya ${s?"sc":""}" data-e="${e.id}" ${a?"":"disabled"}><canvas width="150" height="150"></canvas><b>${e.ad}</b><small>${a?s?"Takılı":"Seç":`${e.n} görevde açılır`}</small></button>`};
async function hazirlik(){await Promise.all(["araba","bisiklet","yıldız"].map(yukle));const n=biten();$("ahaz").innerHTML=`<div class="ahazi"><h2>Ada Macerası</h2><p>${n?`${n} görev tamamladın.`:"İlk görevine hazır ol!"} Kaşifini hazırla.</p><div class="esyalar">${ESYA.map(kart).join("")}</div><div class="sira" style="margin:14px 0 0"><button class="but" id="aatla">Atla!</button><button class="dug" id="avaz">Geri</button></div></div>`;$("ahaz").hidden=false;
  $("ahaz").querySelectorAll(".esya").forEach((b,i)=>{const e=ESYA[i],y=A.ayar(),es={...y},gy=giyili("giysi").id,c=b.querySelector("canvas").getContext("2d");y.giysi=gy;y[e.tur]=e.id;if(e.tur==="giysi")y.arac="yaya";const ac=ESYA.map(q=>q.n);ESYA.forEach(q=>q.n=0);c.translate(70,132);c.scale(1.25,1.25);kasif(c,0,0,{yon:1,adim:0,yur:0,t:0});ESYA.forEach((q,j)=>q.n=ac[j]);for(const k of["giysi","arac"])if(es[k]===undefined)delete y[k];else y[k]=es[k];
    b.onclick=()=>{A.ayar()[e.tur]=e.id;A.ayarYaz();tik();hazirlik()}});
  $("avaz").onclick=()=>{$("ahaz").hidden=true;g=null;A.cik()};$("aatla").onclick=()=>{$("ahaz").hidden=true;oyna()}}
async function oyna(){const t=A.yeniTur();A.basla("ada");dunya();const id=Math.random();
  g={id,tur:t,C:$("atuval"),c:$("atuval").getContext("2d"),k:{x:M,y:M,yon:1,adim:0,yur:0,t:0},n:[],p:[],r:YARI[0],ry:YARI[0],t:0,zip:1,tus:{},yildiz:0,dur:0,yan:0};const b=g;
  const cv=D.cum.some(x=>biliyor(x.c)&&!VERILMEZ.includes(x.n)&&!VERILMEZ.includes(x.yn)),h=havuz(),hy=h.filter(x=>HAYVAN.includes(x.w)),ks=sec(h,"k",3,x=>x.w),kurt=hy.length?sec(hy,"k",1,x=>x.w)[0]:ks[2]||ks[0];const gk=ks.filter(x=>x!==kurt);
  const L=[()=>git(gk[0]),()=>sandik("hece"),gecit,()=>git(gk[1]||gk[0]),()=>sandik("kelime"),...(cv?[cumle]:[gecit]),()=>git(kurt,hy.length>0)];g.top=L.length;g.is=0;
  $("ayil").textContent=0;$("aetki").hidden=true;HUD(`<div class="asoz"><b>İniyoruz!</b></div>`,null);nokta();goster("ada");boyut();cal("u:a_bas");const indi=new Promise(r=>g.indi=r);dongu();await indi;await bek(400);
  for(const[i,f]of L.entries()){if(g!==b||!A.canli(t))return;for(const n of g.n)if(n.tip==="esya"||n.tip==="kisi"||n.tip==="sandik"&&n.acik)n.sil=i>0&&n.tip!=="kisi"?1:n.tip==="kisi"?1:0;
    if(i>1)g.n.filter(n=>n.tip==="yer"&&!n.ad).forEach(n=>n.sil=1);g.n=g.n.filter(n=>!n.sil);for(let j=0;j<5;j++)if(g.n.filter(n=>n.tip==="yildiz").length<9)ekle({tip:"yildiz"},60);
    await f();if(g!==b||!A.canli(t))return;g.is=i+1;nokta();if(i<L.length-1){g.r=YARI[Math.min(i+1,YARI.length-1)];if(i===0)await cal("u:a_sis")}await bek(250)}
  if(g!==b||!A.canli(t))return;const yol=hy.length&&!A.yolcular().includes(kurt.w)?kurt.w:A.yeniYolcu(),once=biten();const o=A.otr();o.oy.push("ada");o.yol.push(yol);A.otYaz(o);g.dur=1;duduk();const yeni=ESYA.find(e=>e.n===once+1);if(yeni){delete A.ayar()[yeni.tur];A.ayarYaz()}
  $("ahaz").innerHTML=`<div class="ahazi"><h2>Görev tamam!</h2><div class="esyalar" style="grid-template-columns:repeat(${yeni?2:1},minmax(0,150px));justify-content:center"><div class="esya">${R(yol,'style="width:100px;height:100px"')}<b>${kac(yol)}</b><small>Trenin yeni yolcusu</small></div>${yeni?`<div class="esya sc"><canvas id="yk" width="150" height="150"></canvas><b>${yeni.ad}</b><small>Yeni eşya</small></div>`:""}</div><p>${g.yildiz} yıldız topladın.</p><div class="sira" style="margin:14px 0 0"><button class="but" id="abit">Tamam</button></div></div>`;$("ahaz").hidden=false;
  if(yeni){const c=$("yk").getContext("2d");c.translate(70,132);c.scale(1.25,1.25);kasif(c,0,0,{yon:1,adim:0,yur:0,t:0})}
  $("abit").onclick=()=>{$("ahaz").hidden=true;g=null;A.cik()};cal("u:a_bitti",...(yeni?["u:a_yeni"]:[]))}
const nokta=()=>$("anok").innerHTML=Array.from({length:g.top},(_,j)=>`<i class="${j<g.is?"d":j===g.is?"s":""}"></i>`).join("");
return{ac(){goster("ada");dunya();const C=$("atuval"),c=C.getContext("2d");C.width=C.clientWidth;C.height=C.clientHeight;const s=Math.max(C.width,C.height);c.drawImage(zemin,(C.width-s)/2,(C.height-s)/2,s,s);$("aetki").hidden=true;$("agorev").innerHTML="";$("ases").hidden=true;$("anok").innerHTML="";hazirlik()},durum:()=>g}};
