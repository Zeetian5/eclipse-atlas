import {rng,pick} from './random.js';
export const PLACES=[
['Festival of the Black Sun','#ffb347','#7b2d8b','#ff5d73'],['Lantern Harbour','#ffd166','#145374','#2ec4b6'],
['Saffron Market','#ffcf56','#8a3324','#f4845f'],['Canal of Paper Moons','#f7d6e0','#274690','#7fb3d5'],
['Carousel at Dusk','#ffc8dd','#5a189a','#ff70a6'],['The Night Tram','#ffe5b4','#1d3557','#e63946'],
['Ember Orchard Fair','#ffb703','#6a040f','#fb8500'],['Violet Observatory','#e0aaff','#240046','#9d4edd'],
['Marigold Steps','#ffd60a','#7f4f24','#ee6c4d'],['The Gilded Bakery','#ffe8d6','#7f5539','#ddb892'],
['Kite Post Hill','#caf0f8','#023e8a','#ff8500'],['Spice Court','#f4a261','#5e503f','#e76f51'],
['River Mill Lights','#d8f3dc','#1b4332','#ffb703'],['Harvest Moon Fair','#fefae0','#606c38','#dda15e'],
['The Amber Bookshop','#faedcd','#6f1d1b','#bb9457'],['Finale of Lanterns','#ffe5ec','#3a0ca3','#f72585']];
const KINDS=['lantern','flag','balloon','bird','star','flower','umbrella','kite','window','fruit','fish','clock'];
const COLORS=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff8fa3','#2ec4b6','#f4845f','#ffd166','#90e0a8'];
const SIGNS=['PIES','MAPS','TEA','CAKES','KITES','BOOKS','SPICE','TOYS'];
export function buildScene(idx){
 const r=rng(9000+idx*733), els=[];
 // sky props
 for(let i=0;i<14;i++)els.push({kind:pick(r,KINDS),x:.06+r()*.88,y:.08+r()*.34,s:.7+r()*.7,c:pick(r,COLORS)});
 // mid props on roofs/stalls
 for(let i=0;i<16;i++)els.push({kind:pick(r,KINDS),x:.05+r()*.9,y:.44+r()*.26,s:.75+r()*.65,c:pick(r,COLORS)});
 // ground props
 for(let i=0;i<14;i++)els.push({kind:pick(r,['lantern','flower','fruit','star','umbrella','flag']),x:.05+r()*.9,y:.74+r()*.2,s:.8+r()*.6,c:pick(r,COLORS)});
 els.push({kind:'cat',x:.18+r()*.6,y:.82,s:1,c:'#fff3e2'});
 els.push({kind:'sign',x:.72,y:.58,s:1,c:'#fff3d6',text:SIGNS[idx%SIGNS.length]});
 els.push({kind:'sign',x:.24,y:.6,s:1,c:'#ffe8ec',text:SIGNS[(idx+3)%SIGNS.length]});
 // choose 12 tells spread out
 const order=els.map((_,i)=>i).sort(()=>r()-.5), tells=[];
 for(const i of order){ if(tells.length>=12)break;
   if(tells.some(t=>Math.hypot(els[t].x-els[i].x,els[t].y-els[i].y)<.13))continue; tells.push(i); }
 const alts={}; tells.forEach((ei,k)=>{ const e=els[ei];
   alts[ei]= e.kind==='sign'?{text:e.text==='PIES'?'TIES':e.text.split('').reverse().join('')}
     : k%4===0?{hide:true}:k%4===1?{c:COLORS[(COLORS.indexOf(e.c)+4)%COLORS.length]}
     : k%4===2?{s:e.s*1.55}:{flip:true,c:COLORS[(COLORS.indexOf(e.c)+7)%COLORS.length]}; });
 return {idx,name:PLACES[idx][0],sky:PLACES[idx][1],deep:PLACES[idx][2],accent:PLACES[idx][3],els,tells,alts,seed:idx};
}
export const SCENES=PLACES.map((_,i)=>buildScene(i));
