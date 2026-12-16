import {PANELS} from './render.js';
import {clickTell,useHint,nextScene,newGame} from './world.js';
import {chime} from './audio.js';
export function bind(canvas,get,set){
 const pos=e=>{const r=canvas.getBoundingClientRect();
  return {x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height}};
 let dragging=false;
 canvas.addEventListener('pointermove',e=>{const s=get(),p=pos(e);
  const pi=PANELS.findIndex(q=>p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h);
  s.mouse=pi>=0?{...p,panel:pi}:null;
  if(dragging)s.shadow=Math.max(-.1,Math.min(1.1,(p.x-20)/920));});
 canvas.addEventListener('pointerdown',e=>{const s=get(),p=pos(e);
  if(p.y>90&&p.y<140&&p.x<950){dragging=true;s.shadow=(p.x-20)/920;return}
  if(s.win){if(p.x>540&&p.x<740&&p.y>496&&p.y<540)set(nextScene(s));return}
  const pi=PANELS.findIndex(q=>p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h);
  if(pi>=0){const q=PANELS[pi];chime(clickTell(s,(p.x-q.x)/q.w,(p.y-q.y)/q.h)==='found');return}
  if(p.y>722&&p.y<764){const i=Math.floor((p.x-20)/116);
    if(i>=0&&i<4)set(newGame(s.scene,i,s.diff));
    else if(i===4)useHint(s); else if(i===5)s.loupe=!s.loupe;
    else if(i===7)set(newGame(s.scene,s.mode,s.diff));}
  if(p.x>956&&p.y>162&&p.y<466){const col=Math.floor((p.x-970)/72),row=Math.floor((p.y-162)/76);
    const idx=row*4+col;if(idx>=0&&idx<16)set(newGame(idx,s.mode,s.diff))}});
 canvas.addEventListener('pointerup',()=>dragging=false);
 window.addEventListener('keydown',e=>{const s=get(),k=e.key.toLowerCase();
  if(k==='h')useHint(s);else if(k==='l')s.loupe=!s.loupe;
  else if(k==='n')set(nextScene(s));else if(k==='r')set(newGame(s.scene,s.mode,s.diff));
  else if(k>='1'&&k<='4')set(newGame(s.scene,+k-1,s.diff));
  else if(k==='arrowleft')s.shadow-=.05;else if(k==='arrowright')s.shadow+=.05;});
}
