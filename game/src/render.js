import {SCENES,PLACES} from './scenes.js';
import {MODES,DIFFS,activeTells,tellCount,inShadow} from './world.js';
import {prop,rr} from './art.js';
import {rng} from './random.js';
export const PANELS=[{x:20,y:152,w:452,h:472},{x:488,y:152,w:452,h:472}];
const INK='#33241a',CREAM='#f7ecd2';
function txt(c,s,x,y,font,color=INK,align='left'){c.font=font;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function eclipseDisc(c,x,y,r,phase=.55){
 const g=c.createRadialGradient(x,y,r*.2,x,y,r*2.1);g.addColorStop(0,'#ffe9a366');g.addColorStop(1,'#ffe9a300');
 c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.1,0,7);c.fill();
 c.fillStyle='#ffcf4d';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.fillStyle='#2b1b4d';c.beginPath();c.arc(x-r*(1-phase)*1.15,y-r*.12,r*.94,0,7);c.fill();
 c.strokeStyle='#ffe9a3';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r+2,0,7);c.stroke();
}
function scene(c,sc,p,altSide,s,time){
 c.save();rr(c,p.x,p.y,p.w,p.h,16);c.clip();
 const g=c.createLinearGradient(0,p.y,0,p.y+p.h);
 g.addColorStop(0,sc.sky);g.addColorStop(.45,sc.accent);g.addColorStop(1,sc.deep);
 c.fillStyle=g;c.fillRect(p.x,p.y,p.w,p.h);
 const r=rng(400+sc.idx*17);
 // stars/fireworks
 for(let i=0;i<46;i++){c.fillStyle=`rgba(255,255,240,${.35+r()*.6})`;c.beginPath();c.arc(p.x+r()*p.w,p.y+r()*p.h*.42,1+r()*1.8,0,7);c.fill()}
 for(let f=0;f<3;f++){const fx=p.x+p.w*(.2+f*.3),fy=p.y+p.h*.15,col=['#ff8fa3','#7bf1d3','#ffd166'][f];
  c.strokeStyle=col;c.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*6.28;c.beginPath();c.moveTo(fx+Math.cos(a)*8,fy+Math.sin(a)*8);c.lineTo(fx+Math.cos(a)*30,fy+Math.sin(a)*30);c.stroke()}}
 eclipseDisc(c,p.x+p.w*.8,p.y+62,30,.5+.18*Math.sin(time/900));
 // ferris wheel
 const wx=p.x+92,wy=p.y+150;c.strokeStyle='#fff3d6';c.lineWidth=4;c.beginPath();c.arc(wx,wy,74,0,7);c.stroke();
 c.lineWidth=2;for(let i=0;i<8;i++){const a=i/8*6.28+time/9000;c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+Math.cos(a)*74,wy+Math.sin(a)*74);c.stroke();
  c.fillStyle=['#ff595e','#ffca3a','#2ec4b6','#ff8fa3'][i%4];rr(c,wx+Math.cos(a)*74-10,wy+Math.sin(a)*74-7,20,15,4);c.fill()}
 c.strokeStyle='#5b3a1e';c.lineWidth=5;c.beginPath();c.moveTo(wx,wy);c.lineTo(wx-42,p.y+300);c.moveTo(wx,wy);c.lineTo(wx+42,p.y+300);c.stroke();
 // rooftops / buildings
 for(let i=0;i<7;i++){const bw=58+r()*36,bx=p.x+i*66-8,bh=120+r()*110,by=p.y+p.h-118-bh;
  c.fillStyle=['#5b2a86','#7b2d8b','#3a0ca3','#8a3324','#145374'][i%5];c.fillRect(bx,by,bw,bh);
  c.fillStyle='#2b1b4d';c.beginPath();c.moveTo(bx-5,by);c.lineTo(bx+bw/2,by-30);c.lineTo(bx+bw+5,by);c.fill();
  for(let wy2=by+16;wy2<by+bh-14;wy2+=26)for(let wx2=bx+9;wx2<bx+bw-12;wx2+=22){
    c.fillStyle=r()>.35?'#ffe9a3':'#3d348b';rr(c,wx2,wy2,11,15,2);c.fill()}}
 // bunting + lantern strings
 for(let row=0;row<3;row++){const y0=p.y+42+row*52;c.strokeStyle='#fff8';c.lineWidth=1.6;
  c.beginPath();c.moveTo(p.x,y0);c.quadraticCurveTo(p.x+p.w/2,y0+44,p.x+p.w,y0);c.stroke();
  for(let i=0;i<13;i++){const t=i/12,x=p.x+t*p.w,y=y0+Math.sin(t*Math.PI)*36;
   if(row===1){c.fillStyle=['#ff595e','#ffca3a','#2ec4b6'][i%3];rr(c,x-6,y,12,16,5);c.fill();c.fillStyle='#fff9';c.fillRect(x-2,y+3,4,10)}
   else{c.fillStyle=['#ff595e','#ffca3a','#8ac926','#1982c4','#ff8fa3'][i%5];c.beginPath();c.moveTo(x-9,y);c.lineTo(x+9,y);c.lineTo(x,y+17);c.fill()}}}
 // stalls
 for(let i=0;i<3;i++){const sx=p.x+36+i*148,sy=p.y+p.h-128;
  c.fillStyle='#7a4a12';c.fillRect(sx,sy+34,118,62);
  for(let j=0;j<6;j++){c.fillStyle=j%2?'#fff3d6':sc.accent;c.beginPath();c.moveTo(sx-6+j*22,sy+36);c.lineTo(sx+5+j*22,sy);c.lineTo(sx+16+j*22,sy+36);c.fill()}
  for(let j=0;j<8;j++){c.fillStyle=['#ff595e','#ffca3a','#8ac926','#ff8fa3'][j%4];c.beginPath();c.arc(sx+14+j*13,sy+52+(j%2)*16,7,0,7);c.fill()}}
 // tram / boat band
 c.fillStyle='#123a5c';c.fillRect(p.x,p.y+p.h-42,p.w,42);
 c.fillStyle='#2ec4b6';rr(c,p.x+p.w*.34,p.y+p.h-78,150,40,9);c.fill();
 c.fillStyle='#ffe9a3';for(let i=0;i<5;i++){rr(c,p.x+p.w*.34+12+i*28,p.y+p.h-70,20,18,3);c.fill()}
 c.fillStyle='#222';[0,1].forEach(i=>{c.beginPath();c.arc(p.x+p.w*.34+30+i*92,p.y+p.h-36,10,0,7);c.fill()});
 c.strokeStyle='#9be7ff88';for(let i=0;i<9;i++){c.beginPath();c.moveTo(p.x+14+i*50,p.y+p.h-16);c.lineTo(p.x+40+i*50,p.y+p.h-16);c.stroke()}
 // crowd heads
 for(let i=0;i<18;i++){const x=p.x+18+i*25,y=p.y+p.h-104+((i*37)%18);
  c.fillStyle=['#f2c29b','#c68863','#8d5524','#ffdbac'][i%4];c.beginPath();c.arc(x,y,8,0,7);c.fill();
  c.fillStyle=['#e63946','#457b9d','#2a9d8f','#f4a261'][i%4];rr(c,x-9,y+7,18,17,6);c.fill()}
 // props / tells
 sc.els.forEach((e,ei)=>{const alt=altSide?sc.alts[ei]:null;
  prop(c,e,p.x+e.x*p.w,p.y+e.y*p.h,1.05,alt||{})});
 // === ECLIPSE SHADOW: diagonal band synced across both panels ===
 const cx=p.x+s.shadow*p.w, half=p.w*.21, slant=p.h*.34;
 c.save();c.beginPath();rr(c,p.x,p.y,p.w,p.h,16);c.clip();
 const sg=c.createLinearGradient(cx-half,0,cx+half,0);
 sg.addColorStop(0,'rgba(18,10,52,0)');sg.addColorStop(.25,'rgba(18,10,52,.72)');
 sg.addColorStop(.75,'rgba(18,10,52,.78)');sg.addColorStop(1,'rgba(18,10,52,0)');
 c.fillStyle=sg;c.beginPath();
 c.moveTo(cx-half-slant,p.y-4);c.lineTo(cx+half-slant,p.y-4);
 c.lineTo(cx+half+slant,p.y+p.h+4);c.lineTo(cx-half+slant,p.y+p.h+4);c.closePath();c.fill();
 // stars + glowing lanterns inside shadow
 const r2=rng(77+sc.idx);
 for(let i=0;i<70;i++){const x=p.x+r2()*p.w,y=p.y+r2()*p.h;
   if(inShadow(s,(x-p.x)/p.w,(y-p.y)/p.h)){c.fillStyle='#cfe8ff';c.beginPath();c.arc(x,y,1.3+r2()*1.6,0,7);c.fill()}}
 sc.els.forEach(e=>{if(e.kind==='lantern'&&inShadow(s,e.x,e.y)){
   const x=p.x+e.x*p.w,y=p.y+e.y*p.h,gg=c.createRadialGradient(x,y,2,x,y,30);
   gg.addColorStop(0,'#ffd166cc');gg.addColorStop(1,'#ffd16600');c.fillStyle=gg;
   c.beginPath();c.arc(x,y,30,0,7);c.fill()}});
 // unfound tells glow in shadow (the hook mechanic): a soft cyan halo,
 // a pulsing ring and a four-point sparkle, brighter the deeper the
 // tell sits inside the umbra band
 activeTells(s).forEach(ei=>{if(s.found.has(ei))return;const e=sc.els[ei];
   if(inShadow(s,e.x,e.y)){const x=p.x+e.x*p.w,y=p.y+e.y*p.h;
     const depth=1-Math.abs(e.x*.82+e.y*.38-s.shadow)/.24;
     const pu=.55+.45*Math.sin(time/260+ei), glow=.35+.65*depth;
     const halo=c.createRadialGradient(x,y,2,x,y,34);
     halo.addColorStop(0,`rgba(110,240,255,${.34*glow*pu})`);
     halo.addColorStop(1,'rgba(110,240,255,0)');
     c.fillStyle=halo;c.beginPath();c.arc(x,y,34,0,7);c.fill();
     c.strokeStyle=`rgba(110,240,255,${.65*glow*pu})`;c.lineWidth=2.4;
     c.beginPath();c.arc(x,y,17+3*pu,0,7);c.stroke();
     c.strokeStyle=`rgba(190,252,255,${.8*glow*pu})`;c.lineWidth=1.8;
     const sp=9+4*pu;
     c.beginPath();
     c.moveTo(x-sp,y);c.lineTo(x+sp,y);c.moveTo(x,y-sp);c.lineTo(x,y+sp);
     c.stroke();
     c.fillStyle=`rgba(200,254,255,${.9*pu})`;c.beginPath();c.arc(x,y,2.8,0,7);c.fill()}});
 c.restore();
 // found rings numbered
 let n=0;activeTells(s).forEach(ei=>{if(!s.found.has(ei))return;n++;const e=sc.els[ei];
  const x=p.x+e.x*p.w,y=p.y+e.y*p.h;
  c.strokeStyle='#ffcf4d';c.lineWidth=4;c.beginPath();c.arc(x,y,20,0,7);c.stroke();
  c.fillStyle='#147d64';c.beginPath();c.arc(x+15,y-15,10,0,7);c.fill();
  txt(c,String(n),x+15,y-14,'bold 11px Georgia','#fff','center')});
 if(s.hintTell>=0){const e=sc.els[s.hintTell],x=p.x+e.x*p.w,y=p.y+e.y*p.h;
  c.strokeStyle='#ff5d8f';c.lineWidth=3.5;c.beginPath();c.arc(x,y,26+5*Math.sin(time/180),0,7);c.stroke()}
 c.restore();
 c.strokeStyle='#8a6a2f';c.lineWidth=3;rr(c,p.x,p.y,p.w,p.h,16);c.stroke();
}
export function render(c,s,time=0){
 const sc=SCENES[s.scene];
 c.fillStyle=CREAM;c.fillRect(0,0,1280,800);
 c.fillStyle='#efe0bd';for(let i=0;i<40;i++){c.beginPath();c.arc((i*173)%1280,(i*97)%800,26,0,7);c.fill()}
 eclipseDisc(c,54,48,30,.55);
 txt(c,'ECLIPSE ATLAS',96,36,'bold 37px Georgia');
 txt(c,'A shadow sweeps both pictures — tells hide, then glow, in the dark.',97,68,'italic 16.5px Georgia','#6b4a2a');
 const cards=[['STILL HIDING',`${tellCount(s)-s.found.size} TELLS`],['FOUND',`${s.found.size} / ${tellCount(s)}`],
   ['SCORE',String(s.score)],['TIME',s.mode===2?'∞':`${Math.floor(s.time/60)}:${String(Math.floor(s.time%60)).padStart(2,'0')}`]];
 cards.forEach((cd,i)=>{const x=700+i*140;c.fillStyle='#fffaf0';rr(c,x,14,128,66,12);c.fill();
  c.strokeStyle='#d9c08a';c.lineWidth=1.6;rr(c,x,14,128,66,12);c.stroke();
  txt(c,cd[0],x+64,32,'bold 11px Georgia','#8a6a2f','center');
  txt(c,cd[1],x+64,58,'bold 23px Georgia',i===0?'#b3001b':INK,'center')});
 // eclipse meter
 const mx=20,mw=920;c.fillStyle='#2b1b4d';rr(c,mx,96,mw,34,17);c.fill();
 const mg=c.createLinearGradient(mx,0,mx+mw,0);
 mg.addColorStop(0,'#ffcf4d');mg.addColorStop(.5,'#3a0ca3');mg.addColorStop(1,'#ff9e5e');
 c.fillStyle=mg;rr(c,mx+3,99,mw-6,28,14);c.fill();
 const sp=mx+Math.max(0,Math.min(1,s.shadow))*mw;
 eclipseDisc(c,sp,113,15,.55);
 txt(c,'☀ ECLIPSE SHADOW SWEEPING — watch tells glow as the dark passes ☾',mx+mw/2+130,113,'bold 14.5px Georgia','#fff','center');
 // slider thumb
 c.fillStyle='#fff';c.beginPath();c.arc(sp,113,6,0,7);c.fill();c.strokeStyle='#33241a';c.stroke();
 PANELS.forEach((p,i)=>scene(c,sc,p,i===1,s,time));
 // labels + != badge
 [['ORIGINAL','#147d64',PANELS[0]],['THE ALMOST','#b3001b',PANELS[1]]].forEach(([t,col,p])=>{
  c.fillStyle=col;rr(c,p.x+14,p.y+12,132,28,14);c.fill();
  txt(c,t,p.x+80,p.y+27,'bold 15px Georgia','#fff','center')});
 c.fillStyle='#2b1b4d';c.beginPath();c.arc(480,388,25,0,7);c.fill();
 c.strokeStyle='#ffcf4d';c.lineWidth=3;c.stroke();
 txt(c,'≠',480,389,'bold 27px Georgia','#ffcf4d','center');
 if(s.toast){c.fillStyle='#14532d';const w=Math.min(620,26+s.toast.length*8.4);
  rr(c,480-w/2,640,w,34,17);c.fill();txt(c,'✓ '+s.toast,480,658,'bold 15px Georgia','#eaffea','center')}
 // chapter line
 txt(c,`Chapter ${s.scene+1} of 16 · ${sc.name}`,20,694,'bold 19px Georgia');
 for(let i=0;i<16;i++){c.fillStyle=i<s.scene||s.stars[i]?'#2a9d8f':i===s.scene?'#ffcf4d':'#d9c08a';
  c.beginPath();c.arc(430+i*30,694,10,0,7);c.fill();
  if(s.stars[i])txt(c,'✓',430+i*30,695,'bold 11px Georgia','#fff','center')}
 // controls row
 const btns=[...MODES,`Hint ${s.hints}`,'Lens '+(s.loupe?'on':'off'),'Pause','Restart'];
 btns.forEach((b,i)=>{const x=20+i*116,y=722,sel=i===s.mode;
  c.fillStyle=sel?'#ffcf4d':'#fffaf0';rr(c,x,y,106,42,21);c.fill();
  c.strokeStyle='#b07d2b';c.lineWidth=1.6;rr(c,x,y,106,42,21);c.stroke();
  txt(c,b,x+53,y+22,'bold 14.5px Georgia',INK,'center')});
 // sidebar
 const sx=956;c.fillStyle='#fffaf0';rr(c,sx,96,304,668,16);c.fill();
 c.strokeStyle='#d9c08a';c.lineWidth=2;rr(c,sx,96,304,668,16);c.stroke();
 txt(c,'THE ATLAS — 16 PLACES',sx+152,122,'bold 16px Georgia',INK,'center');
 txt(c,'192 tells · shadow reveals them',sx+152,144,'italic 13.5px Georgia','#6b4a2a','center');
 PLACES.forEach((pl,i)=>{const x=sx+14+(i%4)*72,y=162+Math.floor(i/4)*76;
  const g=c.createLinearGradient(0,y,0,y+58);g.addColorStop(0,pl[1]);g.addColorStop(1,pl[2]);
  c.fillStyle=g;rr(c,x,y,64,58,9);c.fill();
  c.fillStyle='rgba(20,10,52,.55)';c.beginPath();c.moveTo(x+34,y);c.lineTo(x+64,y);c.lineTo(x+64,y+58);c.lineTo(x+18,y+58);c.fill();
  eclipseDisc(c,x+46,y+16,8,.55);
  c.fillStyle=pl[3];c.beginPath();c.arc(x+18,y+40,8,0,7);c.fill();
  if(i===s.scene){c.strokeStyle='#b3001b';c.lineWidth=3.4;rr(c,x,y,64,58,9);c.stroke()}
  if(s.stars[i])txt(c,'★'.repeat(s.stars[i]),x+32,y+68,'13px Georgia','#e8a100','center')});
 txt(c,'DIFFICULTY',sx+152,482,'bold 13px Georgia','#8a6a2f','center');
 DIFFS.forEach((d,i)=>{const x=sx+14+i*96;c.fillStyle=i===s.diff?'#2b1b4d':'#f1e3c2';
  rr(c,x,496,88,34,17);c.fill();txt(c,`${d[0]} ${d[1]}`,x+44,514,'bold 13.5px Georgia',i===s.diff?'#ffcf4d':INK,'center')});
 txt(c,`♥ ${s.hearts}    streak ×${s.streak}`,sx+152,550,'bold 19px Georgia','#b3001b','center');
 txt(c,s.umbra>0?`☾ umbra streak ×${s.umbra} — next shadow +${Math.min(300,150+s.umbra*25)}`
                :'☾ shadow catches build an umbra streak',
     sx+152,572,'bold 12.5px Georgia','#147d8f','center');
 txt(c,'COMBO',sx+24,588,'bold 12px Georgia','#8a6a2f');
 c.fillStyle='#e8dcc0';rr(c,sx+24,600,256,15,7);c.fill();
 c.fillStyle='#f4845f';rr(c,sx+24,600,256*s.combo,15,7);c.fill();
 txt(c,'MEDALS',sx+152,640,'bold 13px Georgia','#8a6a2f','center');
 for(let i=0;i<12;i++){const x=sx+28+i*23;c.fillStyle=i<s.medals?'#ffcf4d':'#e3d5b3';
  c.beginPath();c.arc(x,668,10,0,7);c.fill();txt(c,'★',x,669,'11px Georgia',i<s.medals?'#8a5a00':'#b8a67e','center')}
 txt(c,'Drag the shadow · H hint · L lens · N next',sx+152,706,'12.5px Georgia','#6b4a2a','center');
 txt(c,'Shadow tells glow · streaks +150→+300',sx+152,730,'bold 12.5px Georgia','#147d8f','center');
 if(s.win){c.fillStyle='rgba(20,10,40,.55)';c.fillRect(0,0,1280,800);
  c.fillStyle='#fffaf0';rr(c,390,250,500,300,22);c.fill();c.strokeStyle='#b07d2b';c.lineWidth=3;rr(c,390,250,500,300,22);c.stroke();
  eclipseDisc(c,640,322,34,.85);
  txt(c,'ECLIPSE LIFTED!',640,392,'bold 36px Georgia',INK,'center');
  txt(c,'★'.repeat(Math.max(1,s.hearts))+'☆'.repeat(3-Math.max(1,s.hearts)),640,432,'34px Georgia','#e8a100','center');
  txt(c,`${sc.name} authenticated · score ${s.score}`,640,472,'17px Georgia','#6b4a2a','center');
  c.fillStyle='#2b1b4d';rr(c,540,496,200,44,22);c.fill();
  txt(c,'Next place →',640,519,'bold 17px Georgia','#ffcf4d','center')}
 // twin loupe
 if(s.loupe&&s.mouse&&!s.win){PANELS.forEach(p=>{
   const mx2=s.mouse.panel===0?p.x+(s.mouse.x-PANELS[0].x):p.x+(s.mouse.x-PANELS[1].x);
   const my=s.mouse.y; if(mx2<p.x+40||mx2>p.x+p.w-40||my<p.y+40||my>p.y+p.h-40)return;
   c.save();c.beginPath();c.arc(mx2,my,44,0,7);c.clip();
   c.translate(mx2,my);c.scale(2.2,2.2);c.translate(-mx2,-my);
   scene(c,sc,p,p===PANELS[1],s,time);c.restore();
   c.strokeStyle='#b07d2b';c.lineWidth=5;c.beginPath();c.arc(mx2,my,44,0,7);c.stroke();
   c.strokeStyle='#7a4a12';c.lineWidth=7;c.beginPath();c.moveTo(mx2+38,my+38);c.lineTo(mx2+66,my+66);c.stroke()})}
}
