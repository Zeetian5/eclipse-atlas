import {SCENES} from './game/src/scenes.js';
import {newGame,clickTell,useHint,tick,inShadow,activeTells,tellCount} from './game/src/world.js';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
ok(SCENES.length===16,'16 places');
ok(SCENES.reduce((a,s)=>a+s.tells.length,0)===192,'192 tells');
for(let i=0;i<16;i++){const s=newGame(i,0,1);
 for(const ei of activeTells(s)){const e=SCENES[i].els[ei];
   ok(clickTell(s,e.x,e.y)==='found',`scene ${i} tell clickable`)}
 ok(s.win,`scene ${i} full hunt wins`)}
// shadow mechanic
{const s=newGame(0,3,1);const before=s.shadow;tick(s,1);ok(s.shadow!==before,'shadow sweeps');
 s.shadow=.5;ok(inShadow(s,.5,.5),'center in shadow');ok(!inShadow(s,.02,.02),'corner in light');
 const e=SCENES[0].els[activeTells(s)[0]];s.shadow=e.x*.82+e.y*.38;
 const sc0=s.score;clickTell(s,e.x,e.y);ok(s.score-sc0>=350,'shadow catch bonus +150')}
{const s=newGame(0,0,1);ok(clickTell(s,.01,.99)==='wrong'&&s.hearts===2,'wrong click costs heart');
 const h=useHint(s);ok(h>=0&&s.hints===1,'hint drags shadow');const e=SCENES[0].els[h];
 ok(inShadow(s,e.x,e.y),'hinted tell inside shadow')}
{const s=newGame(0,1,0);ok(tellCount(s)===10&&s.time===90,'blitz/easy');
 const z=newGame(0,2,2);tick(z,10);ok(z.time===0,'zen no timeout')}
console.log(`bot proof ${pass}/${pass+fail}`);process.exit(fail?1:0);
