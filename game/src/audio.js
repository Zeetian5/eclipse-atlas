let ctx=null;
export function chime(ok=true){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
 const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';
 o.frequency.value=ok?880:220;g.gain.setValueAtTime(.12,ctx.currentTime);
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.35);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.36)}catch(e){}}
