import {newGame,activeTells} from './world.js';
export function shotState(name){
 if(name==='cover'){const s=newGame(0,3,1);s.shadow=.52;s.umbra=3;activeTells(s).slice(0,5).forEach(e=>s.found.add(e));
  s.toast='Found in the umbra — shadow streak ×3. +400 · 7 still hiding';s.mouse={x:128,y:512,panel:0};return s}
 if(name==='harbour'){const s=newGame(1,0,1);s.shadow=.34;activeTells(s).slice(0,4).forEach(e=>s.found.add(e));
  s.toast='Found — a tell caught in the light. +200 · 8 still hiding';return s}
 if(name==='canal'){const s=newGame(3,0,2);s.shadow=.68;activeTells(s).slice(0,6).forEach(e=>s.found.add(e));
  s.hintTell=activeTells(s)[6];s.toast='Hint — the shadow slides to the hiding tell';return s}
 const s=newGame(15,0,1);activeTells(s).forEach(e=>s.found.add(e));s.win=true;
 s.stars=s.stars.map((_,i)=>i<14?2+(i%2):0);s.stars[15]=3;s.medals=9;s.score=4820;return s;
}
