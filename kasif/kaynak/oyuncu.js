// Kahramanlar ve araçlar
import {T,model,kahraman} from "./motor.js";
export const KAH=[{id:"barbarian",ad:"Ayı Kaşif",n:0},{id:"rogue",ad:"Orman Kaşifi",n:0},{id:"knight",ad:"Şövalye",n:2},{id:"rogue_hooded",ad:"Gölge",n:4},{id:"mage",ad:"Sihirbaz",n:8}];
// yer: oturulan nokta (y,z)
export const ARAC=[{id:"yaya",ad:"Koşu",n:0,h:6.3},{id:"motor",ad:"Motosiklet",n:1,h:8.4,m:["vehicle-motorcycle",{u:2.7}],y:.42,z:-.25},{id:"kamyonet",ad:"Kamyonet",n:3,h:9.2,m:["vehicle-truck-red",{u:3.3}],y:.62,z:-.75},{id:"polis",ad:"Polis arabası",n:5,h:10,m:["car_police",{u:3.3}],y:1.28,z:-.2},{id:"uzay",ad:"Uzay aracı",n:9,h:11,m:["spacetruck",{u:2.9}],y:1.75,z:-.35}];
export function binek(kid,aid){const g=new T.Group,k=kahraman(kid),a=ARAC.find(x=>x.id===aid)||ARAC[0];g.add(k.g);let m=null;if(a.m){m=model(...a.m);g.add(m);k.g.position.set(0,a.y,a.z);k.g.scale.setScalar(.82);k.oyna("Sit_Chair_Idle")}else k.oyna("Idle");return{g,k,m,a,arac:!!a.m}}
