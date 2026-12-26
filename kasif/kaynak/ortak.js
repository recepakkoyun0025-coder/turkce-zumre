// Ortak parçalar: kayıt, ses, nesne çizimi, beceri düzeyleri, soru üretimi, oyun kabuğu
import {ATLAS,KEL} from "./kelime.js";
export {KEL};
export const $=i=>document.getElementById(i),bek=t=>new Promise(r=>setTimeout(r,t)),rnd=n=>Math.floor(Math.random()*n),bir=l=>l[rnd(l.length)],kar=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=rnd(i+1);[l[i],l[j]]=[l[j],l[i]]}return l},sec=(l,n)=>kar(l).slice(0,n),kis=(x,a,b)=>Math.max(a,Math.min(b,x));
export const dom=(h,p)=>{const t=document.createElement("template");t.innerHTML=h.trim();const e=t.content.firstElementChild;p&&p.append(e);return e};
export const gun=(d=new Date)=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");

/* ---------- kayıt (yalnız bu telefonda) ---------- */
const YER="minikkasif1";
export const K={altin:0,cik:[],gorev:null,xp:0,yol:{i:0,a:0,g:{},yl:{},bas:0,gun:{},gec:{}},oyun:{},bec:{},gun:{},esya:[],kah:"barbarian",arac:"yaya",dost:"",heykel:null,ayar:{sure:30,harf:true,muzik:true,isim:"",once:false},ilk:0};
try{const v=JSON.parse(localStorage.getItem(YER)||"{}");for(const k in v)K[k]=v[k]&&typeof v[k]==="object"&&!Array.isArray(v[k])?{...K[k],...v[k]}:v[k]}catch{}
export const kaydet=()=>{try{localStorage.setItem(YER,JSON.stringify(K))}catch{}};
export const sil=()=>{try{localStorage.removeItem(YER)}catch{}};
export const oyunSay=()=>Object.values(K.oyun).reduce((a,o)=>a+o.n,0);

/* ---------- ses ---------- */
let ctx=null,ham=null,diz={},jeton=0,calan=null;const bel=new Map;
export const sesYukle=(async()=>{try{const[a,b]=await Promise.all([fetch("ses.json?v=6").then(r=>r.json()),fetch("ses.mp3?v=6").then(r=>r.arrayBuffer())]);diz=a;ham=b}catch{}})();
export const sesAc=()=>{try{ctx||(ctx=new(window.AudioContext||window.webkitAudioContext));ctx.state!=="running"&&ctx.resume()}catch{}};
addEventListener("pointerdown",()=>ctx&&sesAc(),true);
async function coz(k){if(bel.has(k))return bel.get(k);await sesYukle;const d=diz[k];if(!d||!ctx)return null;const p=ctx.decodeAudioData(ham.slice(d[0],d[0]+d[1])).catch(()=>null);bel.set(k,p);return p}
export const sesBag=()=>ctx,konusuyor=()=>!!calan;
export const titre=(n=20)=>{try{navigator.vibrate?.(n)}catch{}};
export const varMi=k=>!!diz[k];
export function sus(){jeton++;try{calan?.stop()}catch{}calan=null}
// sırayla konuşur; araya sayı konursa o kadar ms bekler. Kesilirse false döner.
export async function cal(...l){sus();const j=jeton;for(const k of l.flat()){if(k==null||k===false)continue;if(typeof k==="number"){await bek(k);if(j!==jeton)return false;continue}const b=await coz(k);if(j!==jeton)return false;if(!b){continue}await new Promise(r=>{const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.onended=r;s.start();calan=s;setTimeout(r,b.duration*1000+400)});if(j!==jeton)return false}calan=null;return true}
export const efekt=async(k,v=.6)=>{const b=await coz("f:"+k);if(!b||!ctx)return;const o=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=v;o.buffer=b;o.connect(g).connect(ctx.destination);o.start()};
export function bip(...n){if(!ctx)return;for(const[f,t=0,s=.18,v=.12,tur="triangle",f2]of n){const o=ctx.createOscillator(),g=ctx.createGain(),z=ctx.currentTime+t;o.type=tur;o.frequency.setValueAtTime(f,z);f2&&o.frequency.exponentialRampToValueAtTime(f2,z+s);g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.012);g.gain.exponentialRampToValueAtTime(.0008,z+s);o.connect(g).connect(ctx.destination);o.start(z);o.stop(z+s+.05)}}
export const dogruSes=()=>{titre(25);bip([660,0,.14],[880,.08,.14],[1320,.16,.3])},yanlisSes=()=>bip([240,0,.2,.12,"sine",170]),zafer=()=>bip([523,0,.16],[659,.12,.16],[784,.24,.16],[1047,.36,.5],[784,.5,.2,.07],[1047,.62,.6]),pit=(i=0)=>bip([520*2**(i/12),0,.1,.1]);
let aS=0;export const aferin=()=>"u:aferin"+(1+(aS++%5)),tekrar=()=>"u:tekrar"+(1+rnd(3));

/* ---------- renk, şekil, nesne çizimi ---------- */
export const RENK={"kırmızı":"#f03a37","mavi":"#1f7cf2","sarı":"#ffcf1f","yeşil":"#2fb344","turuncu":"#ff8a1f","mor":"#8f4be8","pembe":"#ff7fb8","siyah":"#2b2d3a","beyaz":"#ffffff","kahverengi":"#8a5532"};
export const SEKIL=["daire","kare","üçgen","yıldız","kalp","dikdörtgen","oval","baklava"],DUY=["mutlu","uzgun","kizgin","korkmus","saskin","uykulu"];
export const KAT=["meyve","hayvan","tasit","giysi","okul","yiyecek"],INK="#22264a",FONT='"Andika","Comic Sans MS",Verdana,sans-serif';
const atl=new Image;export const atlasHazir=new Promise(r=>{atl.onload=r;atl.onerror=r;atl.src="resim.webp?v=6"});
export const kel=w=>KEL.find(k=>k.w===w);
export function resimCiz(c,w,x,y,r){const i=ATLAS.ad.indexOf(w);if(i<0)return;const b=ATLAS.b;c.drawImage(atl,i%ATLAS.n*b,Math.floor(i/ATLAS.n)*b,b,b,x-r,y-r,r*2,r*2)}
export function sekilYol(c,s,x,y,r){c.beginPath();if(s==="daire")c.arc(x,y,r*.9,0,7);else if(s==="kare")c.roundRect(x-r*.8,y-r*.8,r*1.6,r*1.6,r*.1);else if(s==="dikdörtgen")c.roundRect(x-r*.98,y-r*.56,r*1.96,r*1.12,r*.1);else if(s==="oval")c.ellipse(x,y,r*.98,r*.62,0,0,7);else if(s==="üçgen"){c.moveTo(x,y-r*.85);c.lineTo(x+r*.95,y+r*.75);c.lineTo(x-r*.95,y+r*.75);c.closePath()}else if(s==="baklava"){c.moveTo(x,y-r*.98);c.lineTo(x+r*.68,y);c.lineTo(x,y+r*.98);c.lineTo(x-r*.68,y);c.closePath()}else if(s==="yıldız"){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}else if(s==="kalp"){c.moveTo(x,y+r*.88);c.bezierCurveTo(x-r*1.5,y-r*.1,x-r*.75,y-r*1.15,x,y-r*.4);c.bezierCurveTo(x+r*.75,y-r*1.15,x+r*1.5,y-r*.1,x,y+r*.88)}}
const SR=["#1f7cf2","#f03a37","#2fb344","#ff8a1f","#8f4be8","#0fa7b5"];
const NOK={1:[[0,0]],2:[[-.45,0],[.45,0]],3:[[0,-.45],[-.45,.4],[.45,.4]],4:[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]],5:[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]]};
const yer=n=>{if(NOK[n])return[NOK[n],n<3?.46:n<5?.42:.34];const l=[],s=n>6?4:3,k=Math.ceil(n/s);for(let i=0;i<n;i++){const y=Math.floor(i/s),m=Math.min(s,n-y*s);l.push([((i%s)-(m-1)/2)*(1.5/s),(y-(k-1)/2)*.56])}return[l,n>6?.2:.26]};
// n: {tip:"resim|sayi|harf|sekil|renk|miktar|duygu", v, w?, o? (ölçek), renk?}
export function ciz(c,n,x,y,r){r*=n.o||1;c.save();const t=n.tip,kutu=(f,q=.3)=>{c.fillStyle="#0002";c.beginPath();c.roundRect(x-r*.92,y-r*.84,r*1.84,r*1.84,r*q);c.fill();c.fillStyle=f;c.beginPath();c.roundRect(x-r*.92,y-r*.94,r*1.84,r*1.84,r*q);c.fill()};
  if(t==="resim"){if(n.golge){const o=document.createElement("canvas"),s=Math.ceil(r*2)||1;o.width=o.height=s;const q=o.getContext("2d");resimCiz(q,n.v,r,r,r);q.globalCompositeOperation="source-in";q.fillStyle="#2b3170";q.fillRect(0,0,s,s);c.drawImage(o,x-r,y-r,r*2,r*2)}else resimCiz(c,n.v,x,y,r)}
  else if(t==="duygu")resimCiz(c,"d_"+n.v,x,y,r);
  else if(t==="sayi"||t==="harf"){const f=n.f||(t==="sayi"?SR[(+n.v)%6]:"#fff");n.duz||kutu(f);c.fillStyle="#fff3";c.beginPath();c.roundRect(x-r*.78,y-r*.84,r*1.56,r*.34,r*.17);t==="sayi"&&!n.duz&&c.fill();c.fillStyle=t==="sayi"?"#fff":"#d8262b";const s=String(n.v);c.font=`700 ${r*(s.length>1?1.12:1.5)}px ${FONT}`;c.textAlign="center";c.textBaseline="alphabetic";const m=c.measureText(s);c.fillText(s,x,y-r*.02+(t==="harf"?r*.42:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2))}
  else if(t==="sekil"){sekilYol(c,n.v,x,y+r*.07,r*.96);c.fillStyle="#0003";c.fill();sekilYol(c,n.v,x,y,r*.96);c.fillStyle=n.renk||"#1f7cf2";c.fill();c.lineWidth=r*.07;c.strokeStyle="#fff";c.lineJoin="round";c.stroke()}
  else if(t==="renk"){c.fillStyle="#0003";c.beginPath();c.arc(x,y+r*.08,r*.88,0,7);c.fill();c.fillStyle=RENK[n.v];c.beginPath();c.arc(x,y,r*.88,0,7);c.fill();c.lineWidth=r*.07;c.strokeStyle=n.v==="beyaz"?"#b9c2dd":"#fff";c.stroke();c.fillStyle="#fff8";c.beginPath();c.ellipse(x-r*.32,y-r*.42,r*.26,r*.15,-.6,0,7);c.fill()}
  else if(t==="miktar"){kutu("#fff",.24);const[l,q]=yer(n.v);for(const[a,b]of l){if(n.w)resimCiz(c,n.w,x+a*r*.95,y-r*.02+b*r*.95,r*q*.98);else{c.fillStyle="#f03a37";c.beginPath();c.arc(x+a*r*.9,y+b*r*.9,r*q*.62,0,7);c.fill()}}}
  else if(t==="yazi"){kutu(n.f||"#fff",.26);const s=String(n.v);let b=r*1.25;c.font=`700 ${b}px ${FONT}`;b=Math.min(b,b*r*1.62/c.measureText(s).width);c.font=`700 ${b}px ${FONT}`;c.textAlign="left";c.textBaseline="alphabetic";let X=x-c.measureText(s).width/2;for(const h of s){c.fillStyle=n.k&&h===n.k?"#d8262b":"#22264a";c.fillText(h,X,y+b*.3);X+=c.measureText(h).width}}
  else if(t==="isaret"){c.fillStyle="#22264a";c.font=`800 ${r*1.7}px "Baloo 2",Verdana,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.lineWidth=r*.2;c.strokeStyle="#fff";c.lineJoin="round";c.strokeText(n.v,x,y);c.fillText(n.v,x,y)}
  else if(t==="cift"){kutu("#fff",.2);resimCiz(c,n.a,x-r*.42,y+r*.08,r*.46);resimCiz(c,n.b2,x+r*.44,y-r*.05,r*.42)}
  else if(t==="cerceve"){kutu("#fff",.16);for(let i=0;i<20;i++){const X=x+((i%5)-2)*r*.33,Y=y-r*(n.v>10?.66:.24)+Math.floor(i/5)*r*(n.v>10?.36:.42)+(i>9?r*.12:0);if(i>9&&n.v<=10)break;c.fillStyle=i<n.v?(i<10?"#f03a37":"#1f7cf2"):"#e6e9f4";c.beginPath();c.arc(X,Y,r*.135,0,7);c.fill()}}
  c.restore()}
export const nesne=(n,b=96,cls="")=>{const c=document.createElement("canvas"),p=Math.min(2,devicePixelRatio||1);c.width=c.height=b*p;c.className="ns "+cls;const x=c.getContext("2d");x.scale(p,p);ciz(x,n,b/2,b/2,b*.47);return c};
export const ayni=(a,b)=>a.tip===b.tip&&a.v===b.v&&(a.o||1)===(b.o||1);

/* ---------- beceriler ---------- */
export const BEC={renk:"Renkleri tanıma",sekil:"Şekilleri tanıma",sayi:"Rakamları tanıma",miktar:"Sayma, çokluğu sayıyla eşleme",sira:"Sayıları sıralama",cokaz:"Çok, az, büyük, küçük",islem:"Toplamaya giriş",oruntu:"Örüntü tamamlama",harf:"Harf biçimini tanıma",ilkses:"İlk sesi fark etme",kafiye:"Kafiyeyi fark etme",hece:"Heceleri ayırma (ritim)",kat:"Gruplama, farklıyı bulma",dikkat:"Görsel dikkat ve bellek",dinle:"Dinleme, yönergeyi akılda tutma",kalem:"Çizgi, rakam, harf çizme",insa:"Uzamsal düşünme, modele bakıp yapma",kod:"Yön bilgisi ve adım planlama",okuma:"Hece ve kelime okuma",yazma:"Harfleri dizip kelime yazma",toplama:"Toplama ve çıkarma",bilim:"Tahmin etme, deneme, gözlem",neden:"Neden-sonuç, oluş sırası",mantik:"Akıl yürütme, ilişki kurma",doga:"Doğa, mevsimler, coğrafya",guven:"Güvenlik ve hayat bilgisi",ozbakim:"Öz bakım ve günlük yaşam",duygu:"Duyguları tanıma"};
export const SVAD=["Başlangıç","Tanıyor","Gelişiyor","İyi","Çok iyi"];
export const bec=b=>K.bec[b]||(K.bec[b]={sv:1,s:0,h:0,d:0,y:0,son:[]});
export const sv=b=>bec(b).sv;
// ilk denemede doğruysa d=true. Art arda 4 doğru düzeyi yükseltir, yakın iki yanlış düşürür.
let dersF=null,sonBc="okuma";export const oyunDurum={d:0,y:0,k:0,enk:0,kombo:null};
export const dersKur=f=>{dersF=f};export let dersSoru=null;export const dersBagla=f=>{dersSoru=f};
export function sonuc(b,d){{const o=oyunDurum;if(d){o.d++;o.k++;o.enk=Math.max(o.enk,o.k);o.kombo?.(o.k)}else{o.y++;o.k=0;o.kombo?.(0)}}if(b==="ders"){dersSoru?.cevap(d);b=sonBc}const q=bec(b);q[d?"d":"y"]++;q.son=[...q.son,d?1:0].slice(-20);if(d){q.h=Math.max(0,q.h-.34);if(++q.s>=4&&q.sv<5){q.sv++;q.s=0;q.h=0}}else{q.s=0;if(++q.h>=2){q.h=0;if(q.sv>1)q.sv--}}kaydet()}

/* ---------- soru üretimi ---------- */
export const HARF="anetilokurmüsöydzçbgcşphvfj".split(""),CAPA={};for(const k of KEL)CAPA[k.w[0]]||(CAPA[k.w[0]]=k.w);Object.assign(CAPA,{a:"arı",k:"kedi",m:"muz",b:"balon",t:"top",y:"yılan",e:"ev",s:"süt",d:"davul",g:"gemi",o:"otobüs"});
const KAF=[["kulak","yatak","uçak","yaprak"],["inek","sinek","çiçek","çilek","ekmek","ördek"],["balon","limon"],["aslan","yılan","tavşan"],["muz","karpuz"],["robot","mont"].slice(0,0),["şapka","pasta"].slice(0,0),["araba","top"].slice(0,0)].filter(l=>l.length);
const YAKIN={b:"dph",d:"bat",n:"mur",m:"nru",u:"nüo",a:"eod",e:"aco",i:"tlj",l:"tik",p:"bdt",s:"şzc",o:"öae",z:"scn",t:"lfi",k:"thf"};
const pic=k=>KEL.filter(x=>x.k===k),R=(v,o)=>({tip:"resim",v,...o}),S5=[3,5,10,15,20];
const havuz={renk:()=>Object.keys(RENK).slice(0,[4,6,8,9,10][sv("renk")-1]).map(v=>({tip:"renk",v})),sekil:()=>{const r=kar(["#f03a37","#1f7cf2","#2fb344","#ff8a1f","#8f4be8","#ff7fb8"]);return SEKIL.slice(0,[3,4,6,7,8][sv("sekil")-1]).map((v,i)=>({tip:"sekil",v,renk:r[i%6]}))},
 sayi:()=>{const m=S5[sv("sayi")-1],a=sv("sayi")>3?6:1;return Array.from({length:m-a+1},(_,i)=>({tip:"sayi",v:a+i}))},harf:()=>HARF.slice(0,[6,11,17,22,28][sv("harf")-1]).map(v=>({tip:"harf",v}))};
export const adSes=n=>n.tip==="resim"?["k:"+n.v]:n.tip==="sayi"?["n:"+n.v]:n.tip==="renk"?["r:"+n.v]:n.tip==="sekil"?["g:"+n.v]:n.tip==="duygu"?["d:"+n.v]:n.tip==="miktar"?["n:"+n.v]:n.tip==="harf"?["k:"+CAPA[n.v]]:n.tip==="yazi"?[n.s||(varMi("s:"+n.v)?"s:"+n.v:"k:"+n.v)]:n.tip==="cerceve"?["n:"+n.v]:[];
// {b, dogru, sec[n], ses[], gor (üstte gösterilecek nesne)}
export function soru(b,n=3){let dogru,yan,ses,gor;if(b==="ders"){const q=dersF?dersF(n):dersSoru.genel(n);sonBc=q.bc;return{b:"ders",...q}}
  if(havuz[b]){let h=kar(havuz[b]());dogru=h[0];if(b==="sayi"&&sv(b)>1)h=[h[0],...h.slice(1).sort((x,y)=>Math.abs(x.v-dogru.v)-Math.abs(y.v-dogru.v)+(Math.random()-.5)*3)];if(b==="harf"&&sv(b)>2){const y=kar((YAKIN[dogru.v]||"").split("").filter(Boolean)).slice(0,sv(b)-2).map(v=>({tip:"harf",v}));h=[h[0],...y,...h.slice(1).filter(e=>!y.some(q=>q.v===e.v))]}yan=h.slice(1,n);gor=b==="harf"?dogru:null;ses=b==="harf"?["k:"+CAPA[dogru.v],150,"u:harfbul"]:[({renk:"rn:",sekil:"gn:",sayi:"nn:"})[b]+dogru.v]}
  else if(b==="miktar"){const m=[3,5,6,8,10][sv(b)-1],l=kar(Array.from({length:m},(_,i)=>i+1)),w=bir(["elma","çilek","yıldız","kurabiye","balık","top"]);dogru={tip:"miktar",v:l[0],w};yan=l.slice(1).sort((x,y)=>sv(b)>2?Math.abs(x-l[0])-Math.abs(y-l[0]):0).slice(0,n-1).map(v=>({tip:"miktar",v,w}));ses=["nt:"+dogru.v];gor={tip:"sayi",v:dogru.v}}
  else if(b==="kat"){const[k,...d]=kar(KAT);dogru=R(bir(pic(k)).w);yan=d.filter(x=>!(k==="meyve"&&x==="yiyecek")&&!(k==="yiyecek"&&x==="meyve")).slice(0,n-1).map(x=>R(bir(pic(x)).w));ses=["ktn:"+k]}
  else if(b==="ilkses"){const g={};for(const k of KEL)if(k.k&&k.w.length<9)(g[k.w[0]]||(g[k.w[0]]=[])).push(k.w);const[h,l]=bir(Object.entries(g).filter(e=>e[1].length>1)),[a,d]=kar(l);dogru=R(d);gor=R(a);yan=sec(KEL.filter(k=>k.k&&k.w[0]!==h),n-1).map(k=>R(k.w));ses=["k:"+a,200,"u:aynises"]}
  else if(b==="kafiye"){const l=bir(KAF),[a,d]=kar(l);dogru=R(d);gor=R(a);yan=sec(KEL.filter(k=>k.k&&k.w.at(-1)!==a.at(-1)&&k.w.at(-2)!==a.at(-2)),n-1).map(k=>R(k.w));ses=["k:"+a,200,"u:kafiye"]}
  else if(b==="duygu"){let l;do l=sec(DUY.slice(0,2+sv(b)),n);while(l.includes("saskin")&&l.includes("korkmus")||!l.length);dogru={tip:"duygu",v:l[0]};yan=l.slice(1).map(v=>({tip:"duygu",v}));ses=["dn:"+l[0]]}
  else if(b==="cokaz"){if(rnd(2)){const w=bir(["elma","balon","yıldız","havuç","araba"]),u=sv(b)>2?1:2,a=1+rnd(2),l=Array.from({length:n},(_,i)=>({tip:"miktar",v:Math.min(10,a+i*u),w})),c=rnd(2);dogru=l[c?n-1:0];yan=l.filter(x=>x!==dogru);ses=[c?"u:encok":"u:enaz"]}else{const w=bir(pic("hayvan")).w,o=n>3?[.34,.52,.74,1]:[.4,.68,1],l=o.slice(0,n).map(o=>R(w,{o})),c=rnd(2);dogru=l[c?n-1:0];yan=l.filter(x=>x!==dogru);ses=[c?"u:enbuyuk":"u:enkucuk"]}}
  return{b,dogru,sec:kar([dogru,...yan]),ses,gor}}
// oyun için sıradaki beceri: az çalışılan ve zorlanılan öne gelir
export function becSec(l){if(dersF)return"ders";if(dersSoru?.hazir()&&(l.includes("sayi")||l.includes("harf"))&&Math.random()<.5)return"ders";l=l.filter(b=>b!=="harf"&&b!=="ilkses"||K.ayar.harf);const p=b=>{const q=bec(b),n=q.d+q.y;return n*.4+q.sv*2-q.h*2+Math.random()*7};return[...l].sort((a,b)=>p(a)-p(b))[0]}

/* ---------- oyun kabuğu ---------- */
let acik=null;export const acikOyun=()=>acik;
export function oyunAc(id,kur,{bitince,cikinca}){const kok=$("alan"),iz=new Set;let sesF=null,is=0,tur=1,canli=true,raf=0,duraklar=[];
  const O={id,kok,durum:oyunDurum,canli:()=>canli,get is(){return is},
    ust(n){$("gorev").replaceChildren(...[n].flat().filter(Boolean).map(x=>x instanceof Node?x:nesne(x,64)))},
    ses(f,simdi=true){sesF=f;$("dinle").hidden=!f;return simdi&&f?cal(...f()):null},
    tur(n){tur=n;is=0;O.nok()},nok(){$("noktalar").innerHTML=Array.from({length:tur},(_,i)=>`<i class="${i<is?"d":i===is?"s":""}"></i>`).join("")},
    ilerle(){is++;O.nok()},bolum:(K.oyun[id]?.n||0)+1,jeton:0,
    // oyun içi altınlar: her 15 tanesi bitişte 1 altın olur
    para(n=1){O.jeton+=n;const e=$("sayac");e.hidden=false;e.lastChild.textContent=O.jeton;e.classList.remove("hop2");void e.offsetWidth;e.classList.add("hop2")},
    dongu(f){let s=performance.now();const g=z=>{if(!canli)return;raf=requestAnimationFrame(g);const d=kis((z-s)/1000,0,.05);s=z;if(!document.hidden)f(d)};raf=requestAnimationFrame(g)},
    // cihaz yoğunluğuna uyan tuval; o.w ve o.h css pikselidir
    tuval(boy){const c=document.createElement("canvas");c.className="tv";kok.append(c);const o={c,x:c.getContext("2d"),w:0,h:0},q=()=>{const p=Math.min(2,devicePixelRatio||1);if(!kok.clientWidth)return;o.w=kok.clientWidth;o.h=kok.clientHeight;c.width=o.w*p;c.height=o.h*p;o.x.setTransform(p,0,0,p,0,0);boy?.(o)};const b0=boy;boy=null;q();boy=b0;const r=new ResizeObserver(q);r.observe(kok);O.kapanis(()=>r.disconnect());return o},
    dinle(e,t,f,s){e.addEventListener(t,f,s);iz.add(()=>e.removeEventListener(t,f,s))},kapanis:f=>iz.add(f),
    async bitir(){if(!canli)return;await bek(500);if(!canli)return;O.kapat();bitince(id,O)},
    kapat(){if(!canli)return;canli=false;cancelAnimationFrame(raf);iz.forEach(f=>f());iz.clear();sus();acik=null}};
  $("dinle").onclick=()=>sesF&&cal(...sesF());$("eve").onclick=()=>{O.kapat();cikinca()};Object.assign(oyunDurum,{d:0,y:0,k:0,enk:0});kok.replaceChildren();kok.className="o-"+id;$("sayac").hidden=true;O.ust([]);O.ses(null);O.tur(1);acik=O;kur(O);return O}
export const konum=(e,c)=>{const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
/* ---------- 2B parçacık ---------- */
export function toz(){let l=[];return{patla(x,y,n=22,renk=["#ffc928","#ff5d8f","#4fd0ff","#7ee36a","#fff"],h=320){for(let i=0;i<n;i++){const a=Math.random()*7,u=h*(.3+Math.random()*.8);l.push({x,y,vx:Math.cos(a)*u,vy:Math.sin(a)*u-h*.4,t:.7+Math.random()*.5,c:renk[i%renk.length],r:3+Math.random()*6})}if(l.length>400)l=l.slice(-400)},ciz(c,d){for(const p of l){p.t-=d;p.vy+=900*d;p.x+=p.vx*d;p.y+=p.vy*d;c.globalAlpha=kis(p.t*2,0,1);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}c.globalAlpha=1;l=l.filter(p=>p.t>0)}}}
export function konfeti(){const c=dom('<canvas class="konf"></canvas>',document.body),x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,l=Array.from({length:110},(_,i)=>({x:Math.random()*w,y:-20-Math.random()*h*.5,v:200+Math.random()*260,a:Math.random()*7,c:["#ffc928","#ff5d8f","#4fd0ff","#7ee36a","#8f4be8"][i%5],r:6+Math.random()*7}));let s=performance.now(),t=0;const f=z=>{const d=Math.min(.05,(z-s)/1000);s=z;t+=d;x.clearRect(0,0,w,h);for(const p of l){p.y+=p.v*d;p.a+=d*5;x.save();x.translate(p.x+Math.sin(p.a)*14,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66);x.restore()}t<3.2?requestAnimationFrame(f):c.remove()};requestAnimationFrame(f)}
