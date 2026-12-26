{
const $=i=>document.getElementById(i),D=window.ICERIK,bek=ms=>new Promise(r=>setTimeout(r,ms)),kar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const kac=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),kuc=s=>s.replace(/İ/g,"i").replace(/I/g,"ı").toLowerCase();
const R=(k,ek="")=>`<svg viewBox="0 0 32 32" ${ek} aria-hidden="true">${RESIM[k]||""}</svg>`,SIRA=D.G.join(""),SESLI="aeıioöuü";
const KEL=D.kel,kel=w=>KEL.find(x=>x.w===w);
const HAYVAN="kedi inek tilki koala arı ördek ayı aslan maymun yunus kuzu yılan balık kuş kelebek geyik baykuş karınca balina köpek fil zürafa tavşan panda penguen kurbağa kaplumbağa horoz".split(" ");
// b ile d gibi biçimi ya da sesi yakın harfler
const YAKIN={a:"eod",n:"mur",e:"aic",t:"ldf",i:"ılj",l:"tıi",o:"öae",k:"gth",u:"ünv",r:"nls",ı:"ilt",m:"nru",ü:"uöy",s:"zşc",ö:"oüe",y:"vğg",d:"bta",z:"scj",ç:"cşs",b:"dph",g:"ğky",c:"ços",ş:"sçj",p:"bdt",h:"nbk",v:"yfu",ğ:"gyv",f:"tvk",j:"işz"};
const OYUN={birles:["Harf birleştir","_puzzle"],cek:["Kelime birleştir","tren"],adim:["Adım adım","_konus"],ses:["Ses avı","_kulak"],hece:["Hece bul","_mercek"],vagon:["Vagon bağla","kutu"],oku:["Oku, bul","_mercek"],cumle:["Cümle oku","_konus"],hikaye:["Hikâye","_kitap"],dikte:["Dinle, yaz","_kagit"],ciz:["Harf çiz","_kalem"]};
const TUR={j:"Harfleri birleştirip okuma",h:"Sesi harfle eşleme",s:"Hece okuma",b:"Heceleri birleştirme",k:"Kelime okuma",c:"Cümle okuma",a:"Okuduğunu anlama",y:"Duyduğunu yazma",z:"Harf çizme",d:"Harf değiştirerek yeni hece kurma",n:"Hece sayma",q:"Mantık ve sıralama",f:"İlişki kurma",e:"Tahmin etme",r:"Durup bekleme"};

/* ---------- kayıt ---------- */
let ayar=null,ot={},db=null,bulut=false,ist={};
const YER="hecetreni1";
try{const v=JSON.parse(localStorage.getItem(YER)||"{}");ayar=v.ayar||null;ot=v.ot||{}}catch{}
const yerel=()=>{try{localStorage.setItem(YER,JSON.stringify({ayar,ot}))}catch{}};
const kuyruk={};
const temiz=o=>{const{_s,...x}=o;return JSON.parse(JSON.stringify(x))};
function yaz(yol,al,bitti){ // aynı belgeye sırayla yaz
  if(!db)return;const k=kuyruk[yol]||(kuyruk[yol]={});
  k.al=al;k.bitti=bitti;if(k.is)return;
  k.is=(async()=>{while(k.al){const v=k.al(),b=k.bitti;k.al=null;for(let i=0;i<2;i++)try{await db.doc(yol).set(v);bulut=true;b&&b();break}catch{bulut=false;await bek(900+Math.random()*900)}}k.is=null})();
}
function otYaz(o){o._s=0;ot[o.id]=o;yerel();yaz("oturumlar/"+o.id,()=>temiz(o),()=>{o._s=1;yerel()})}
function ayarYaz(){ayar.t=Date.now();yerel();yaz("ayarlar/genel",()=>temiz(ayar))}
async function baglan(){
  try{db=await window.claude?.use?.("db")||null}catch{db=null}
  if(!db){ilk();return}
  db.doc("ayarlar/genel").onSnapshot(s=>{const v=s.exists&&s.data();if(v&&(!ayar||v.t>(ayar.t||0))){ayar=JSON.parse(JSON.stringify(v));yerel();if($("kapi").dataset.k==="kur")kapat();if(!$("ev").hidden)evCiz()}
    if(!s.metadata.fromCache){bulut=true;if(ayar&&(!v||v.t<ayar.t))yaz("ayarlar/genel",()=>temiz(ayar));ilk()}},()=>{bulut=false;ilk()});
  db.collection("oturumlar").orderBy("bas","desc").limit(600).onSnapshot(q=>{
    const var_=new Set;q.docs.forEach(d=>{var_.add(d.id);const y=ot[d.id];if(!y||(y._s&&!d.metadata.hasPendingWrites))ot[d.id]={...JSON.parse(JSON.stringify(d.data())),id:d.id,_s:1}});
    if(!q.metadata.fromCache){bulut=true;const tam=q.docs.length<600;for(const o of Object.values(ot))if(!var_.has(o.id)){if(o._s&&tam)delete ot[o.id];else if(!o._s)yaz("oturumlar/"+o.id,()=>temiz(o),()=>{o._s=1;yerel()})}}
    yerel();say();if(!$("ev").hidden)evCiz()},()=>{bulut=false});
}
let ilkBitti=false;function ilk(){if(ilkBitti)return;ilkBitti=true;ayar?evCiz():kur()}
setTimeout(ilk,ayar?0:4500);

/* ---------- istatistik ---------- */
const liste=()=>Object.values(ot).sort((a,b)=>a.bas-b.bas),kayit=()=>liste().flatMap(o=>(o.k||[]).map(k=>({...k,g:o.bas})));
function say(){ist={};for(const k of kayit())(ist[k.t+":"+k.s]||(ist[k.t+":"+k.s]=[])).push(k.o)}
const son=(a,n)=>a.slice(-n),oran=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function durum(a){if(!a||!a.length)return"yok";const s=son(a,5),r=oran(s);return a.length>=3&&r>=.8?"iyi":r<.6?"zor":"orta"}
function sec(havuz,tur,n,ad=x=>x){ // zorlanılanlar sık, yeni öğeler müfredat sırasıyla, bilinenler seyrek
  let yeni=0;return havuz.map(x=>{const d=durum(ist[tur+":"+ad(x)]);const w=d==="yok"?(yeni++<10?3:.02):d==="zor"?6:d==="orta"?2.5:.5;return{x,p:Math.random()**(1/w)}}).sort((a,b)=>b.p-a.p).slice(0,n).map(a=>a.x)}
const biliyor=s=>[...kuc(s)].every(c=>!SIRA.includes(c)||ayar.h.includes(c));
const kelimeler=()=>KEL.filter(x=>biliyor(x.w));

/* ---------- ses ---------- */
const AC=window.AudioContext||window.webkitAudioContext;let ctx,dizin,calan=null,jeton=0;const bellek=new Map;
const sesHazir=(async()=>{try{const[a,b]=await Promise.all([fetch("ses.json?v=5").then(r=>r.json()),0]);dizin=a}catch{}})();
/* ses dosyasının tamamı beklenmez: yalnız gereken parça iner */
const KS={1:{u:"ses.mp3?v=5"},2:{u:"ses2.mp3?v=8"}};async function parca(n,a,u){const q=KS[n];if(q.ham)return q.ham.slice(a,a+u);if(q.tam)return(await q.tam)?.slice(a,a+u);const c=new AbortController,t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(q.u,{headers:{Range:`bytes=${a}-${a+u-1}`},signal:c.signal});if(r.status===206)return await r.arrayBuffer();if(!r.ok)return null;clearTimeout(t);q.tam=r.arrayBuffer().then(b=>q.ham=b).catch(()=>{q.tam=null;return null});return(await q.tam)?.slice(a,a+u)}catch{return null}finally{clearTimeout(t)}}
function ac(){if(!AC)return;ctx||(ctx=new AC);if(ctx.state!=="running")ctx.resume().catch(()=>{})}
addEventListener("pointerdown",ac,true);
let diz2,ses2S=null;const ses2=()=>ses2S||(ses2S=(async()=>{try{diz2=await fetch("ses2.json?v=8").then(r=>r.json())}catch{ses2S=null}})());
async function coz(k){if(bellek.has(k))return bellek.get(k);await sesHazir;let d=dizin?.[k],n=1;if(!d){if(/^[gk]:/.test(k))await ses2();d=diz2?.[k];n=2}if(!d||!ctx)return null;if(bellek.has(k))return bellek.get(k);const p=parca(n,d[0],d[1]).then(b=>b&&b.byteLength?ctx.decodeAudioData(b):null).catch(()=>null).then(b=>{if(!b)bellek.delete(k);return b});bellek.set(k,p);if(bellek.size>260)bellek.delete(bellek.keys().next().value);return p}
const enCok=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
function sus(){jeton++;try{calan?.stop()}catch{}calan=null}
async function cal(...ks){sus();const j=jeton;for(const k of ks)if(typeof k!=="number")coz(k);for(const k of ks){if(typeof k==="number"){await bek(k);if(j!==jeton)return;continue}
  const b=await enCok(coz(k),5000);if(j!==jeton)return;if(!b)continue;
  await new Promise(r=>{const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.onended=r;calan=s;s.start();setTimeout(r,b.duration*1000+400)});if(j!==jeton)return;await bek(120);if(j!==jeton)return}}
function bip(...n){if(!ctx)return;n.forEach(([f,t,s,v=.12,tip="sine"])=>{const o=ctx.createOscillator(),g=ctx.createGain(),z=ctx.currentTime+t;o.type=tip;o.frequency.value=f;g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.02);g.gain.exponentialRampToValueAtTime(.001,z+s);o.connect(g).connect(ctx.destination);o.start(z);o.stop(z+s)})}
const patla=()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches||$("oyun").hidden)return;const h=document.querySelector("#alan .ok,#alan .bitis,#alan .kutu,#ciz")||$("alan"),b=h.getBoundingClientRect(),f=document.createDocumentFragment();for(let i=0;i<18;i++){const e=document.createElement("i"),a=Math.random()*7,u=70+Math.random()*110;e.className="pat";e.style.cssText=`left:${b.left+b.width/2}px;top:${b.top+b.height/2}px;background:${RENK[i%5]};--x:${Math.cos(a)*u}px;--y:${Math.sin(a)*u-40}px`;f.append(e);setTimeout(()=>e.remove(),900)}document.body.append(f)};
const titret=n=>{try{navigator.vibrate?.(n)}catch{}},dogruSes=()=>{titret([25,40,35]);bip([660,0,.18],[880,.1,.28]);patla()},duduk=()=>bip([440,0,.35,.08,"triangle"],[554,0,.35,.08,"triangle"],[440,.45,.7,.08,"triangle"],[554,.45,.7,.08,"triangle"]),tik=()=>{titret(15);bip([520,0,.08,.07])};
const bravo=()=>"u:bravo"+(1+(Math.random()*4|0)),tekrar=()=>"u:tekrar"+(1+(Math.random()*3|0));

/* ---------- çizimler ---------- */
const LOKO=(c="")=>`<svg class="loko ${c}" viewBox="0 0 230 190" aria-hidden="true"><g fill="#fff" opacity=".9"><circle cx="186" cy="22" r="13"/><circle cx="164" cy="14" r="9"/></g>
<path fill="#2b3355" d="M176 40h26l-5 14h-16z"/><path fill="#3d4872" d="M181 54h16v32h-16z"/><rect x="92" y="78" width="118" height="70" rx="26" fill="#e5322b"/><path fill="#b8211b" d="M92 122h118a26 26 0 0 1-26 26H92z"/><path fill="#ff7a6b" d="M104 86h84a10 10 0 0 1 9 6h-93z"/><path fill="#ffc928" d="M150 78h10v70h-10z"/>
<rect x="18" y="38" width="86" height="110" rx="10" fill="#1456c4"/><path fill="#0d3f94" d="M18 124h86v14a10 10 0 0 1-10 10H28a10 10 0 0 1-10-10z"/><rect x="8" y="26" width="106" height="16" rx="8" fill="#ffc928"/><rect x="29" y="52" width="64" height="62" rx="10" fill="#c8f0fb"/>
<g><path fill="#f59a3c" d="M38 84l2-24 14 10h14l14-10 2 24a23 22 0 0 1-46 14z"/><path fill="#fff" d="M50 96a11 9 0 0 1 22 0 11 9 0 0 1-22 0z"/><path fill="#d9741c" d="M58 71h6v9h-6zM50 72h4v6h-4zM68 72h4v6h-4z"/><circle cx="51" cy="87" r="4" fill="#1c2547"/><circle cx="71" cy="87" r="4" fill="#1c2547"/><circle cx="52.5" cy="85.5" r="1.3" fill="#fff"/><circle cx="72.5" cy="85.5" r="1.3" fill="#fff"/><path fill="#e0566b" d="M58 92h6l-3 4z"/><path d="M61 96q-5 6-9 2M61 96q5 6 9 2" fill="none" stroke="#1c2547" stroke-width="1.8" stroke-linecap="round"/><path fill="#1c2f6b" d="M42 66q19-20 38 0l3 5H39z"/><path fill="#ffc928" d="M57 58h8v6h-8z"/></g>
<path fill="#2b3355" d="M8 146h210v10H8zM210 156l18 18h-28v-18z"/>${[[44,162,20],[104,166,16],[142,166,16],[180,166,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2b3355"/><circle cx="${x}" cy="${y}" r="${r-6}" fill="#c9d0e4"/><circle cx="${x}" cy="${y}" r="4" fill="#2b3355"/>`).join("")}<path d="M44 162h136" stroke="#ffc928" stroke-width="5" stroke-linecap="round"/></svg>`;
const RENK=["#ffc928","#ff8f3d","#b184f0","#4fd0c0","#ff86ad"];
const heceli=(w,b)=>{const h=b||(kel(w)?.h)||bol(w);return ayar.renk===false?kac(w):h.map((x,i)=>`<span class="h${i%2}">${kac(x)}</span>`).join("")};
function bol(w){const k=kuc(w),v=[...k].map((c,i)=>SESLI.includes(c)?i:-1).filter(i=>i>=0),b=[0];for(let i=1;i<v.length;i++)b.push(v[i]-v[i-1]===1?v[i]:v[i]-1);b.push(w.length);return b.slice(1).map((e,i)=>w.slice(b[i],e)).filter(Boolean)}
const cumleli=c=>c.split(" ").map(w=>{const m=w.match(/^(.*?)([.,!?]*)$/);return heceli(m[1],bol(m[1]))+m[2]}).join(" ");
const goster=i=>{if(i!=="ada")window.__perde?.(0);for(const e of ["ev","oyun","ada","panel","giz"])$(e).hidden=e!==i};
const yolcular=()=>liste().flatMap(o=>o.yol||[]);

function evCiz(){izle(null);goster("ev");say();
  $("selam").textContent=ayar?.ad?`Merhaba ${ayar.ad}!`:"Merhaba!";const y=yolcular();
  if(!$("sahne").classList.contains("uc3"))$("sahne").innerHTML=`<div class="ray">${son(y,2).map((h,i)=>`<div class="vagon" style="--r:${RENK[i]}">${R(h)}</div>`).join("")}${LOKO()}</div>`;
  $("oyunlar").innerHTML=(odak()?ODAK:DENGE).filter(acik).map(k=>[k,OYUN[k]]).map(([k,[a,r]])=>`<button data-o="${k}">${R(r)}${a}</button>`).join("");
  $("album").innerHTML=R("panda")+`Yolcular: ${new Set(y).size}`;$("veli").innerHTML=R("_kilit")+"Veli";window.__uc?.evde()}
const ODAK=["birles","cek","adim","hikaye","vagon","hece","dikte","ciz"],DENGE=["ses","hece","vagon","oku","cumle","hikaye","dikte","ciz"],odak=()=>ayar?.odak!=="denge";
const acik=k=>!ayar||(k==="cumle"||k==="adim"?D.cum.some(x=>biliyor(x.c)):k==="hikaye"?D.hik.some(hOk):true);
const hOk=h=>h.s.every(x=>biliyor(x.m))&&biliyor(h.ad);

/* ---------- oyun altyapısı ---------- */
let otr=null,sure0=0,soruSes=[],tur=0;
/* oyun takibi: hangi oyun, ne kadar, bitti mi; yalnız ekran açık ve çocuk etkinken sayar */
const IZAD={ada:"Ada macerası",yaris:"Hece yarışı",seruven:"Hayatta Kal",zaman:"Zaman Yolcusu",sefer:"Hece treni",serbest:"Kısa okuma oyunları",adalet:"Adalet Ekibi",vahsi:"Vahşi Ada",makine:"İş Makineleri",dunya:"Dünya Turu",insa:"Blok Dünya",meslek:"Meslekler",arena:"Gece Kampı",ok:"Ok Bulmacası",blok:"Blok Patlat",fener:"Karanlık oda",dev:"Uyuyan dev",dene:"Tahmin deneyleri",kosu:"Gölgeden kaç",devre:"Yol kurma",boss:"Gölge savaşı",lab:"Laboratuvar",patlat:"Hece patlat",sira:"Sıralama",icat:"İcat atölyesi",bag:"Eşleme",mevsim:"Mevsimler",dedektif:"Dedektif"};
let iz=null,izT=0,izE=Date.now();for(const e of["pointerdown","keydown"])addEventListener(e,()=>izE=Date.now(),true);
const izgun=()=>{const x=new Date;return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
function izle(ad){if(iz===ad)return;if(iz&&izT)yerel();iz=ad;if(!ad||!ayar)return;ayar.iz=ayar.iz||{};const e=ayar.iz[ad]||(ayar.iz[ad]={n:0,b:0,sn:0,g:{}});e.n++;e.son=Date.now();yerel()}
const izBit=()=>{const e=iz&&ayar?.iz?.[iz];if(e){e.b++;yerel()}};
setInterval(()=>{if(!iz||!ayar?.iz?.[iz]||document.hidden||Date.now()-izE>45000)return;const e=ayar.iz[iz],g=izgun();e.sn+=5;e.g[g]=(e.g[g]||0)+5;const h=ayar.izs=ayar.izs||{};const s=new Date().getHours();h[s]=(h[s]||0)+5;const k=Object.keys(e.g).sort();if(k.length>60)delete e.g[k[0]];if((izT+=5)%15===0)yerel()},5000);
/* sevme puanı: süre, geri dönme ve bitirme birlikte */
const izPuan=e=>e.sn/60*(.5+.5*e.b/Math.max(1,e.n))+Math.min(e.n,20)*.6,sevilen=()=>Object.entries(ayar?.iz||{}).filter(([,e])=>e.n>=2&&e.sn>=60).sort((a,b)=>izPuan(b[1])-izPuan(a[1])).map(([k])=>k);
function basla(tip){if(tip!=="gizem"&&tip!=="olcum")izle(tip);const n=new Date;otr={id:n.getTime().toString(36)+Math.random().toString(36).slice(2,6),bas:n.getTime(),sn:0,tip,oy:[],yol:[],k:[]}}
const kaydet=k=>{const ms=Math.min(60000,Date.now()-sure0);otr.sn=Math.round(otr.sn+ms/1000);otr.k.push({...k,...(window.__uc?.etiket()||{}),ms});otYaz(otr);say()};
const soru=(html,...ses)=>{$("alan").innerHTML=html;$("alan").scrollTop=0;soruSes=ses;sure0=Date.now();$("dinle").style.visibility=ses.length?"":"hidden";return ses.length?cal(...ses):0};
const canli=t=>t===tur;
function secmeli({ust,ses=[],giris,dizi,dogru,html,tek,kayit,sonra=[],bitince}){return new Promise(async bitti=>{
  const t=tur,yan=[];
  soru(`${ust}<div class="secs ${tek?"tek":""}">${dizi.map((s,i)=>`<button class="sec" data-i="${i}">${html(s)}</button>`).join("")}</div>`,...ses);
  if(giris)cal(giris,...ses);
  const bl=[...$("alan").querySelectorAll(".sec")];let kilit=false;
  bl.forEach(b=>b.onclick=async()=>{if(kilit||b.classList.contains("y"))return;const s=dizi[b.dataset.i];
    if(s===dogru){kilit=true;b.classList.remove("bak");b.classList.add("ok");dogruSes();kaydet({...kayit(yan),o:yan.length?0:1});bitince&&bitince();await bek(350);if(!canli(t))return;await cal(...sonra,...(yan.length?[]:Math.random()<.5?[bravo()]:[]));await bek(350);if(canli(t))bitti()}
    else{yan.push(s);b.classList.add("y");tik();if(yan.length>=2){bl[dizi.indexOf(dogru)].classList.add("bak");cal("u:goster",...ses)}else cal(tekrar(),...ses)}})})}
const yanlisHarf=l=>{const g=ayar.h.filter(x=>x!==l),y=g.filter(x=>YAKIN[l].includes(x)),d=kar(g.filter(x=>!y.includes(x)));return [...kar(y).slice(0,2),...d].slice(0,3)};
const harfSoru=l=>{let a=KEL.filter(x=>x.w[0]===l&&kel(x.w)),k="bas";const b=KEL.filter(x=>x.w.endsWith(l));if(!a.length||(b.length&&durum(ist["h:"+l])==="iyi"&&Math.random()<.5)){if(b.length){a=b;k="son"}}return{w:kar(a)[0].w,k}};

const OY={
async ses(ilk){const n=6,hs=sec(ayar.h,"h",Math.min(n,ayar.h.length));for(const[i,l]of hs.entries()){const{w,k}=harfSoru(l);
  await secmeli({ust:`<div class="soru">${R(w)}<div class="kelime" id="cv" style="font-size:44px">&nbsp;</div></div>`,giris:i||!ilk?0:"u:ses",ses:["k:"+w,200,"u:"+k],dizi:kar([l,...yanlisHarf(l)]),dogru:l,html:kac,kayit:y=>({t:"h",s:l,x:y.map(c=>[l,c])}),sonra:["k:"+w],
   bitince(){const p=k==="bas"?0:w.length-1;$("cv").innerHTML=[...w].map((c,i)=>i===p?`<span class="h0">${c}</span>`:c).join("")}})}},
async hece(ilk){const hv=[];for(const k of kelimeler())k.h.forEach((h,i)=>{if(h.length>1&&h[0]!=="ğ"&&k.h.length>1&&!hv.some(x=>x.h===h))hv.push({h,k,i})});const q=sec(hv,"s",6,x=>x.h);
  for(const[i,{h,k,i:p}]of q.entries()){
   await secmeli({ust:`<div class="soru">${R(k.w)}<div class="kutu">${k.h.map((x,j)=>`<span class="${j===p?"b":""}" ${j===p?'id="cv"':""}>${j===p?"?":x}</span>`).join("")}</div></div>`,giris:i||!ilk?0:"u:hece",ses:["k:"+k.w,250,"s:"+h],dizi:kar([h,...yanlisHece(h,k,p)]),dogru:h,html:kac,kayit:y=>({t:"s",s:h,x:y.map(c=>[h,c])}),sonra:["s:"+h,"k:"+k.w],bitince(){$("cv").textContent=h}})}},
async vagon(ilk){const q=sec(kelimeler().filter(k=>k.h.length>1),"b",5,x=>x.w);for(const[i,k]of q.entries())await dizme(k,k.h,"b",i||!ilk?0:"u:vagon")},
async dikte(ilk){const q=sec(kelimeler().filter(k=>k.w.length<=6),"y",4,x=>x.w);for(const[i,k]of q.entries())await dizme(k,[...k.w],"y",i||!ilk?0:"u:dikte")},
async birles(ilk){ // önce örnek (birleştir, duy), sonra kendi okuması (yazıdan sese)
  const hv=heceHavuz(),q=sec(hv,"j",5),yeni=q.filter(h=>durum(ist["j:"+h])!=="iyi").slice(0,3);
  for(const[i,h]of yeni.entries()){const t=tur;await cekme([...h],"",i||!ilk?0:"u:birles");if(!canli(t))return;await cal("s:"+h,350,"s:"+h);await bek(300);if(!canli(t))return}
  for(const[i,h]of kar(q).entries()){const t=tur;await cekme([...h],"",i?0:"u:sen");if(!canli(t))return;await hangiSes(h,hv);if(!canli(t))return}},
async cek(ilk){const p=kelimeler(),q=sec(p.filter(k=>k.h.length>1),"k",5,x=>x.w);for(const[i,k]of q.entries()){const t=tur;let ip=0;
  await cekme(k.h,"",i||!ilk?0:"u:cek");if(!canli(t))return;await bek(350);
  const s=secmeli({ust:`<div class="soru"><div class="kelime">${heceli(k.w,k.h)}</div>${IPUCU}</div>`,dizi:kar([k,...benzer(k,p)]),dogru:k,html:x=>R(x.w),kayit:y=>({t:"k",s:k.w,x:y.map(c=>[k.w,c.w]),i:ip}),sonra:["k:"+k.w]});
  $("ipucu").onclick=()=>{ip=1;cal(...k.h.flatMap(h=>["s:"+h,150]))};await s}},
async adim(ilk){const q=sec(D.cum.filter(x=>biliyor(x.c)),"c",3,x=>x.c);for(const[i,c]of q.entries()){const t=tur,w=c.c.split(" ");let ip=0;
  await new Promise(b=>{let n=1;
   soru(`<div class="soru"><div class="cumle adimlar"></div>${IPUCU}</div><button class="but" id="ileri">Okudum</button>`);if(!i&&ilk)cal("u:adim");
   const y=()=>{$("alan").querySelector(".adimlar").innerHTML=Array.from({length:n},(_,j)=>`<div ${j===n-1?"":'class="onceki"'}>${cumleli(w.slice(0,j+1).join(" "))}</div>`).join("")};y();
   $("ipucu").onclick=()=>{ip=1;cal("c:"+c.c)};$("ileri").onclick=()=>{sus();tik();if(n<w.length){n++;y()}else b()}});if(!canli(t))return;
  let ok=1;const ust=`<div class="soru"><div class="cumle">${cumleli(c.c)}</div></div>`;
  for(const[s,dg,yl]of[["kim",c.k,[c.yk,c.n]],["ne",c.n,[c.yn,c.k]]]){await secmeli({ust,ses:["u:"+s],dizi:kar([dg,...yl]),dogru:dg,html:x=>R(x),kayit:y=>{if(y.length)ok=0;return{t:"a",s:c.c+" "+(s==="kim"?"Kim?":"Ne?"),x:y.map(z=>[dg,z])}}});if(!canli(t))return}
  sure0=Date.now();kaydet({t:"c",s:c.c,x:[],o:ok,i:ip});await cal("c:"+c.c);if(!canli(t))return}},
async oku(ilk){const p=kelimeler(),q=sec(p,"k",6,x=>x.w);for(const[i,k]of q.entries()){let ip=0;
    const s=secmeli({ust:`<div class="soru"><div class="kelime">${heceli(k.w,k.h)}</div>${IPUCU}</div>`,giris:i||!ilk?0:"u:oku",dizi:kar([k,...benzer(k,p)]),dogru:k,html:x=>R(x.w),kayit:y=>({t:"k",s:k.w,x:y.map(c=>[k.w,c.w]),i:ip}),sonra:["k:"+k.w]});
  $("ipucu").onclick=()=>{ip=1;cal(...k.h.flatMap(h=>["s:"+h,150]))};await s}},
async cumle(ilk){const q=sec(D.cum.filter(x=>biliyor(x.c)),"c",4,x=>x.c);for(const[i,c]of q.entries()){let ip=0;const d=[c.k,c.n];
  const s=secmeli({ust:`<div class="soru"><div class="cumle">${cumleli(c.c)}</div>${IPUCU}</div>`,giris:i||!ilk?0:"u:cumle",tek:1,dizi:kar([d,[c.yk,c.n],[c.k,c.yn]]),dogru:d,html:x=>x.map(y=>R(y)).join(""),kayit:y=>({t:"c",s:c.c,x:y.map(z=>[d.join(" + "),z.join(" + ")]),i:ip}),sonra:["c:"+c.c]});
  $("ipucu").onclick=()=>{ip=1;cal("c:"+c.c)};await s}},
async hikaye(ilk){const h=D.hik.filter(hOk);if(!h.length)return;const ok=liste().flatMap(o=>(o.k||[]).filter(k=>k.t==="o").map(k=>k.s)),n=x=>ok.filter(y=>y===x.ad).length;const H=h.sort((a,b)=>n(a)-n(b)||a.g-b.g)[0];const yr=[];
  for(const[i,s]of H.s.entries()){const t=tur;await new Promise(b=>{soru(`${i?"":`<h1 style="color:#0c3552;font-size:40px">${kac(H.ad)}</h1>`}<div class="soru"><div class="resimler">${s.r.map(x=>R(x)).join("")}</div><div class="sayfa">${s.m.split(" ").map(w=>`<button data-w="${kac(w.replace(/[.,!?]/g,""))}">${cumleli(w)}</button>`).join(" ")}</div></div><button class="but" id="ileri">${i===H.s.length-1?"Bitti":"Sonraki"}</button>`);
    if(!i)cal("u:hikaye");for(const w of $("alan").querySelectorAll("[data-w]"))w.onclick=()=>{const k=w.dataset.w,a=k==="Ali"||k==="Nil"?k:kuc(k);w.classList.add("y");if(!yr.includes(a))yr.push(a);cal("k:"+a)};
    $("ileri").onclick=async()=>{const ms=Date.now()-sure0;otr.sn+=Math.round(Math.min(60000,ms)/1000);$("ileri").disabled=true;await cal("c:"+s.m);if(canli(t))b()}})}
  sure0=Date.now();kaydet({t:"o",s:H.ad,o:1,yr});
  for(const q of H.q)await secmeli({ust:`<div class="soru"><div class="cumle">${kac(q.m)}</div></div>`,ses:["c:"+q.m],dizi:kar(q.r),dogru:q.r[0],html:x=>R(x),kayit:y=>({t:"a",s:H.ad+": "+q.m,x:y.map(c=>[q.r[0],c])})})},
async ciz(ilk){const q=sec(ayar.h,"z",2);let i=0;for(const l of q){for(const b of[l,l==="i"?"İ":l==="ı"?"I":l.toUpperCase()])if(HARF[b])await cizim(b,l,!i++&&ilk)}}
};
const benzer=(k,p)=>{const puan=x=>(x.w[0]===k.w[0]?2:0)+(x.w.at(-1)===k.w.at(-1)?1:0)+(Math.abs(x.w.length-k.w.length)<2?1:0)+Math.random();return p.filter(x=>x!==k).map(x=>[puan(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1])};
// iki harfliler önce; kapalı hece (an) açık heceden (na) önce, MEB sırası
const heceHavuz=()=>{const a=D.net.filter(biliyor),z=h=>Math.max(...[...h].map(c=>D.G.findIndex(g=>g.includes(c)))),i2=a.filter(h=>h.length===2),hazir=i2.filter(h=>durum(ist["j:"+h])==="iyi").length>=8;return(hazir?a:i2).sort((x,y)=>x.length-y.length||z(x)-z(y)||SESLI.includes(y[0])-SESLI.includes(x[0]))};
function cekme(par,ust,giris){return new Promise(bitti=>{const T=tur;
  soru(`${ust}<div class="cek" id="cek"><div class="cekp">${par.map((x,i)=>`<span class="h${i%2}">${kac(x)}</span>`).join("")}</div><div class="ray cekr"><div id="cl">${LOKO("k")}</div></div></div>`);if(giris)cal(giris);
  const e=$("cek"),sp=[...e.querySelectorAll("span")],G=Math.min(90,(e.clientWidth-40-sp.reduce((a,x)=>a+x.offsetWidth,0))/par.length);let p=0,x0=null,son_=false;
  const koy=()=>{e.querySelector(".cekp").style.gap=G*(1-p)+"px";$("cl").style.transform=`translateX(${p*(e.clientWidth-116)}px)`;sp.forEach((x,i)=>x.classList.toggle("yan",p>0&&p>=i/par.length*.9))};koy();
  const bit=async()=>{if(son_)return;son_=true;p=1;koy();e.classList.add("bitis");dogruSes();await bek(650);if(canli(T))bitti()};
  e.onpointerdown=v=>{x0=v.clientX-p*(e.clientWidth-116);e._x=v.clientX;try{e.setPointerCapture(v.pointerId)}catch{}};
  e.onpointermove=v=>{if(x0===null||son_)return;p=Math.max(p,Math.min(1,(v.clientX-x0)/(e.clientWidth-116)));koy();if(p>.96)bit()};
  e.onpointerup=e.onpointercancel=v=>{if(x0!==null&&Math.abs(v.clientX-e._x)<8&&!son_){const a=()=>{if(son_||!canli(T))return;p+=.02;koy();p>=1?bit():requestAnimationFrame(a)};a()}x0=null}})}
// yazılı heceyi oku, üç sesten doğrusunu seç
function hangiSes(h,hv){return new Promise(bitti=>{const t=tur,ters=[...h].reverse().join(""),ort=x=>[...x].filter(c=>h.includes(c)).length,ad=hv.filter(x=>x!==h&&x!==ters&&x.length===h.length).map(x=>[ort(x)+Math.random(),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  const d=kar([h,...(hv.includes(ters)&&ters!==h?[ters]:[]),...ad].slice(0,3)),yan=[];let sc=null,kilit=false;
  soru(`<div class="soru"><div class="kelime">${ayar.renk===false?h:[...h].map((c,i)=>`<span class="h${i%2}">${c}</span>`).join("")}</div></div><div class="secs sesli">${d.map((x,i)=>`<button class="sec" data-i="${i}" aria-label="${i+1}. ses">${SESI}</button>`).join("")}</div><button class="but" id="onay" disabled>Bu!</button>`);
  const bl=[...$("alan").querySelectorAll(".sec")];
  bl.forEach((b,i)=>b.onclick=()=>{if(kilit||b.classList.contains("y"))return;sc=i;bl.forEach(x=>x.classList.toggle("sc",x===b));$("onay").disabled=false;cal("s:"+d[i])});
  $("onay").onclick=async()=>{if(kilit||sc===null)return;const x=d[sc];bl[sc].classList.remove("sc","bak");
    if(x===h){kilit=true;bl[sc].classList.add("ok");dogruSes();kaydet({t:"j",s:h,x:yan.map(c=>[h,c]),o:yan.length?0:1});await bek(350);await cal("s:"+h,...(yan.length?[]:[bravo()]));await bek(250);if(canli(t))bitti()}
    else{yan.push(x);bl[sc].classList.add("y");sc=null;$("onay").disabled=true;tik();if(yan.length>=2){bl[d.indexOf(h)].classList.add("bak");cal("u:goster","s:"+h)}else cal(tekrar())}}})}
const SESI='<svg viewBox="0 0 24 24" fill="none" stroke="#1456c4" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path fill="#1456c4" d="M3 9.5v5h4l5 4v-13l-5 4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
const IPUCU=`<button class="but mini" id="ipucu">${R("_kulak")}Yardım</button>`;
function yanlisHece(h,k,p){const s=new Set,ek=x=>{if(x!==h&&!s.has(x)&&[...x].some(c=>SESLI.includes(c))&&!kel(k.h.map((y,j)=>j===p?x:y).join("")))s.add(x)},H=ayar.h;
  ek([...h].reverse().join(""));for(const d of kar([...h].map((c,i)=>i))){const c=h[d],sv=SESLI.includes(c),ad=kar(H.filter(x=>SESLI.includes(x)===sv&&x!==c));ad.sort((a,b)=>YAKIN[c].includes(b)-YAKIN[c].includes(a));for(const x of ad.slice(0,2))ek(h.slice(0,d)+x+h.slice(d+1))}
  const a=[...s];return[a[0],...kar(a.slice(1))].slice(0,3)}
function dizme(k,par,t,giris){return new Promise(bitti=>{const T=tur,ses=["k:"+k.w],hx=[],hr=t==="y";let p=0,yan=0;
  let ek=hr?yanlisHarf(par[0]).concat(yanlisHarf(par.at(-1))).filter(x=>!par.includes(x)):yanlisHece(k.h[0],k,0);ek=[...new Set(ek)].slice(0,hr?2:1);
  const tas=kar([...par,...ek]);
  soru(`<div class="soru">${R(k.w)}</div>${hr?`<div class="soru"><div class="kutu">${par.map((_,i)=>`<span data-p="${i}"></span>`).join("")}</div></div>`:`<div class="ray vkel" id="tr" style="flex:none">${par.map((_,i)=>`<div class="vagon" data-p="${par.length-1-i}" style="order:${i}"></div>`).join("")}<div style="order:9">${LOKO("k")}</div></div>`}<div class="par ${hr?"kucuk":""}">${tas.map(x=>`<button class="sec">${kac(x)}</button>`).join("")}</div>`,...ses);
  // vagonlar soldan sağa okunur
  const goz=i=>hr?$("alan").querySelector(`[data-p="${i}"]`):$("alan").querySelectorAll(".vagon")[i];const isaret=()=>{const g=goz(p);if(g)g.classList.add("b")};isaret();
  if(giris)cal(giris,...ses);
  for(const b of $("alan").querySelectorAll(".par .sec"))b.onclick=async()=>{if(p>=par.length)return;const x=b.textContent;
    if(x===par[p]){const g=goz(p);g.textContent=x;g.classList.add("d");g.classList.remove("b");b.style.visibility="hidden";b.classList.remove("bak");p++;yan=0;isaret();tik();
      if(p<par.length){if(!hr)cal("s:"+x);return}
      dogruSes();kaydet({t,s:k.w,x:hx,o:hx.length?0:1});if(!hr)await cal("s:"+x);await cal("k:"+k.w,...(hx.length?[]:[bravo()]));if(!canli(T))return;
      if(!hr){duduk();$("tr").classList.add("git");await bek(1500)}else await bek(300);if(canli(T))bitti()}
    else{hx.push([par[p],x]);yan++;b.classList.remove("y");void b.offsetWidth;b.classList.add("y");setTimeout(()=>b.classList.remove("y"),500);
      if(yan>=2){[...$("alan").querySelectorAll(".par .sec")].find(c=>c.textContent===par[p]&&c.style.visibility!=="hidden")?.classList.add("bak");cal("u:goster")}else cal(tekrar(),...ses)}}})}
function cizim(b,l,giris){return new Promise(bitti=>{const T=tur,{w}=(()=>{const a=KEL.filter(x=>x.w[0]===l);return a[0]||KEL.find(x=>x.w.includes(l))})(),yol=HARF[b];
  soru(`<div class="soru" style="grid-auto-flow:column;align-items:center;padding:6px 20px">${R(w,'style="width:64px"')}<div class="cumle">${kac(b)}</div></div><svg id="ciz" viewBox="-24 -42 120 196" role="img" aria-label="${kac(b)} harfini çiz"><g stroke-width="1.2" fill="none"><path stroke="#9cc3ee" d="M-24 0H96M-24 140H96" stroke-dasharray="3 3"/><path stroke="#9cc3ee" d="M-24 50H96"/><path stroke="#ef8f88" d="M-24 100H96"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="13">${yol.map(d=>`<path stroke="#dfe5f2" d="${d}"/>`).join("")}${yol.map((d,i)=>`<path class="z" data-i="${i}" stroke="#1456c4" d="${d}" visibility="hidden"/>`).join("")}</g><path id="ok" fill="none" stroke="#7d8ab0" stroke-width="1.8" stroke-dasharray="1 4" stroke-linecap="round"/><circle id="nok" r="7.5" fill="#e5322b"/></svg>`,"k:"+w);
  if(giris)cal("u:ciz","k:"+w);const S=$("ciz"),z=[...S.querySelectorAll(".z")];let i=0,kay=0,par,uz,yer,bas=false,dis=false;
  const yukle=()=>{const e=z[i];uz=e.getTotalLength();par=[];for(let a=0;a<=uz;a+=2)par.push(e.getPointAtLength(a));par.push(e.getPointAtLength(uz));yer=0;$("ok").setAttribute("d",yol[i]);nokta()};
  const nokta=()=>{const q=par[Math.min(yer,par.length-1)];$("nok").setAttribute("cx",q.x);$("nok").setAttribute("cy",q.y)};
  const ciz=()=>{const e=z[i];e.setAttribute("visibility","visible");e.style.strokeDasharray=`${yer*2} 999`;nokta()};
  const kn=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(S.getScreenCTM().inverse()),uzk=(a,c)=>Math.hypot(a.x-c.x,a.y-c.y);yukle();
  const ilerle=q=>{let en=-1;for(let j=yer;j<Math.min(par.length,yer+11);j++)if(uzk(par[j],q)<13)en=j;
    if(en>=0){dis=false;yer=en;ciz();if(yer>=par.length-3){z[i].style.strokeDasharray="none";z[i].setAttribute("visibility","visible");tik();bas=false;i++;i<z.length?yukle():son_()}}
    else if(!dis&&Math.min(...par.slice(Math.max(0,yer-12),yer+12).map(r=>uzk(r,q)))>22){dis=true;kay++}};
  const son_=async()=>{$("nok").remove();$("ok").remove();dogruSes();kaydet({t:"z",s:l,x:[],o:kay<=2?1:0,kay});await cal("k:"+w,bravo());await bek(200);if(canli(T))bitti()};
  S.onpointerdown=e=>{if(i>=z.length)return;try{S.setPointerCapture(e.pointerId)}catch{}const q=kn(e);if(uzk(par[yer],q)<20){bas=true;dis=false;ilerle(q)}else kay++};
  S.onpointermove=e=>{if(!bas)return;for(const v of(e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]))if(bas)ilerle(kn(v))};S.onpointerup=S.onpointercancel=()=>{bas=false}})}

/* ---------- sefer ---------- */
const yolCiz=(n,i)=>$("yol").innerHTML=Array.from({length:n},(_,j)=>`<i class="${j<i?"d":j===i?"s":""}"></i>`).join("");
const yeniYolcu=()=>{const v=new Set([...yolcular(),...otr.yol]),b=HAYVAN.filter(h=>!v.has(h)&&RESIM[h]);return (b.length?b:HAYVAN)[b.length?0:Math.random()*HAYVAN.length|0]};
async function sefer(tek){if(!ayar)return kur();ac();tur++;const t=tur;goster("oyun");basla(tek?"serbest":"sefer");
  const g=liste().filter(o=>o.tip==="sefer"&&o.oy?.length>3).length,ust=acik("hikaye");
  const d=tek?[tek]:odak()?["birles",g%2?"hece":"vagon","cek",...(acik("adim")?["adim"]:[]),ust&&g%3<2?"hikaye":"dikte"]:["ses","hece","vagon","oku",g%2?"ciz":"dikte",...(ust?[g%2?"cumle":"hikaye"]:[])];
  if(!tek){duduk()}
  for(const[i,o]of d.entries()){yolCiz(d.length,i);await OY[o](true);if(!canli(t))return;const h=yeniYolcu();otr.oy.push(o);otr.yol.push(h);otYaz(otr);yolCiz(d.length,i+1);
    await new Promise(b=>{soru(`<h1 style="color:#0c3552;font-size:40px">Yeni yolcu!</h1><div class="soru">${R(h)}<div class="kelime" style="font-size:44px">${heceli(h)}</div></div><div class="ray" id="tr">${son(otr.yol,3).map((x,j)=>`<div class="vagon" style="--r:${RENK[j]}">${R(x)}</div>`).join("")}${LOKO("k")}</div><button class="but" id="ileri">${i<d.length-1?"Devam":"Bitti"}</button>`,"u:yolcu","k:"+h);$("ileri").onclick=()=>{sus();b()}});if(!canli(t))return}
  izBit();if(tek){evCiz();return}
  soru(`<h1 style="color:#0c3552;font-size:46px">İstasyona vardık!</h1><div class="soru"><div class="resimler" style="flex-wrap:wrap">${otr.yol.map(x=>R(x,'style="width:72px"')).join("")}</div></div><div class="ray">${LOKO()}</div><button class="but" id="ileri">Tamam</button>`,"u:varis");duduk();
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<40;i++){const k=document.createElement("i");k.className="kon";k.style.cssText=`left:${Math.random()*100}vw;background:${RENK[i%5]};animation-delay:${Math.random()}s`;document.body.append(k);setTimeout(()=>k.remove(),4000)}
  $("ileri").onclick=()=>{sus();evCiz()}}

/* ---------- pencereler ---------- */
const pencere=(h,k="")=>{$("kapii").innerHTML=h;$("kapi").dataset.k=k;$("kapi").hidden=false},kapat=()=>{$("kapi").hidden=true;$("kapi").dataset.k=""};
const harfSec=(s,id)=>`<div class="harfler" id="${id}">${[...SIRA].map(l=>`<button type="button" class="${s.includes(l)?"sec1":""}" data-l="${l}"><b>${l}</b></button>`).join("")}</div>`;
function kur(){let s=[...SIRA.slice(0,12)];pencere(`<h2>Trene hoş geldiniz</h2><p>Bu ekranı veli doldurur, bir kez açılır.</p><label for="kad">Çocuğun adı</label><input id="kad" maxlength="20" autocomplete="off"><p style="margin-top:14px">Okulda <b>en son</b> hangi harfi öğrendi? Ona dokunun. Harfler MEB programındaki sırada.</p><div id="khar">${harfSec(s,"kh")}</div><button class="but" id="kok" style="width:100%;margin-top:16px">Başla</button>`,"kur");
  try{$("kad").value=sessionStorage.getItem("ad")||""}catch{}$("kad").oninput=()=>{try{sessionStorage.setItem("ad",$("kad").value)}catch{}};
  const bag=()=>$("kh").onclick=e=>{const b=e.target.closest("[data-l]");if(!b)return;s=[...SIRA.slice(0,Math.max(4,SIRA.indexOf(b.dataset.l)+1))];$("khar").innerHTML=harfSec(s,"kh");bag()};bag();
  $("kok").onclick=()=>{ac();ayar={ad:$("kad").value.trim(),h:s,renk:true};ayarYaz();kapat();evCiz();cal("u:hosgeldin")}}
function veliKapi(){const a=6+(Math.random()*4|0),b=3+(Math.random()*6|0);pencere(`<h2>Veli girişi</h2><p>${a} × ${b} kaç eder?</p><form id="vf"><input id="vc" inputmode="numeric" autocomplete="off" aria-label="Cevap"><div class="sira"><button class="dug ana">Aç</button><button type="button" class="dug" id="vk">Vazgeç</button></div></form>`);$("vc").focus();$("vk").onclick=kapat;$("vf").onsubmit=e=>{e.preventDefault();if(+$("vc").value===a*b){kapat();panel("ozet")}else{$("vc").value="";$("vc").placeholder="Tekrar deneyin"}}}
function album(){const v=new Set(yolcular());pencere(`<h2>Yolcularım</h2><div id="albumk">${HAYVAN.filter(h=>RESIM[h]).map(h=>`<button style="background:none;padding:0" ${v.has(h)?`data-h="${h}" aria-label="${h}"`:"disabled"}>${R(h,v.has(h)?"":'class="yok"')}</button>`).join("")}</div><button class="but" id="ak" style="width:100%">Tamam</button>`);$("ak").onclick=()=>{sus();kapat()};for(const b of $("albumk").querySelectorAll("[data-h]"))b.onclick=()=>cal("k:"+b.dataset.h)}

/* ---------- veli paneli ---------- */
const SEK={ozet:"Özet",merdiven:"Okuma merdiveni",kule:"Işık Kulesi",oyunlar:"Oyun raporu",harf:"Harfler",hata:"Hatalar",birlikte:"Birlikte oku",ayar:"Ayarlar"},yuz=x=>"%"+Math.round(x*100),gunAd=t=>new Date(t).toLocaleDateString("tr-TR",{day:"numeric",month:"long"}),gk=t=>new Date(t).toDateString();
function karis(ks,turler){const m={};for(const k of ks)if(!turler||turler.includes(k.t))for(const[a,b]of k.x||[]){const s=a+"|"+b;m[s]=(m[s]||0)+1}return Object.entries(m).map(([s,n])=>({a:s.split("|")[0],b:s.split("|")[1],n})).sort((a,b)=>b.n-a.n)}
function harfOzet(){const m={};for(const l of SIRA)m[l]=[];for(const k of kayit()){if(k.t==="h")m[k.s]?.push(k.o);if(k.t==="y"){const y=new Set((k.x||[]).map(x=>x[0]));for(const l of new Set(k.s))m[l]?.push(y.has(l)?0:1)}}return m}
function oneriler(){const m=harfOzet(),ks=kayit(),o=[],zor=ayar.h.filter(l=>m[l].length>=2&&durum(m[l])==="zor");
  if(!ks.length)return["Önce çocuğunuzla bir sefer tamamlayın. Öneriler sonuçlara göre burada oluşur."];
  const ky=karis(ks,["h","y"]).filter(x=>x.n>=2&&x.a.length===1)[0];if(ky)o.push(`<b>${kac(ky.a)}</b> yerine <b>${kac(ky.b)}</b> seçiyor (${ky.n} kez). İki harfi aynı anda çalıştırmayın. Önce ${kac(ky.a)} harfini tek başına pekiştirin, birkaç gün sonra ikisini yan yana sorun.`);
  for(const l of zor.slice(0,2)){const w=KEL.filter(k=>k.w.includes(l)&&biliyor(k.w)).slice(0,4).map(k=>k.w);o.push(`<b>${l}</b> harfinde zorlanıyor.${w.length?` Şu kelimeleri birlikte okuyun: ${w.join(", ")}.`:""} Harfi tuz ya da un üzerinde parmağıyla yazdırın.`)}
  const jj=son(ks.filter(x=>x.t==="j"),15);if(jj.length>=5&&oran(jj.map(x=>x.o))<.7){const z=kotu("j").filter(x=>durum(x.o)!=="iyi").slice(0,4).map(x=>x.s);o.push(`Harfleri birleştirirken takılıyor${z.length?` (${z.map(kac).join(", ")})`:""}. Bu heceleri kâğıda büyük yazın. Parmağını ilk harften ikinciye kaydırırken sesi kesmeden uzatsın: “aaan”.`)}
  const ters=karis(ks,["s","j"]).filter(x=>x.a===[...x.b].reverse().join(""));const tn=ters.reduce((a,x)=>a+x.n,0);if(tn>=2)o.push(`Heceyi ters okuyor (örneğin <b>${kac(ters[0].a)}</b> yerine <b>${kac(ters[0].b)}</b>, toplam ${tn} kez). Okurken parmağıyla soldan sağa izlemesini isteyin.`);
  const k=ks.filter(x=>x.t==="k"),yd=son(k,20).filter(x=>x.i).length;if(k.length>=10&&yd>=8)o.push(`Son kelimelerin çoğunda yardım düğmesine bastı (${Math.min(20,k.length)} kelimede ${yd}). Önce kendisi denesin, sonra yardım istesin.`);
  const an=ks.filter(x=>x.t==="a");if(an.length>=4&&oran(an.map(x=>x.o))<.6)o.push("Okuyor ama anlatılanı kaçırabiliyor. Her cümleden sonra “Kim, ne yaptı?” diye sorun.");
  {const n=window.__uc?.simdi?.(),b=window.__uc?.BAS?.[n];if(b)o.push(`Okuma merdiveninde <b>${n}. basamakta: ${b.ad}</b> (${b.or}). ${b.ev}`)}
  if(!o.length&&ks.length<60)o.push("Henüz sonuç az. Birkaç sefer daha tamamlanınca takıldığı yerler burada belirginleşir.");
  if(!o.length)o.push("Belirgin bir takılma görünmüyor. Öğretmeni yeni harfe geçtiyse Ayarlar bölümünden ekleyin.");return o}
function rapor(){const ks=kayit(),m=harfOzet(),g=d=>ayar.h.filter(l=>durum(m[l])===d).join(", ")||"yok",ol=liste().filter(o=>o.tip==="olcum");
  const kz=karis(ks,["h","y"]).filter(x=>x.a.length===1).slice(0,5).map(x=>`${x.a} yerine ${x.b} (${x.n})`).join(", ")||"yok",yk=kotu("k").slice(0,10).map(x=>x.s).join(", ")||"yok";
  return`${ayar.ad||"Öğrenci"} - okuma çalışması özeti (${new Date().toLocaleDateString("tr-TR")})
Çalıştığı gün: ${new Set(liste().map(o=>gk(o.bas))).size}, toplam soru: ${ks.filter(k=>k.t!=="o").length}
${Object.entries(TUR).filter(([t])=>!"qfer".includes(t)).map(([t,a])=>{const x=ks.filter(k=>k.t===t);return x.length?`${a}: ilk denemede ${yuz(oran(x.map(k=>k.o)))} (${x.length} soru)`:""}).filter(Boolean).join("\n")}
Oturan harfler: ${g("iyi")}
Zorlandığı harfler: ${g("zor")}
Karıştırdıkları: ${kz}
Yanlış okuduğu kelimeler: ${yk}${ol.length?`
Sesli okuma: ${son(ol,3).map(o=>`${gunAd(o.bas)} ${o.kelime} kelimede ${o.yanlis.length} yanlış`).join("; ")}`:""}`}
function kotu(t){const m={};for(const k of kayit())if(k.t===t){const e=m[k.s]||(m[k.s]={s:k.s,n:0,y:0,x:{},o:[]});e.n++;e.o.push(k.o);if(!k.o)e.y++;for(const[,b]of k.x||[])e.x[b]=(e.x[b]||0)+1}return Object.values(m).filter(e=>e.y).sort((a,b)=>b.y/b.n*Math.min(b.n,4)-a.y/a.n*Math.min(a.n,4))}
let sekme="ozet";
function panel(s){izle(null);sekme=s;tur++;sus();goster("panel");say();$("sek").innerHTML=Object.entries(SEK).map(([k,a])=>`<button role="tab" data-s="${k}" aria-selected="${k===s}">${a}</button>`).join("");P[s]($("pic"));$("panel").scrollTop=0}
const bos=`<div class="bos"><h3>Henüz sonuç yok</h3><p>Çocuğunuz ilk seferini tamamlayınca sonuçlar burada görünür. Bir seferde yaklaşık 30 soru vardır.</p></div>`;
const P={
oyunlar(e){const L=Object.entries(ayar.iz||{}).filter(([,x])=>x.sn||x.n).sort((a,b)=>b[1].sn-a[1].sn),h=Date.now()-7*864e5,hf=x=>Object.entries(x.g).filter(([g])=>+new Date(g)>h).reduce((a,[,s])=>a+s,0),dk=s=>s<60?"1 dk’dan az":Math.round(s/60)+" dk",mx=Math.max(60,...L.map(([,x])=>x.sn)),sv=sevilen(),yarim=L.filter(([,x])=>x.n>=3&&x.b/x.n<.4),st=Object.entries(ayar.izs||{}).sort((a,b)=>b[1]-a[1])[0];
  const hafta=k=>{const d=new Date(k);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toDateString()},W={};for(const k of kayit()){if(k.t==="o")continue;const w=W[hafta(k.g)]||(W[hafta(k.g)]={t:k.g,ok:[],an:[],du:[],be:[]});("qf".includes(k.t)?w.du:k.t==="r"?w.be:k.t==="e"?[]:"ac".includes(k.t)?w.an:w.ok).push(k.o)}const HW=Object.values(W).sort((a,b)=>a.t-b.t).slice(-8),yz=a=>a.length>4?yuz(oran(a)):"–";
  e.innerHTML=`<h2>Hangi oyunu ne kadar oynuyor?</h2><p>Süre yalnız ekran açık ve çocuk dokunurken sayılır.</p>${L.length?`<div class="rak"><div><b>${dk(L.reduce((a,[,x])=>a+x.sn,0))}</b>toplam oyun</div><div><b>${dk(L.reduce((a,[,x])=>a+hf(x),0))}</b>son 7 gün</div>${st?`<div><b>${st[0]}.00</b>en çok oynadığı saat</div>`:""}</div>${L.map(([k,x])=>`<div class="cub"><span>${sv.indexOf(k)>=0&&sv.indexOf(k)<3?"★ ":""}${IZAD[k]||k}</span><u><i style="width:${x.sn/mx*100}%"></i></u><span>${dk(x.sn)}</span></div><small style="color:var(--soluk)">${x.n} kez açtı, ${x.b} kez bitirdi. Son 7 gün: ${dk(hf(x))}</small>`).join("")}
  <h2>Ne anlatıyor?</h2>${sv.length?`<div class="oner"><b>En çok sevdikleri:</b> ${sv.slice(0,3).map(k=>IZAD[k]).join(", ")}. Yeni okuma basamağı ve yoklamalar önce bu oyunların kapısında çıkar.</div>`:""}${yarim.length?`<div class="oner"><b>Sık yarım bıraktıkları:</b> ${yarim.map(([k])=>IZAD[k]).join(", ")}. Zor ya da sıkıcı geliyor olabilir. Birlikte bir kez oynayıp bakın.</div>`:""}`:'<div class="bos"><h3>Henüz kayıt yok</h3><p>Çocuğunuz oynadıkça burada birikir.</p></div>'}
  <h2>Haftalık gelişim</h2><p>İlk denemede doğru oranı. En az 5 soru olan alan gösterilir.</p>${HW.length?`<div style="overflow-x:auto"><table class="gtab"><tr><th>Hafta</th><th>Okuma</th><th>Anlama</th><th>Mantık, ilişki</th><th>Durup bekleme</th></tr>${HW.map(w=>`<tr><td>${gunAd(w.t)}</td><td>${yz(w.ok)}</td><td>${yz(w.an)}</td><td>${yz(w.du)}</td><td>${yz(w.be)}</td></tr>`).join("")}</table></div>`:"<p>Henüz yok.</p>"}
  <h2>Oyunu geliştirmek için rapor</h2><p>Sonuçlar yalnız bu telefonda durur. Oyunu güncelletmek istediğinizde bu metni kopyalayıp bana yapıştırın. Çocuğun adı yazılmaz.</p><textarea id="grap" readonly style="min-height:200px;font-size:14px"></textarea><div class="sira"><button class="dug ana" id="gkop">Raporu kopyala</button></div>`;
  const m=window.__uc.O.merdiven(),kr=t=>kotu(t).slice(0,8).map(x=>x.s).join(", ")||"yok";$("grap").value=`HECE TRENİ OYUN RAPORU ${izgun()}\nTelefon: ${telBilgi()}\nÇalıştığı gün: ${new Set(liste().map(o=>gk(o.bas))).size}\nHarfler: ${ayar.h.join("")}\nOkuma basamağı: ${window.__uc.simdi()} (${Object.values(m).map(x=>x.n+":"+x.durum+" "+x.dog+"/"+x.top).join(", ")})\nOyunlar (dakika, açma, bitirme, son 7 gün):\n${L.map(([k,x])=>`- ${IZAD[k]||k}: ${Math.round(x.sn/60)} dk, ${x.n}, ${x.b}, ${Math.round(hf(x)/60)} dk`).join("\n")||"- yok"}\nBeceriler (ilk denemede doğru, son 30):\n${Object.entries(TUR).map(([t,a])=>{const x=son(kayit().filter(k=>k.t===t),30);return x.length?`- ${a}: ${yuz(oran(x.map(k=>k.o)))} (${x.length})`:""}).filter(Boolean).join("\n")}\nZor heceler: ${kr("j")} / ${kr("s")}\nZor kelimeler: ${kr("k")}\nSaatler: ${Object.entries(ayar.izs||{}).map(([s,v])=>s+":00 "+Math.round(v/60)+"dk").join(", ")||"yok"}`;
  $("gkop").onclick=async()=>{try{await navigator.clipboard.writeText($("grap").value);$("gkop").textContent="Kopyalandı"}catch{$("grap").select();$("gkop").textContent="Metin seçildi, elle kopyalayın"}}},
kule(e){e.innerHTML=window.__uc.giz.panel();window.__uc.giz.panelBag(e,()=>{const y=$("panel").scrollTop;P.kule(e);$("panel").scrollTop=y})},
merdiven(e){e.innerHTML=window.__uc.merdiven()},
ozet(e){const L=liste(),ks=kayit().filter(k=>k.t!=="o"),h=Date.now()-7*864e5,b=L.filter(o=>o.bas>h),bk=ks.filter(k=>k.g>h),gn=Array.from({length:14},(_,i)=>{const d=new Date;d.setDate(d.getDate()-13+i);return{d,m:Math.round(L.filter(o=>gk(o.bas)===d.toDateString()).reduce((a,o)=>a+(o.sn||0),0)/60)}}),mx=Math.max(10,...gn.map(x=>x.m));
  e.innerHTML=`<h2>Son 7 gün</h2>${L.length?`<div class="rak"><div><b>${new Set(b.map(o=>gk(o.bas))).size}</b>gün çalıştı</div><div><b>${Math.round(b.reduce((a,o)=>a+(o.sn||0),0)/60)}</b>dakika</div><div><b>${bk.length}</b>soru</div><div><b>${bk.length?yuz(oran(bk.map(k=>k.o))):"–"}</b>ilk denemede doğru</div></div>`:bos}
  <h2>Şimdi ne yapmalı?</h2>${oneriler().map(o=>`<div class="oner">${o}</div>`).join("")}
  ${odak()?`<details class="oner" style="background:#eef1f8"><summary style="font-weight:700;min-height:32px;cursor:pointer">Evde 5 dakikalık birleştirme çalışması</summary><ol style="padding-left:20px;margin:8px 0">
  <li><b>Harf adı söyletmeyin.</b> “Ne” ya da “nı” değil, yalnızca “nnn”. Araya ses girince birleştirme bozulur.</li><li><b>Kaydırın.</b> “an” için “aaa” derken parmağını n harfine kaydırsın, sesi kesmeden bitirsin.</li><li><b>Tek harf değiştirin.</b> an, en, in, on. Sonra al, el, il. Değişen tek harf olunca birleştirmeye odaklanır.</li><li><b>Heceyi kapatıp açın.</b> “kalem” için önce “ka” görünsün, sonra “lem”, sonra tamamı.</li><li><b>Üç kez okutun.</b> Birincide heceler, ikincide kelimeler, üçüncüde konuşur gibi.</li><li><b>Hemen sorun.</b> Her cümleden sonra “Kim?”, “Ne yaptı?” Cevap veremezse cümleyi siz okuyun, yeniden sorun. Anlıyorsa zorluk anlamada değil, okumanın çok güç harcatmasındadır.</li></ol></details>`:""}
  ${ks.length?`<h2>Beceriler</h2><p>İlk denemede doğru oranı, son 30 soru.</p>${Object.entries(TUR).filter(([t])=>!"qfer".includes(t)).map(([t,a])=>{const x=son(ks.filter(k=>k.t===t),30);return x.length?`<div class="cub"><span>${a}</span><u><i style="width:${oran(x.map(k=>k.o))*100}%"></i></u><span>${yuz(oran(x.map(k=>k.o)))}</span></div>`:""}).join("")}
  <h2>Günlük çalışma (dakika)</h2><div class="gun">${gn.map(x=>`<div>${x.m||""}<i style="height:${x.m/mx*84}%"></i></div>`).join("")}</div><div class="gunad">${gn.map(x=>`<span>${x.d.getDate()}</span>`).join("")}</div>
  <h2>Öğretmene iletilecek özet</h2><textarea id="rap" readonly style="min-height:250px;font-size:15px"></textarea><div class="sira"><button class="dug ana" id="kop">Kopyala</button></div>`:""}
  <p style="color:var(--soluk);margin-top:24px">${bulut?"Sonuçlar hesabınıza kaydediliyor. Bu sayfayı kendi hesabınızla başka cihazda açınca da görürsünüz.":"Sonuçlar yalnızca bu telefonda, bu tarayıcıda saklanır. Hep aynı telefondan girin ve tarayıcı verilerini silmeyin."}</p>`;
  if($("rap")){$("rap").value=rapor();$("kop").onclick=async()=>{try{await navigator.clipboard.writeText($("rap").value);$("kop").textContent="Kopyalandı"}catch{$("rap").select();$("kop").textContent="Metin seçildi, elle kopyalayın"}}}},
harf(e){const m=harfOzet(),A={iyi:"oturdu",orta:"pekişiyor",zor:"zorlanıyor",yok:"denenmedi"};e.innerHTML=`<h2>Harf harf durum</h2><p>Son 5 denemeye göre. Altındaki sayı: ilk denemede doğru / toplam deneme.</p>${D.G.map((g,i)=>`<h3 style="margin:18px 0 8px">${i+1}. grup</h3><div class="harfler">${[...g].map(l=>{const d=durum(m[l]),v=ayar.h.includes(l);return`<div class="${v?d:""}" style="${v?"":"opacity:.45"}"><b>${l}</b>${v?A[d]:"açılmadı"}<br>${m[l].length?m[l].reduce((a,x)=>a+x,0)+"/"+m[l].length:"–"}</div>`}).join("")}</div>`).join("")}`},
hata(e){const ks=kayit(),bl=(b,a,l)=>l.length?`<h2>${b}</h2>${a?`<p>${a}</p>`:""}${l.join("")}`:"",st=(a,b,c="")=>`<div class="sat"><div><strong>${a}</strong>${c?`<small>${c}</small>`:""}</div><span>${b}</span></div>`;
  const kh=t=>kotu(t).slice(0,15).map(x=>st(kac(x.s),`${x.n} denemede ${x.y} yanlış`,(Object.keys(x.x).length?`${t==="k"||t==="c"?"Seçtiği resim":"Seçtiği"}: ${kac(Object.keys(x.x).join(", "))}. `:"")+(durum(x.o)==="iyi"?"Artık doğru yapıyor.":"")));
  const yr={};ks.forEach(k=>(k.yr||[]).forEach(w=>yr[w]=(yr[w]||0)+1));
  const h=bl("Karıştırdığı harfler","Doğrusu → seçtiği.",karis(ks,["h","y"]).filter(x=>x.a.length===1).slice(0,12).map(x=>st(`${kac(x.a)} → ${kac(x.b)}`,x.n+" kez")))+bl("Birleştirip okuyamadığı heceler","Yazılı heceye bakıp yanlış sesi seçtikleri.",kh("j"))+bl("Takıldığı heceler","",kh("s"))+bl("Birleştirirken hata yaptığı kelimeler","",kh("b"))+bl("Yanlış okuduğu kelimeler","",kh("k"))+bl("Yanlış yazdığı kelimeler","",kh("y"))+bl("Yanlış anladığı cümleler","",kh("c"))+bl("Hikâyede yardım istediği kelimeler","",Object.entries(yr).sort((a,b)=>b[1]-a[1]).slice(0,15).map(([w,n])=>st(kac(w),n+" kez")));
  e.innerHTML=h||`<div style="margin-top:20px">${ks.length?'<div class="bos"><h3>Kayıtlı hata yok</h3><p>Bütün soruları ilk denemede doğru yaptı.</p></div>':bos}</div>`},
birlikte(e){const ol=liste().filter(o=>o.tip==="olcum").reverse(),me=[...D.hik.filter(hOk).map(h=>({ad:h.ad,m:h.s.map(x=>x.m).join(" ")})),{ad:"Kelime listesi",m:son(kar(kelimeler()),15).map(k=>k.w).join(" ")}];
  e.innerHTML=`<h2>Sesli okumasını dinleyin</h2><p>Çocuğunuz ekrandan yüksek sesle okusun. Yanlış okuduğu ya da takıldığı kelimeye siz dokunun. Bu bölüm uygulamanın kendi başına duyamadığı şeyi, gerçek sesli okumayı kaydeder.</p>
  <label for="ms">Metin</label><select id="ms">${me.map((x,i)=>`<option value="${i}">${kac(x.ad)}</option>`).join("")}<option value="k">Kendi metnim (kitabından)</option></select><textarea id="mk" hidden placeholder="Metni buraya yazın ya da yapıştırın" style="margin-top:10px"></textarea>
  <div class="sira"><button class="dug ana" id="mb">Okumaya başla</button></div><div id="mo" hidden><div id="metin" class="soru" style="display:block;box-shadow:none;border:2px solid var(--cizgi)"></div><div class="sira"><button class="dug ana" id="ms2">Bitti, kaydet</button><button class="dug" id="mv">Vazgeç</button></div></div>
  <h2>Önceki okumalar</h2>${ol.length?ol.slice(0,20).map(o=>`<div class="sat"><div><strong>${yuz(1-o.yanlis.length/o.kelime)} doğru</strong> · ${kac(o.metin)}<small>${gunAd(o.bas)}, ${o.kelime} kelime, ${o.osn} saniye${o.osn>=10?` (dakikada yaklaşık ${Math.round((o.kelime-o.yanlis.length)/o.osn*60)} doğru kelime)`:""}${o.yanlis.length?`<br>Takıldıkları: ${kac(o.yanlis.join(", "))}`:""}</small></div><button class="dug sil" data-sil="${kac(o.id)}">Sil</button></div>`).join(""):"<p>Henüz kayıt yok. Haftada bir kez yapmanız gelişimi görmeye yeter.</p>"}
  <p style="color:var(--soluk)">Hızı çocuğa söylemeyin. MEB programı hıza dayalı okuma etkinliği önermiyor. Sayı, yalnızca kendi önceki haftasıyla karşılaştırmak içindir.</p>`;
  let z0=0,ad="";$("ms").onchange=()=>$("mk").hidden=$("ms").value!=="k";
  $("mb").onclick=()=>{const v=$("ms").value,m=v==="k"?$("mk").value:me[v].m;if(!m.trim()){$("mk").focus();return}ad=v==="k"?"Kendi metnim":me[v].ad;$("metin").innerHTML=m.trim().split(/\s+/).map(w=>`<button>${kac(w)}</button>`).join(" ");$("mo").hidden=false;$("mb").hidden=true;z0=Date.now();$("mo").scrollIntoView({block:"start"})};
  $("metin").onclick=x=>{const b=x.target.closest("button");if(b)b.classList.toggle("y")};$("mv").onclick=()=>panel("birlikte");
  $("ms2").onclick=()=>{const b=[...$("metin").children],s=Math.max(1,Math.round((Date.now()-z0)/1000));basla("olcum");Object.assign(otr,{bas:z0,metin:ad,kelime:b.length,yanlis:b.filter(x=>x.classList.contains("y")).map(x=>x.textContent.replace(/[.,!?]/g,"")),osn:s,sn:Math.min(s,900)});otYaz(otr);panel("birlikte")};silBag(e)},
ayar(e){const L=liste().filter(o=>o.tip!=="olcum"&&o.k?.length).reverse().slice(0,30);e.innerHTML=`<h2>Çocuğun adı</h2><input type="text" id="aad" maxlength="20">
  <h2>Okulda öğrendiği harfler</h2><p>Oyunlardaki bütün hece, kelime ve cümleler yalnızca seçili harflerden gelir. Öğretmeni yeni harf verdikçe ona dokunup açın.</p>${harfSec(ayar.h,"ah")}<p id="aby" style="font-weight:700"></p>
  <h2>Seferin ağırlığı</h2><p>Birleştirme ağırlığı, harfleri tanıyıp hece ve kelime okuyamayan çocuk içindir. Birleştirme oturunca dengeliye geçin.</p><button class="dug ana" id="ao">${odak()?"Birleştirme ve anlama ağırlıklı":"Dengeli"}</button>
  <h2>Harita, kahraman ve araçlar</h2><p>Normalde oynadıkça açılır. Beklemesini istemiyorsanız hepsini açın.</p><button class="dug ${ayar.acik?"ana":""}" id="aa">${ayar.acik?"Hepsi açık":"Oynadıkça açılıyor"}</button>
  <h2>Renkli heceleme</h2><p>Heceleri kırmızı ve mavi göstermek bölerek okumayı kolaylaştırır. Akıcı okumaya başlayınca kapatın.</p><button class="dug ${ayar.renk===false?"":"ana"}" id="ar">${ayar.renk===false?"Kapalı":"Açık"}</button>
  <h2>Çalışma kayıtları</h2><p>Kendiniz denediyseniz o kaydı silin, yoksa çocuğun sonuçlarına karışır.</p>${L.map(o=>`<div class="sat"><div>${gunAd(o.bas)} ${new Date(o.bas).toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})}<small>${o.tip==="sefer"?"Sefer":o.tip==="ada"?"Ada macerası":o.tip==="yaris"?"Hece yarışı":o.tip==="seruven"?"Hayatta Kal":o.tip==="zaman"?"Zaman Yolcusu":o.tip==="gizem"?"Işık Kulesi":"Serbest oyun"}, ${o.k.filter(k=>k.t!=="o").length} soru, ${Math.max(1,Math.round((o.sn||0)/60))} dk</small></div><button class="dug sil" data-sil="${kac(o.id)}">Sil</button></div>`).join("")||"<p>Kayıt yok.</p>"}`;
  $("aad").value=ayar.ad||"";$("aad").onchange=()=>{ayar.ad=$("aad").value.trim();ayarYaz()};
  $("ah").onclick=x=>{const b=x.target.closest("[data-l]");if(!b)return;const l=b.dataset.l;let h=ayar.h.includes(l)?ayar.h.filter(y=>y!==l):[...ayar.h,l];if(KEL.filter(k=>[...k.w].every(c=>h.includes(c))&&k.h.length>1).length<5){$("aby").textContent="Oyunların çalışması için bu harf açık kalmalı.";return}ayar.h=[...SIRA].filter(y=>h.includes(y));b.classList.toggle("sec1");$("aby").textContent=`${kelimeler().length} kelime, ${D.cum.filter(c=>biliyor(c.c)).length} cümle, ${D.hik.filter(hOk).length} hikâye açık.`;ayarYaz()};
  $("aa").onclick=()=>{ayar.acik=!ayar.acik;ayarYaz();P.ayar(e)};$("ao").onclick=()=>{ayar.odak=odak()?"denge":"birles";ayarYaz();P.ayar(e)};$("ar").onclick=()=>{ayar.renk=ayar.renk===false;ayarYaz();P.ayar(e)};silBag(e)}
};
function silBag(e){for(const b of e.querySelectorAll("[data-sil]"))b.onclick=async()=>{if(!b.dataset.e){b.dataset.e=1;b.textContent="Silinsin mi?";setTimeout(()=>{delete b.dataset.e;b.textContent="Sil"},3500);return}const id=b.dataset.sil;if(db)try{await db.doc("oturumlar/"+id).delete()}catch{b.textContent="Silinemedi";return}delete ot[id];yerel();const y=$("panel").scrollTop;panel(sekme);$("panel").scrollTop=y}}

const efekt=async(k,v=.6)=>{const b=await coz(k);if(!b||!ctx)return;const o=ctx.createBufferSource(),y=ctx.createGain();y.gain.value=v;o.buffer=b;o.connect(y).connect(ctx.destination);o.start()};
const telBilgi=()=>{const M=window.__uc?.M||{};let g="";try{const c=M.r?.getContext(),x=c?.getExtension("WEBGL_debug_renderer_info");g=x?c.getParameter(x.UNMASKED_RENDERER_WEBGL):""}catch{}return`${(navigator.userAgent.match(/Android [\d.]+|iPhone OS [\d_]+/)||[""])[0]} ${g} kat${M.kat} hafif${M.hafif} ${M.not||""} ${(window.__hl||[]).slice(-2).join(" / ")}`.trim()};
const uc=window.OYUN3B({sesCtx:()=>ctx,izle,izBit,sevilen,ses2,dizme,OY,soru,yanlisHarf,bol,tur:()=>tur,turNo:()=>tur,$,D,R,RESIM,KEL,kel,kar,kac,bek,sec,biliyor,kelimeler,benzer,heceHavuz,yanlisHece,heceli,cumleli,cal,sus,bip,dogruSes,tik,duduk,cekme,secmeli,hangiSes,kaydet,goster,HAYVAN,IPUCU,yolCiz,liste,yolcular,yeniYolcu,otYaz,basla,ayarYaz,canli,efekt,ayar:()=>ayar,otr:()=>otr,yeniTur:()=>++tur,sure:()=>{sure0=Date.now()},cik:()=>{tur++;sus();evCiz()}});
window.__uc=uc;window.__sure=()=>sure0;$("ayi").innerHTML=R("_altin");
$("aeve").innerHTML=$("eve").innerHTML;$("ases").innerHTML=$("dinle").innerHTML;
for(const[b,k]of[["vahsiye","vahsi"],["makineye","makine"],["dunyaya","dunya"]])$(b).onclick=async()=>{if(!ayar)return kur();ac();window.__perde(1);await uc.ac("giz");if(!$("giz").hidden)uc.giz.ozel(k)};
for(const[b,k]of[["kuleye","giz"],["seruvene","ser"],["zamana","zmn"],["maceraya","ada"],["yarisa","yaris"]])$(b).onclick=()=>{if(!ayar)return kur();ac();window.__perde(1);setTimeout(()=>uc.ac(k),30)};
$("oyna").onclick=()=>sefer();$("oyunlar").onclick=e=>{const b=e.target.closest("[data-o]");if(b)sefer(b.dataset.o)};
$("eve").onclick=()=>{tur++;sus();evCiz()};$("dinle").onclick=()=>cal(...soruSes);$("album").onclick=album;$("veli").onclick=veliKapi;$("pkapa").onclick=evCiz;$("sek").onclick=e=>{const b=e.target.closest("[data-s]");if(b)panel(b.dataset.s)};
evCiz();baglan();uc.evde();try{navigator.storage?.persist?.()}catch{}
}
