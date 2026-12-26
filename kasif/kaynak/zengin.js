// Eski haritaları yeni kaliteye taşır: rüzgârlı çim, toprak dokusu, sis derinliği
import {T} from "./motor.js";
import {cimen,zeminDoku,mat} from "./gercek.js";
/* zemin tuvalinin yeşil yerlerine çim diker; B: tuvalin yarı genişliği */
export function cimenle(s,tuval,B,H,n=5200,R=B){const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(tuval,0,0,256,256);const d=x.getImageData(0,0,256,256).data,l=[];for(let i=0;i<n*3&&l.length<n;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*R,X=Math.cos(a)*r,Z=Math.sin(a)*r,u=((X+B)/(2*B)*256|0),v=((Z+B)/(2*B)*256|0),k=(v*256+u)*4;if(d[k+1]<d[k]*1.12||d[k+1]<d[k+2]*1.25)continue;const y=H(X,Z);if(y>-.2)l.push({x:X,y:y-.02,z:Z})}return l.length?cimen(s,l,{b:.42,renk:["#3f8a2c","#a6d95a"]}):()=>{}}
export const topragim=(t,k=34)=>new T.MeshStandardMaterial({map:t,color:"#d9dfcc",roughness:.95,bumpMap:zeminDoku(k),bumpScale:2.2});
