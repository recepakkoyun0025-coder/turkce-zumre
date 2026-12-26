// Arka plan müziği: küçük bir döngü çalgısı. Konuşma sırasında kendini kısar.
import {K,sesBag,konusuyor} from "./ortak.js";
// her parça: tempo, akorlar (yarım ses), ezgi basamakları, tını
const P={ada:{t:104,a:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],e:[0,2,4,2,5,4,2,-1,4,5,7,5,4,2,0,-1],s:"triangle",d:0},
 hiz:{t:138,a:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],e:[0,-1,4,4,7,-1,4,-1,5,5,7,5,4,-1,2,-1],s:"square",d:1},
 neseli:{t:120,a:[[0,4,7],[5,9,12],[0,4,7],[7,11,14]],e:[4,-1,2,0,4,-1,7,-1,5,4,2,4,0,-1,2,-1],s:"triangle",d:1},
 gizem:{t:92,a:[[-3,0,4],[2,5,9],[-3,0,4],[4,8,11]],e:[5,-1,-1,4,5,-1,7,-1,5,-1,4,2,3,-1,-1,-1],s:"sine",d:0},
 ucus:{t:110,a:[[0,4,7],[-5,-1,2],[-3,0,4],[5,9,12]],e:[7,-1,4,-1,5,-1,2,-1,4,-1,0,-1,2,-1,4,-1],s:"triangle",d:0}};
const G=[0,2,4,5,7,9,11,12],HZ=n=>261.6*2**(n/12);let bag=null,g=null,su=null,ad=0,za=0,nr=null,zm=0;
const nota=(f,z,u,v,s)=>{const o=bag.createOscillator(),q=bag.createGain();o.type=s;o.frequency.value=f;q.gain.setValueAtTime(0,z);q.gain.linearRampToValueAtTime(v,z+.015);q.gain.exponentialRampToValueAtTime(.0006,z+u);o.connect(q).connect(g);o.start(z);o.stop(z+u+.03)};
const vur=(z,v,f)=>{const o=bag.createBufferSource(),q=bag.createGain(),h=bag.createBiquadFilter();o.buffer=nr;h.type="highpass";h.frequency.value=f;q.gain.setValueAtTime(v,z);q.gain.exponentialRampToValueAtTime(.0006,z+.06);o.connect(h).connect(q).connect(g);o.start(z);o.stop(z+.08)};
function sur(){if(!su||!bag)return;const p=P[su],u=60/p.t/2;g.gain.setTargetAtTime(document.hidden?0:konusuyor()?.22:1,bag.currentTime,.12);if(za<bag.currentTime)za=bag.currentTime+.05;while(za<bag.currentTime+.3){const i=ad%16,olc=Math.floor(ad/8)%4,ak=p.a[olc];if(i%4===0)nota(HZ(ak[0]-12),za,u*3,.05,"sine");if(i%2===1)nota(HZ(ak[1+(i>>1)%2]),za,u*1.2,.014,"triangle");const e=p.e[(i+(Math.floor(ad/32)%2)*8)%16];if(e>=0&&Math.floor(ad/64)%4!==3)nota(HZ(G[e]+(ak[0]<0?0:0)),za,u*1.7,p.s==="square"?.011:.026,p.s);if(p.d){if(i%4===0)nota(75,za,.12,.07,"sine");if(i%2===0)vur(za,.018,6000);if(i%8===4)vur(za,.035,1800)}za+=u;ad++}}
export function muzik(k){su=K.ayar.muzik===false?null:k;const c=sesBag();if(!c)return;if(!bag){bag=c;g=bag.createGain();g.gain.value=0;g.connect(bag.destination);nr=bag.createBuffer(1,4410,44100);const d=nr.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}ad=0;if(!su)g.gain.setTargetAtTime(0,bag.currentTime,.08);if(!zm)zm=setInterval(sur,90)}
