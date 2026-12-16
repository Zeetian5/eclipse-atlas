import {render} from './render.js';
import {newGame,tick} from './world.js';
import {bind} from './input.js';
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
let state=newGame(0,3,1),last=performance.now();
bind(canvas,()=>state,s=>state=s);
function frame(now){tick(state,Math.min(.05,(now-last)/1000));last=now;render(ctx,state,now);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
