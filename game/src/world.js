import {SCENES} from './scenes.js';
export const MODES=['Classic','Blitz','Zen','Eclipse Rush'];
export const DIFFS=[['Easy',10],['Normal',12],['Hard',15]];
export function newGame(scene=0,mode=0,diff=1){
 return {scene,mode,diff,found:new Set(),score:1850,streak:3,umbra:0,combo:.62,hearts:3,hints:2,
  time:mode===1?90:mode===2?0:180,shadow:.52,shadowDir:1,toast:'',hintTell:-1,win:false,
  stars:Array(16).fill(0),medals:5,mouse:null,loupe:true,msg:''};
}
export function tellCount(s){return Math.min(DIFFS[s.diff][1],12)}
export function activeTells(s){return SCENES[s.scene].tells.slice(0,tellCount(s))}
export function inShadow(s,x,y){ // diagonal band, synced both panels
 const c=s.shadow, d=(x*.82+y*.38); return Math.abs(d-c)<.24;
}
export function tick(s,dt){
 if(s.win)return;
 const speed=s.mode===3?.055:.028;
 s.shadow+=s.shadowDir*speed*dt;
 if(s.shadow>1.15){s.shadow=1.15;s.shadowDir=-1} if(s.shadow<-.15){s.shadow=-.15;s.shadowDir=1}
 if(s.mode!==2&&s.time>0)s.time=Math.max(0,s.time-dt);
}
export function clickTell(s,px,py){ // normalized panel coords
 const sc=SCENES[s.scene];
 for(const ei of activeTells(s)){ if(s.found.has(ei))continue; const e=sc.els[ei];
   if(Math.hypot(e.x-px,(e.y-py)*1.15)<.055){
     s.found.add(ei); s.streak++; s.combo=Math.min(1,s.combo+.09);
     // Umbra streak: consecutive catches inside the eclipse shadow pay
     // more each time (+150, +175, +200 … capped at +300); a catch in
     // full light or a wrong click breaks the chain.
     const dark=inShadow(s,e.x,e.y);
     s.umbra=dark?s.umbra+1:0;
     const bonus=dark?Math.min(300,150+(s.umbra-1)*25):0;
     s.score+=200+bonus+s.streak*10;
     s.toast=dark
       ?`Found in the umbra${s.umbra>1?` — shadow streak ×${s.umbra}`:' — it glowed in the eclipse shadow'}. +${200+bonus} · ${tellCount(s)-s.found.size} still hiding`
       :`Found — a tell caught in the light. +200 · ${tellCount(s)-s.found.size} still hiding`;
     s.hintTell=-1;
     if(s.found.size>=tellCount(s)){s.win=true;s.stars[s.scene]=s.hearts;s.medals=Math.min(12,s.medals+1)}
     return 'found'; } }
 s.hearts=Math.max(0,s.hearts-1);s.streak=0;s.umbra=0;s.combo=Math.max(0,s.combo-.25);s.score=Math.max(0,s.score-60);
 s.toast='Not a tell — the shadow keeps its secret. −60'; return 'wrong';
}
export function useHint(s){ if(s.hints<=0)return -1; const left=activeTells(s).filter(e=>!s.found.has(e));
 if(!left.length)return -1; s.hints--; s.score=Math.max(0,s.score-60);
 // hint drags the eclipse to the unfound tell nearest the shadow's
 // current band, so the dark slides the shortest way and it glows fast
 const band=e=>e.x*.82+e.y*.38;
 left.sort((a,b)=>Math.abs(band(SCENES[s.scene].els[a])-s.shadow)
                 -Math.abs(band(SCENES[s.scene].els[b])-s.shadow));
 s.hintTell=left[0]; s.shadow=band(SCENES[s.scene].els[left[0]]); return left[0]; }
export function nextScene(s){const n=newGame((s.scene+1)%16,s.mode,s.diff);n.stars=s.stars;n.medals=s.medals;n.score=s.score;return n}
