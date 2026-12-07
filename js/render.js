(() => {
'use strict';
if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect){
 CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
  r=Math.max(0,Math.min(Array.isArray(r)?r[0]:r||0,w/2,h/2));
  this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);
  this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();
 };
}
const C=NL_CONFIG.colors,renderScriptUrl=document.currentScript.src;
let canvas,ctx,bg=null,bgKey='',layout=null,layoutKey='',curDpr=1;const rings=[],wireSprites=new Map();const iconSheet=new Image();iconSheet.src=new URL('../neon_icons.svg',document.currentScript.src).href;const tileSheet=new Image();tileSheet.src=new URL('../neon_tiles.svg',document.currentScript.src).href;const overlayArt={antivirus:null,hacker:null,hackerOff:null,virus:null,virusOff:null};let overlayLoadQueue=Promise.resolve();function loadOverlaySprite(key,path){overlayLoadQueue=overlayLoadQueue.then(()=>new Promise(resolve=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.drawImage(img,0,0,512,512);overlayArt[key]=c;img.onload=img.onerror=null;img.src='data:,';resolve();};img.onerror=()=>{img.onload=img.onerror=null;resolve();};img.src=new URL(path,renderScriptUrl).href;}));}loadOverlaySprite('antivirus','../generators/antivirus_transparent.png');loadOverlaySprite('hacker','../generators/hacker_final_transparent.png');loadOverlaySprite('hackerOff','../generators/hacker_off_transparent.png');loadOverlaySprite('virusOff','../generators/virus_dead_transparent.png');loadOverlaySprite('virus','../generators/virus_alive_transparent.png');
function resize(){const d=Math.min(window.devicePixelRatio||1,NL_CONFIG.DPR_MAX),w=innerWidth,h=innerHeight;curDpr=d;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);layout=null;layoutKey='';bg=null;bgKey='';staticBoard=null;staticBoardKey='';}
function makeLayout(level){const w=innerWidth,h=innerHeight,compact=w>h&&h<700,margin=compact?4:36,top=compact?4:74,bottom=compact?4:36,maxTile=compact?180:118;const tile=Math.max(22,Math.min((w-margin*2)/level.cols,(h-top-bottom)/level.rows,maxTile));const gw=tile*level.cols,gh=tile*level.rows;return {w,h,tile,x:(w-gw)/2,y:top+(h-top-bottom-gh)/2,compact};}
const THEMES=[
 {accent:'#43ffc0',rim:'rgba(67,255,192,.28)',bg0:'#04101f',bg1:'#082238',line:'#1f7fa0'},
 {accent:'#c78bff',rim:'rgba(199,139,255,.30)',bg0:'#0a0624',bg1:'#1c0f45',line:'#6a4cc4'},
 {accent:'#5fe3ff',rim:'rgba(95,227,255,.26)',bg0:'#120e09',bg1:'#241809',line:'#a06c1c'},
 {accent:'#a9e4ff',rim:'rgba(169,228,255,.28)',bg0:'#020d1a',bg1:'#052233',line:'#1b6e78'}
];
function themeOf(level){return Math.max(0,Math.min(3,Math.floor(((level.id||1)-1)/10)));}
function bgRng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const TAU=Math.PI*2;
function bgCore(g,T,W,H,cx,cy,R){
 g.fillStyle=T.line;g.globalAlpha=.45;
 for(let y=14;y<H;y+=28)for(let x=14;x<W;x+=28)g.fillRect(x,y,1.6,1.6);
 for(let i=0;i<30;i++){
  let x=R()*W,y=R()*H;const pts=[[x,y]],segs=3+((R()*3)|0);
  for(let k=0;k<segs;k++){const a=((R()*8)|0)*Math.PI/4,len=30+R()*90;x+=Math.cos(a)*len;y+=Math.sin(a)*len;pts.push([x,y]);}
  g.strokeStyle=T.line;g.lineWidth=1.6;g.globalAlpha=.55;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  for(const p of pts)g.lineTo(p[0],p[1]);g.stroke();
  g.beginPath();g.arc(x,y,4,0,TAU);g.stroke();
  g.fillStyle=T.accent;g.globalAlpha=.75;g.beginPath();g.arc(x,y,1.8,0,TAU);g.fill();
  const pi=(R()*(pts.length-1))|0,f=R(),a0=pts[pi],a1=pts[pi+1];
  g.globalAlpha=.9;g.fillRect(a0[0]+(a1[0]-a0[0])*f-3,a0[1]+(a1[1]-a0[1])*f-1.5,9,3);
 }
 g.strokeStyle=T.accent;g.lineWidth=1.4;
 for(let i=0;i<5;i++){
  const w=34+R()*26,h=24+R()*20,x=R()*(W-w),y=R()*(H-h);
  g.globalAlpha=.40;g.strokeRect(x,y,w,h);g.globalAlpha=.28;
  for(let k=1;k<4;k++){g.beginPath();g.moveTo(x+k*w/4,y);g.lineTo(x+k*w/4,y-5);g.moveTo(x+k*w/4,y+h);g.lineTo(x+k*w/4,y+h+5);g.stroke();}
 }
 for(let rr=1;rr<=6;rr++){g.globalAlpha=.16-rr*.019;g.beginPath();g.arc(cx,cy,rr*Math.max(W,H)*.11,0,TAU);g.stroke();}
}
function bgQuantum(g,T,W,H,cx,cy,R){
 const M=Math.max(W,H);g.strokeStyle=T.line;g.lineWidth=1.2;
 for(const [x,y] of [[W*.12,H*.85],[W*.88,H*.15],[W*.5,H*1.05]])
  for(let rr=18;rr<M*1.1;rr+=20){g.globalAlpha=.30*(1-rr/(M*1.15));g.beginPath();g.arc(x,y,rr,0,TAU);g.stroke();}
 for(let i=0;i<4;i++){
  const x=R()*W,y=R()*H,rad=18+R()*26,gr=g.createRadialGradient(x,y,0,x,y,rad);
  gr.addColorStop(0,'rgba(199,139,255,.55)');gr.addColorStop(1,'rgba(199,139,255,0)');
  g.globalAlpha=1;g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);
  g.fillStyle='#f0dcff';g.globalAlpha=.85;g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill();
 }
 for(let i=0;i<6;i++){
  const rx=W*(.16+R()*.3),ry=rx*(.25+R()*.3),rot=R()*Math.PI,ox=R()*W,oy=R()*H;
  g.strokeStyle=T.accent;g.lineWidth=1.3;g.globalAlpha=.24;g.beginPath();g.ellipse(ox,oy,rx,ry,rot,0,TAU);g.stroke();
  for(let k=0;k<3;k++){
   const a=R()*TAU;g.fillStyle=k?T.accent:'#ffd9f6';g.globalAlpha=.85;g.beginPath();
   g.arc(ox+rx*Math.cos(a)*Math.cos(rot)-ry*Math.sin(a)*Math.sin(rot),oy+rx*Math.cos(a)*Math.sin(rot)+ry*Math.sin(a)*Math.cos(rot),k?2.2:3,0,TAU);g.fill();
  }
 }
 g.fillStyle=T.accent;for(let i=0;i<60;i++){g.globalAlpha=.25+R()*.45;g.fillRect(R()*W,R()*H,1.8,1.8);}
}
function bgIntrusion(g,T,W,H,cx,cy,R){
 g.fillStyle='#000';g.globalAlpha=.14;for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1);
 g.fillStyle='#ffb340';
 for(let c=0;c<9;c++){
  const bx=R()*W,by=R()*H,n=14+((R()*20)|0),s=5+((R()*3)|0)*2;
  for(let i=0;i<n;i++){g.globalAlpha=.10+R()*.22;g.fillRect(bx+(((R()*8)|0)-4)*s,by+(((R()*5)|0)-2)*s,s-1,s-1);}
 }
 for(let i=0;i<12;i++){
  const y=R()*H,x0=R()*W*.5,len=W*(.25+R()*.5);
  g.globalAlpha=.20;g.strokeStyle=T.line;g.lineWidth=1.2;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+len,y);g.stroke();
  for(let p=0;p<3;p++){g.globalAlpha=.55;g.fillStyle='#ffc766';g.fillRect(x0+R()*len,y-1.5,10+R()*16,3);}
 }
 for(let i=0;i<10;i++){
  const y=R()*H,h=3+R()*14,x=R()*W*.6,w=W*(.15+R()*.45);
  g.globalAlpha=.10+R()*.08;g.fillStyle=T.line;g.fillRect(x,y,w,h);
  g.globalAlpha=.16;g.fillStyle='#5fe3ff';g.fillRect(x+10,y+h+1,w*.5,1.5);
 }
 g.font='bold 11px monospace';g.textBaseline='top';g.fillStyle='#ffb340';
 for(const side of [0,1])for(let c=0;c<3;c++){
  const x=side?W-24-c*36:8+c*36;
  for(let y=0;y<H;y+=14){g.globalAlpha=.16+R()*.22;g.fillText(((R()*256)|0).toString(16).toUpperCase().padStart(2,'0'),x,y);}
 }
 g.strokeStyle='#ffb340';g.lineWidth=2.4;g.globalAlpha=.22;
 for(const yy of [6,H-18])for(let x=8;x<W;x+=22){g.beginPath();g.moveTo(x,yy);g.lineTo(x+7,yy+6);g.lineTo(x,yy+12);g.stroke();}
 g.strokeStyle='#ffc766';g.lineWidth=1.6;
 for(let k=0;k<2;k++){
  let x=k?W:0,y=H*(k?.25:.7);g.globalAlpha=.35;g.beginPath();g.moveTo(x,y);
  for(let s=0;s<7;s++){x+=(k?-1:1)*(W*.04+R()*W*.05);y+=(R()-.5)*H*.18;g.lineTo(x,y);}
  g.stroke();
 }
}
function bgNeural(g,T,W,H,cx,cy,R){
 const n=Math.round(W*H/9000),pts=[];for(let i=0;i<n;i++)pts.push({x:R()*W,y:R()*H});
 g.strokeStyle=T.line;g.lineWidth=1;g.globalAlpha=.30;
 for(const p of pts){const near=pts.map(q=>({q,d:(q.x-p.x)**2+(q.y-p.y)**2})).filter(o=>o.d>0).sort((a,b)=>a.d-b.d).slice(0,2);for(const o of near){g.beginPath();g.moveTo(p.x,p.y);g.lineTo(o.q.x,o.q.y);g.stroke();}}
 for(const p of pts){const bright=R()<.14;if(bright){const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,14);gr.addColorStop(0,'rgba(169,228,255,.55)');gr.addColorStop(1,'rgba(169,228,255,0)');g.globalAlpha=1;g.fillStyle=gr;g.fillRect(p.x-14,p.y-14,28,28);}g.globalAlpha=bright?.8:.35;g.fillStyle=bright?'#d8f4ff':T.line;g.beginPath();g.arc(p.x,p.y,bright?2.4:1.8,0,TAU);g.fill();}
}
const BG_DRAW=[bgCore,bgQuantum,bgIntrusion,bgNeural];
function background(level,l){
 const th=themeOf(level),bw=l.tile*level.cols,bh=l.tile*level.rows,key=[th,l.w,l.h,Math.round(l.x),Math.round(l.y),Math.round(bw),Math.round(bh),curDpr].join('|');
 if(bg&&bgKey===key)return bg;
 const b=document.createElement('canvas');b.width=Math.max(1,Math.ceil(l.w*curDpr));b.height=Math.max(1,Math.ceil(l.h*curDpr));const g=b.getContext('2d');g.scale(curDpr,curDpr);
 const T=THEMES[th],W=l.w,H=l.h,cx=l.x+bw/2,cy=l.y+bh/2,base=g.createLinearGradient(0,0,0,H);base.addColorStop(0,T.bg0);base.addColorStop(1,T.bg1);g.fillStyle=base;g.fillRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
 BG_DRAW[th](g,T,W,H,cx,cy,bgRng(1000+th*77));g.globalAlpha=1;
 const rr=Math.max(bw,bh)*.78,cz=g.createRadialGradient(cx,cy,rr*.35,cx,cy,rr);cz.addColorStop(0,'rgba(2,6,12,'+(th===2?.74:.88)+')');cz.addColorStop(1,'rgba(2,6,12,0)');g.fillStyle=cz;g.fillRect(0,0,W,H);
 const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 bg=b;bgKey=key;return bg;
}
function ensureLayout(level){const key=[level.id,level.cols,level.rows,innerWidth,innerHeight].join(':');if(!layout||layoutKey!==key){layout=makeLayout(level);layoutKey=key;}return layout;}
function center(tile,l){return {x:l.x+(tile.x+.5)*l.tile,y:l.y+(tile.y+.5)*l.tile};}
function wirePath(t,ops,s,g=ctx){
 g.beginPath();const shape=(t.t==='gate'||t.t==='switch')?(t.wire||'straight'):t.t;
 if(shape==='straight'){const a=ops[0],b=ops[1];g.moveTo(NLX(a,s),NLY(a,s));g.lineTo(NLX(b,s),NLY(b,s));}
 else if(shape==='corner'){const a=ops[0],b=ops[1];g.moveTo(NLX(a,s),NLY(a,s));g.quadraticCurveTo(0,0,NLX(b,s),NLY(b,s));}
 else{for(const d of ops){g.moveTo(0,0);g.lineTo(NLX(d,s),NLY(d,s));}}
}
function wireSprite(shape,ops,tile,active,accent){
 const sizeKey=Math.round(tile*100),key=shape+'|'+ops.join('')+'|'+sizeKey+'|'+(active?accent:'off')+'|'+curDpr;
 let entry=wireSprites.get(key);if(entry)return entry;
 if(wireSprites.size>96)wireSprites.clear();
 const half=Math.ceil(tile*.72),cv=document.createElement('canvas');
 cv.width=cv.height=Math.max(1,Math.ceil(half*2*curDpr));
 const g=cv.getContext('2d');g.scale(curDpr,curDpr);g.translate(half,half);
 g.lineCap='round';g.lineJoin='round';
 const w=Math.max(3,tile*.055),fake={t:shape},s=tile*.5,body=active?accent:'#a9c7df';
 const stroke=(width,color,alpha,blur)=>{
  g.lineWidth=width;g.strokeStyle=color;g.globalAlpha=alpha;g.shadowColor=color;g.shadowBlur=blur;
  wirePath(fake,ops,s,g);g.stroke();
 };
 if(active){
  stroke(w*3.4,body,.16,tile*.22);
  stroke(w*1.9,body,.38,tile*.12);
  stroke(w,body,1,tile*.055);
  stroke(w*.36,'#ffffff',.96,0);
 }else{
  stroke(w*2.1,body,.10,tile*.055);
  stroke(w*.9,body,.88,0);
 }
 if(shape==='tee'||shape==='cross'){
  g.shadowBlur=0;g.globalAlpha=1;g.fillStyle=active?'#ffffff':body;
  g.beginPath();g.arc(0,0,Math.max(2,tile*.045),0,Math.PI*2);g.fill();
 }
 g.globalAlpha=1;g.shadowBlur=0;
 entry={canvas:cv,half};wireSprites.set(key,entry);return entry;
}
function drawWire(t,l,active,world){
 const visualTile=t.t==='gate'?{...t,open:true}:t.t==='switch'?{...t,t:t.wire||'straight'}:t;
 const ops=NL_SIM.openings(visualTile);if(!ops.length)return;
 const shape=(t.t==='gate'||t.t==='switch')?(t.wire||'straight'):t.t;
 const accent=(THEMES[Math.max(0,Math.min(3,world|0))]||THEMES[0]).accent;
 const sprite=wireSprite(shape,ops,l.tile,active,accent),c=center(t,l),diameter=sprite.half*2;
 ctx.drawImage(sprite.canvas,c.x-sprite.half,c.y-sprite.half,diameter,diameter);
}
function NLX(d,s){return d===1?s:d===3?-s:0;}function NLY(d,s){return d===2?s:d===0?-s:0;}
function drawPortal(t,l,now,state,level){
 const c=center(t,l),s=l.tile,ops=NL_SIM.openings(t),d=ops[0]??0;
 const id=String(t.portalId||'portal-1'),cache=state.renderCache,color=cache&&cache.portalColors?cache.portalColors.get(id)||'#69f0a8':'#69f0a8';
 const start=d*Math.PI/2-Math.PI/4,end=start+Math.PI*1.5;
 const active=!!(state.sim&&state.sim.portalActivated&&state.sim.portalActivated.has(t.x+','+t.y));
 const pulse=.5+.5*Math.sin(now/210);
 ctx.save();ctx.translate(c.x,c.y);
 ctx.fillStyle='rgba(3,12,27,.96)';ctx.beginPath();ctx.arc(0,0,s*.31,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle=color;ctx.lineCap='round';ctx.lineWidth=Math.max(3,s*.065);
 ctx.globalAlpha=active?.8:.95;ctx.beginPath();ctx.arc(0,0,s*(.29+(active?pulse*.025:0)),start,end);ctx.stroke();
 ctx.globalAlpha=.35;ctx.lineWidth=Math.max(1.5,s*.018);ctx.beginPath();ctx.arc(0,0,s*.19,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=active?.65:.3;ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,s*.075,0,Math.PI*2);ctx.fill();
 ctx.globalAlpha=1;ctx.save();ctx.rotate(d*Math.PI/2);ctx.strokeStyle='#eaffff';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=Math.max(2.5,s*.052);ctx.shadowColor=color;ctx.shadowBlur=s*.10;ctx.beginPath();if(t.portalRole==='in'){ctx.moveTo(0,-s*.18);ctx.lineTo(0,-s*.018);ctx.moveTo(-s*.075,-s*.085);ctx.lineTo(0,-s*.018);ctx.lineTo(s*.075,-s*.085);}else if(t.portalRole==='out'){ctx.moveTo(0,-s*.018);ctx.lineTo(0,-s*.18);ctx.moveTo(-s*.075,-s*.11);ctx.lineTo(0,-s*.18);ctx.lineTo(s*.075,-s*.11);}else{ctx.moveTo(0,-s*.15);ctx.lineTo(0,s*.15);ctx.moveTo(-s*.07,-s*.08);ctx.lineTo(0,-s*.15);ctx.lineTo(s*.07,-s*.08);ctx.moveTo(-s*.07,s*.08);ctx.lineTo(0,s*.15);ctx.lineTo(s*.07,s*.08);}ctx.stroke();ctx.restore();
 ctx.restore();
}
function switchIsActive(t,state){
 const cache=state.renderCache;
 return cache&&cache.switchActive?cache.switchActive.has(t.x+','+t.y):!!(state.sim&&state.sim.traces&&state.sim.traces.some(tr=>tr.x===t.x&&tr.y===t.y&&tr.to===-1));
}
function drawSwitchSprite(t,x,y,size,state){
 // Draw only the lever artwork. The cell background is rendered separately,
 // just like every other tile, and the cable remains underneath the lever.
 const active=switchIsActive(t,state),pivotX=x+size*.5,pivotY=y+size*.60;
 const tipX=x+size*(active?.64:.36),tipY=y+size*.36;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 // Thick layered glow makes the small lever clearly readable at game scale.
 for(const [color,width,alpha] of [
  ['#b6ff3b',size*.17,.10],
  ['#b6ff3b',size*.115,.24],
  ['#b6ff3b',size*.075,.42],
  ['#b6ff3b',size*.052,1],
  ['#f3ffd6',size*.019,.95]
 ]){
  ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;
  ctx.beginPath();ctx.moveTo(x+size*.30,y+size*.68);ctx.lineTo(x+size*.70,y+size*.68);ctx.stroke();
  ctx.beginPath();ctx.moveTo(pivotX,pivotY);ctx.lineTo(tipX,tipY);ctx.stroke();
 }
 ctx.globalAlpha=1;
 ctx.fillStyle='rgba(182,255,59,.24)';ctx.beginPath();ctx.arc(tipX,tipY,size*.105,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#b6ff3b';ctx.beginPath();ctx.arc(tipX,tipY,size*.072,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#f3ffd6';ctx.beginPath();ctx.arc(tipX,tipY,size*.026,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#b6ff3b';ctx.beginPath();ctx.arc(pivotX,pivotY,size*.052,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#f3ffd6';ctx.beginPath();ctx.arc(pivotX,pivotY,size*.019,0,Math.PI*2);ctx.fill();
 ctx.restore();
}
function drawSwitchGate(t,l,now,state){
 if(t.t!=='gate')return;
 const c=center(t,l),s=l.tile,open=t.open===true;
 ctx.save();ctx.translate(c.x,c.y);
 ctx.fillStyle='rgba(3,10,23,.95)';ctx.strokeStyle=open?'#49ffad':'#ff5268';ctx.lineWidth=Math.max(2,s*.035);
 ctx.beginPath();ctx.roundRect(-s*.25,-s*.23,s*.5,s*.46,6);ctx.fill();ctx.stroke();
 ctx.strokeStyle=open?'#49ffad':'#ff5268';ctx.lineWidth=Math.max(3,s*.045);ctx.lineCap='round';
 if(open){for(const x of [-.13,0,.13]){ctx.beginPath();ctx.moveTo(x*s-s*.18,-s*.16);ctx.lineTo(x*s-s*.18,s*.16);ctx.stroke();}}
 else{for(const x of [-.13,0,.13]){ctx.beginPath();ctx.moveTo(x*s,-s*.16);ctx.lineTo(x*s,s*.16);ctx.stroke();}}
 ctx.restore();
}
function drawAntivirusOverlay(size){
 // Fallback artwork: keep the medical cross hollow, with only a neon outline.
 ctx.save();
 const s=size;
 ctx.beginPath();
 ctx.moveTo(0,-s*.205);ctx.lineTo(s*.155,-s*.135);ctx.lineTo(s*.14,s*.055);
 ctx.quadraticCurveTo(s*.105,s*.155,0,s*.215);
 ctx.quadraticCurveTo(-s*.105,s*.155,-s*.14,s*.055);
 ctx.lineTo(-s*.155,-s*.135);ctx.closePath();
 ctx.fillStyle='#073d70';ctx.strokeStyle='#55dfff';ctx.lineWidth=Math.max(2,s*.025);
 ctx.shadowColor='#19cfff';ctx.shadowBlur=s*.16;ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 const arm=s*.255,thick=s*.112;
 ctx.beginPath();
 ctx.moveTo(-arm/2,-thick/2);ctx.lineTo(-thick/2,-thick/2);
 ctx.lineTo(-thick/2,-arm/2);ctx.lineTo(thick/2,-arm/2);
 ctx.lineTo(thick/2,-thick/2);ctx.lineTo(arm/2,-thick/2);
 ctx.lineTo(arm/2,thick/2);ctx.lineTo(thick/2,thick/2);
 ctx.lineTo(thick/2,arm/2);ctx.lineTo(-thick/2,arm/2);
 ctx.lineTo(-thick/2,thick/2);ctx.lineTo(-arm/2,thick/2);ctx.closePath();
 ctx.strokeStyle='#35ff83';ctx.lineJoin='round';ctx.lineWidth=Math.max(2,s*.018);
 ctx.shadowColor='#35ff83';ctx.shadowBlur=s*.12;ctx.stroke();
 ctx.restore();
}
function drawVirusOverlay(size){
 const spikes=12,outer=size*.225,inner=size*.17;
 ctx.save();ctx.rotate(-Math.PI/2);
 ctx.beginPath();
 for(let i=0;i<spikes*2;i++){
  const a=i*Math.PI/spikes,r=i%2===0?outer:inner,x=Math.cos(a)*r,y=Math.sin(a)*r;
  if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
 }
 ctx.closePath();
 ctx.fillStyle='#d7193f';ctx.strokeStyle='#ff6576';ctx.lineWidth=Math.max(1.5,size*.022);
 ctx.shadowColor='#ff244f';ctx.shadowBlur=size*.09;ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 const core=ctx.createRadialGradient(-size*.045,-size*.055,size*.012,0,0,size*.155);
 core.addColorStop(0,'#ffb0a8');core.addColorStop(.28,'#ff5265');core.addColorStop(1,'#9d102e');
 ctx.beginPath();ctx.arc(0,0,size*.148,0,Math.PI*2);ctx.fillStyle=core;ctx.fill();
 ctx.strokeStyle='#ff9a9c';ctx.globalAlpha=.8;ctx.lineWidth=Math.max(1,size*.012);ctx.stroke();
 ctx.globalAlpha=.65;ctx.fillStyle='#ffe1d8';ctx.beginPath();ctx.ellipse(-size*.045,-size*.065,size*.035,size*.018,-.5,0,Math.PI*2);ctx.fill();
 ctx.restore();
}
const overlaySprites=new Map(),overlayGlows=new Map();
// PERF: shadowBlur is very expensive when applied to drawImage every frame. The neon halo of
// virus/hacker/antivirus is baked ONCE per (type,state,size,dpr) into a cached canvas and then blitted.
function overlaySprite(type,disabled,art,s,d){
 const dpr=curDpr,key=type+(disabled?'-off|':'|')+Math.round(s)+'|'+dpr;
 let e=overlaySprites.get(key);if(e)return e;
 if(overlaySprites.size>24)overlaySprites.clear();
 const glow=type==='antivirus'?'#35ff83':type==='hacker'?(disabled?'#278dff':'#ff315b'):(disabled?'#43aaff':'#ff315b');
 const halo=type==='virus'?.46:type==='hacker'?.38:.42;
 const half=Math.ceil(d*.58+s*halo*1.1);
 const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(half*2*dpr);
 const g=cv.getContext('2d');g.scale(dpr,dpr);g.translate(half,half);g.shadowColor=glow;
 g.globalAlpha=.82;g.shadowBlur=s*halo;g.drawImage(art,-d*.58,-d*.58,d*1.16,d*1.16);
 g.globalAlpha=.72;g.shadowBlur=s*halo*.62;g.drawImage(art,-d*.55,-d*.55,d*1.10,d*1.10);
 e={cv,half};overlaySprites.set(key,e);return e;
}
// Soft red glow disc for the living virus pulse (replaces per-frame shadowBlur + 'screen' compositing).
function overlayGlow(d,color){
 const dpr=curDpr,key=color+'|'+Math.round(d)+'|'+dpr;
 let e=overlayGlows.get(key);if(e)return e;
 if(overlayGlows.size>24)overlayGlows.clear();
 const r=d*.37*1.35,half=Math.ceil(r);
 const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(half*2*dpr);
 const g=cv.getContext('2d');g.scale(dpr,dpr);g.translate(half,half);
 const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,color);gr.addColorStop(.55,color.replace('1)','.45)'));gr.addColorStop(1,color.replace('1)','0)'));
 g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();
 e={cv,half};overlayGlows.set(key,e);return e;
}
// Hacker code is pre-rendered into a tiny set of frames per tile size/state.
// Runtime only blits one cached frame; glyphs and layout are never rebuilt per frame.
const hackerCodeCache=new Map(),HACKER_CODE_FRAMES=8,HACKER_CODE_TEXT='01AF3C9E7B2D4F8A0101101010011010';
function hackerCodeFrames(size,disabled){
 const dpr=curDpr,key=Math.round(size*100)+'|'+dpr+'|'+(disabled?'green':'red');
 let frames=hackerCodeCache.get(key);if(frames)return frames;
 const color=disabled?'#65ff91':'#ff657d',w=Math.ceil(size*dpr),h=Math.ceil(size*dpr);
 const lineH=Math.max(7,size*.105),font=Math.max(6,size*.095);frames=[];
 for(let frame=0;frame<HACKER_CODE_FRAMES;frame++){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const g=cv.getContext('2d');g.scale(dpr,dpr);g.fillStyle='rgba(3,5,12,.18)';g.fillRect(0,0,size,size);
  g.font='bold '+font+'px monospace';g.textAlign='center';g.textBaseline='middle';
  const columns=Math.max(5,Math.ceil(size/(font*1.65))),shift=frame/HACKER_CODE_FRAMES*lineH;
  for(let col=0;col<columns;col++){
   const x=(col+.5)*size/columns,offset=(col*7)%HACKER_CODE_TEXT.length;
   for(let row=-1;row<Math.ceil(size/lineH)+2;row++){
    const ch=HACKER_CODE_TEXT[(offset+row+HACKER_CODE_TEXT.length*4)%HACKER_CODE_TEXT.length];
    g.globalAlpha=col%3===0?.52:.34;g.fillStyle=color;g.fillText(ch,x,row*lineH+shift);
   }
  }
  g.globalAlpha=.12;g.fillStyle=disabled?'#b8ffc9':'#ffb0bd';
  for(let y=(frame*lineH/2)%Math.max(1,size*.32);y<size;y+=size*.32)g.fillRect(0,y,size,Math.max(1,size*.012));
  frames.push(cv);
 }
 hackerCodeCache.set(key,frames);
 if(hackerCodeCache.size>16)hackerCodeCache.delete(hackerCodeCache.keys().next().value);
 return frames;
}
function drawHackerCode(t,l,state,now){
 const overlay=t.over||t.overlay,type=typeof overlay==='string'?overlay:overlay&&overlay.type;
 if(type!=='hacker')return;
 const key=t.x+','+t.y,cache=state&&state.renderCache;
 const disabled=cache&&cache.passedHackers?cache.passedHackers.has(key):!!(state&&state.sim&&state.sim.passedHackers&&state.sim.passedHackers.some(q=>q.x===t.x&&q.y===t.y));
 const frames=hackerCodeFrames(l.tile,disabled),frame=Math.floor((now||0)/145)%frames.length;
 const x=l.x+t.x*l.tile,y=l.y+t.y*l.tile;
 ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,l.tile-4,l.tile-4);ctx.clip();
 ctx.globalAlpha=disabled?.78:.72;ctx.drawImage(frames[frame],x,y,l.tile,l.tile);ctx.restore();
}
function drawOverlay(t,l,state,now){
 const overlay=t.over||t.overlay,overlayType=typeof overlay==='string'?overlay:overlay&&overlay.type;
 const c=center(t,l),s=l.tile;
 let art=null;
 if(overlayType==='antivirus')art=overlayArt.antivirus;
 else if(overlayType==='hacker'){
  const cache=state&&state.renderCache,disabled=cache&&cache.passedHackers?cache.passedHackers.has(t.x+','+t.y):!!(state&&state.sim&&state.sim.passedHackers&&state.sim.passedHackers.some(q=>q.x===t.x&&q.y===t.y));
  art=disabled?overlayArt.hackerOff:overlayArt.hacker;
 }else if(overlayType==='virus'){
  const cache=state&&state.renderCache,neutralized=cache&&cache.neutralizedViruses?cache.neutralizedViruses.has(t.x+','+t.y):!!(state&&state.sim&&state.sim.traces&&state.sim.traces.some(q=>q.x===t.x&&q.y===t.y&&!q.infected));
  art=neutralized?overlayArt.virusOff:overlayArt.virus;
 }
if(art&&art.width>0){
  const d=s*((overlayType==='hacker'||overlayType==='antivirus')?.9:.86);
  const disabled=overlayType==='hacker'?art===overlayArt.hackerOff:overlayType==='virus'?art===overlayArt.virusOff:false;
  const sp=overlaySprite(overlayType,disabled,art,s,d);
  ctx.save();
  ctx.shadowBlur=0;ctx.shadowColor='transparent';
  if(overlayType==='antivirus'){
   // A faint honeycomb energy dome fills this tile behind the antivirus icon.
   // Hexagons fade toward the tile edges; the soft dome contour is made from simple paths.
   ctx.save();
   const tileLeft=c.x-s*.5,tileTop=c.y-s*.5;
   ctx.beginPath();ctx.rect(tileLeft,tileTop,s,s);ctx.clip();
   const hexR=s*.105,hexW=hexR*Math.sqrt(3),hexH=hexR*1.5;
   const cols=Math.ceil(s/hexW)+3,rows=Math.ceil(s/hexH)+3;
   const breathe=.5+.5*Math.sin((now||0)/1800);
   for(let row=-1;row<rows;row++){
    for(let col=-1;col<cols;col++){
     const hx=tileLeft+col*hexW+(row%2)*hexW*.5+hexW*.5;
     const hy=tileTop+row*hexH+hexR;
     const nx=(hx-c.x)/(s*.72),ny=(hy-c.y)/(s*.72);
     const dist=Math.sqrt(nx*nx+ny*ny);
     const dome=Math.max(0,1-dist*.72);
     if(dome<=0)continue;
     ctx.globalAlpha=(.075+.025*breathe)*dome;
     ctx.fillStyle='#35ffad';
     ctx.strokeStyle='#69ffd0';
     ctx.lineWidth=Math.max(.7,s*.004);
     ctx.beginPath();
     for(let k=0;k<6;k++){
      const a=Math.PI/3*k+Math.PI/6;
      const px=hx+Math.cos(a)*hexR,py=hy+Math.sin(a)*hexR;
      if(k===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
     }
     ctx.closePath();ctx.fill();ctx.globalAlpha*=1.9;ctx.stroke();
    }
   }
   // Gentle curved upper/lower edges suggest a transparent protective dome.
   ctx.globalAlpha=.15+.04*breathe;ctx.strokeStyle='#55ffc0';
   ctx.lineWidth=Math.max(1,s*.008);
   ctx.beginPath();ctx.ellipse(c.x,c.y+s*.06,s*.47,s*.40,0,Math.PI,Math.PI*2);ctx.stroke();
   ctx.beginPath();ctx.ellipse(c.x,c.y-s*.06,s*.47,s*.40,0,0,Math.PI);ctx.stroke();
   ctx.restore();
  }
  ctx.drawImage(sp.cv,c.x-sp.half,c.y-sp.half,sp.half*2,sp.half*2);
  if(overlayType==='hacker'){
   // Lightweight digital accents: simple strokes only, no blur or compositing.
   ctx.save();
   if(!disabled){
    const phase=(now||0)/1100;
    ctx.lineWidth=Math.max(1,d*.012);ctx.lineCap='round';
    for(let k=0;k<3;k++){
     const a=phase+k*Math.PI*2/3;
     const x1=c.x+Math.cos(a)*d*.43,y1=c.y+Math.sin(a)*d*.40;
     const x2=c.x+Math.cos(a+.16)*d*.43,y2=c.y+Math.sin(a+.16)*d*.40;
     ctx.globalAlpha=.35+.2*(.5+.5*Math.sin(phase*2+k));
     ctx.strokeStyle='#ff5477';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    }
    const scan=((now||0)%2600)/2600;
    ctx.globalAlpha=.18;ctx.fillStyle='#ff7890';
    ctx.fillRect(c.x-d*.27,c.y-d*.18+scan*d*.36,d*.54,Math.max(1,d*.01));
   }else{
    const pulse=.5+.5*Math.sin((now||0)/1900);
    ctx.globalAlpha=.12+.08*pulse;ctx.strokeStyle='#55aaff';
    ctx.lineWidth=Math.max(1,d*.012);ctx.beginPath();ctx.arc(c.x,c.y,d*.42,0,Math.PI*2);ctx.stroke();
   }
   ctx.restore();
  }
  if(overlayType==='virus'){
   if(disabled){
    // Calm containment ring, drawn with simple strokes only.
    const pulse=.5+.5*Math.sin((now||0)/1750);
    ctx.save();ctx.globalAlpha=.22+.10*pulse;ctx.strokeStyle='#65bdff';
    ctx.lineWidth=Math.max(1,d*.012);ctx.setLineDash([d*.045,d*.055]);
    ctx.lineDashOffset=-(now||0)/150;
    ctx.beginPath();ctx.arc(c.x,c.y,d*.43,0,Math.PI*2);ctx.stroke();
    ctx.setLineDash([]);ctx.restore();
   }else{
    // Slow breathing neon pulse (cached glow sprite) + occasional rectangular signal corruption (plain fillRect).
    const pulse=.5+.5*Math.sin((now||0)/1150);
    ctx.save();
    const gl=overlayGlow(d,'rgba(255,35,79,1)');
    ctx.globalAlpha=.30+.34*pulse;
    ctx.drawImage(gl.cv,c.x-gl.half,c.y-gl.half,gl.half*2,gl.half*2);
    const tick=Math.floor((now||0)/170),phase=((now||0)%1700)/1700;
    for(let k=0;k<4;k++){
     const seed=(tick*17+k*29+Math.floor(t.x*7+t.y*13))%97;
     if(seed%3===0)continue;
     const bx=c.x-d*.48+((seed*37)%83)/83*d*.96;
     const by=c.y-d*.43+((seed*19)%79)/79*d*.86;
     const bw=d*(.10+((seed*11)%17)/100),bh=d*(.018+((seed*7)%5)/180);
     ctx.globalAlpha=(.18+.38*(.5+.5*Math.sin((now||0)/230+k*2)))*(phase<.26?1:.42);
     ctx.fillStyle=(k%2===0?'#ff365f':'#ff9aaa');
     ctx.fillRect(bx,by,bw,bh);
     if(k===1){ctx.globalAlpha*=.7;ctx.fillRect(bx-d*.035,by+bh+d*.012,bw*.72,bh*.7);}
    }
    // Rare, slow eye blink: a brief neon flare about once every 7 seconds (no shadowBlur).
    const blinkPhase=((now||0)%7200)/7200;
    const blink=blinkPhase>.91&&blinkPhase<.955?Math.sin(Math.PI*(blinkPhase-.91)/.045):0;
    if(blink>0){
     for(const ex of [-1,1]){
      ctx.fillStyle='#ff174b';ctx.globalAlpha=.30*blink;
      ctx.beginPath();ctx.ellipse(c.x+ex*d*.105,c.y-d*.055,d*.06,d*.034,ex*-.12,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#fff0f3';ctx.globalAlpha=.65*blink;
      ctx.beginPath();ctx.ellipse(c.x+ex*d*.105,c.y-d*.055,d*.038,d*.019,ex*-.12,0,Math.PI*2);ctx.fill();
     }
    }
    // Fine horizontal scan fragment gives the red aura a corrupted-screen feel.
    ctx.globalAlpha=.16+.10*pulse;ctx.fillStyle='#ff4568';ctx.fillRect(c.x-d*.42,c.y+d*.29,d*.84,Math.max(1,d*.009));
    ctx.restore();
   }
  }
  ctx.restore();
  return;
 }
 // Keep the original vector artwork as a safe fallback while PNG assets load or if a file is unavailable.
 ctx.save();
 ctx.translate(c.x,c.y);
 ctx.fillStyle='rgba(3,10,23,.96)';
 ctx.beginPath();ctx.arc(0,0,s*.285,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(74,163,240,.5)';ctx.lineWidth=Math.max(1,s*.012);
 ctx.beginPath();ctx.arc(0,0,s*.285,0,Math.PI*2);ctx.stroke();
 if(overlayType==='virus'){drawVirusOverlay(s);}
 else if(overlayType==='antivirus'){drawAntivirusOverlay(s);}
 else if(overlayType==='key'){
  const gold='#ffb02e',shine='#fff1cf';
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=gold;ctx.globalAlpha=.16;ctx.lineWidth=s*.105;
  ctx.beginPath();ctx.arc(-s*.075,-s*.035,s*.105,0,Math.PI*2);ctx.moveTo(s*.025,-s*.035);ctx.lineTo(s*.19,-s*.035);ctx.lineTo(s*.19,s*.055);ctx.moveTo(s*.125,-s*.035);ctx.lineTo(s*.125,s*.035);ctx.stroke();
  ctx.globalAlpha=.28;ctx.lineWidth=s*.065;
  ctx.beginPath();ctx.arc(-s*.075,-s*.035,s*.105,0,Math.PI*2);ctx.moveTo(s*.025,-s*.035);ctx.lineTo(s*.19,-s*.035);ctx.lineTo(s*.19,s*.055);ctx.moveTo(s*.125,-s*.035);ctx.lineTo(s*.125,s*.035);ctx.stroke();
  ctx.globalAlpha=1;ctx.lineWidth=Math.max(2,s*.032);
  ctx.beginPath();ctx.arc(-s*.075,-s*.035,s*.105,0,Math.PI*2);ctx.moveTo(s*.025,-s*.035);ctx.lineTo(s*.19,-s*.035);ctx.lineTo(s*.19,s*.055);ctx.moveTo(s*.125,-s*.035);ctx.lineTo(s*.125,s*.035);ctx.stroke();
  ctx.strokeStyle=shine;ctx.globalAlpha=.9;ctx.lineWidth=Math.max(1,s*.011);
  ctx.beginPath();ctx.arc(-s*.075,-s*.035,s*.105,0,Math.PI*2);ctx.moveTo(s*.025,-s*.035);ctx.lineTo(s*.19,-s*.035);ctx.lineTo(s*.19,s*.055);ctx.moveTo(s*.125,-s*.035);ctx.lineTo(s*.125,s*.035);ctx.stroke();
 }else{
  const red='#ff2d6f',pale='#ffd9e6';
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3,x=Math.cos(a)*s*.19,y=Math.sin(a)*s*.19;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();
  ctx.fillStyle='rgba(255,45,111,.08)';ctx.fill();
  ctx.strokeStyle=red;ctx.globalAlpha=.15;ctx.lineWidth=s*.095;ctx.stroke();
  ctx.globalAlpha=.3;ctx.lineWidth=s*.055;ctx.stroke();
  ctx.globalAlpha=1;ctx.lineWidth=Math.max(2,s*.027);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.105,-s*.065);ctx.lineTo(-s*.155,0);ctx.lineTo(-s*.105,s*.065);
  ctx.moveTo(s*.105,-s*.065);ctx.lineTo(s*.155,0);ctx.lineTo(s*.105,s*.065);
  ctx.moveTo(s*.025,-s*.105);ctx.lineTo(-s*.025,-s*.005);ctx.lineTo(s*.025,-s*.005);ctx.lineTo(-s*.025,s*.105);
  ctx.strokeStyle=red;ctx.globalAlpha=.22;ctx.lineWidth=s*.065;ctx.stroke();
  ctx.globalAlpha=1;ctx.lineWidth=Math.max(1.7,s*.022);ctx.stroke();
  ctx.strokeStyle=pale;ctx.globalAlpha=.9;ctx.lineWidth=Math.max(1,s*.009);ctx.stroke();
 }
 ctx.restore();
}
function drawEndpointPorts(t,x,y,size,world){
 if(!t.endpointShape)return;
 const ops=NL_SIM.openings(t);if(!ops.length)return;
 const cx=x+size/2,cy=y+size/2,inner=size*.29,outer=size*.5,accent=(THEMES[Math.max(0,Math.min(3,world|0))]||THEMES[0]).accent;
 ctx.save();ctx.lineCap='round';ctx.strokeStyle=accent;ctx.globalAlpha=.95;ctx.lineWidth=Math.max(3,size*.055);
 ctx.beginPath();for(const d of ops){const a=dirPoint(d,inner),b=dirPoint(d,outer);ctx.moveTo(cx+a.x,cy+a.y);ctx.lineTo(cx+b.x,cy+b.y);}ctx.stroke();
 ctx.globalAlpha=.22;ctx.strokeStyle=accent;ctx.lineWidth=Math.max(7,size*.12);ctx.stroke();ctx.restore();
}
function drawWifiSignal(x,y,size,now){
 // Five classic nested Wi-Fi arcs, centred above the signal dot.
 const scale=size/140*1.25,cx=x+size*.5,cy=y+size*.70;
 const radii=[13,22,31,40,49],cycle=(now%1700)/1000;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<radii.length;i++){
  const phase=(cycle-i*.145+1.7)%1.7;
  const wave=phase<.72?Math.sin(Math.PI*phase/.72):0;
  const alpha=.10+.90*wave,r=radii[i]*scale;
  // A true Wi-Fi arc: a clean upper semicircle, open at the bottom.
  const drawArc=(width,color,opacity,blur)=>{
   ctx.globalAlpha=alpha*opacity;ctx.strokeStyle=color;ctx.lineWidth=width*scale;
   ctx.shadowColor='#2dff9a';ctx.shadowBlur=blur*scale;
   ctx.beginPath();ctx.arc(cx,cy,r,Math.PI*1.25,Math.PI*1.75,false);ctx.stroke();
  };
  drawArc(9,'#2dff9a',.18,12);
  drawArc(4.5,'#2dff9a',.52,7);
  drawArc(2.5,'#2dff9a',1,3);
  drawArc(1,'#d9fff0',.85,0);
 }
 ctx.restore();
}
function drawEndpointIcon(t,x,y,size,won){
 if(iconSheet.complete&&iconSheet.naturalWidth){
  const sx=t.t==='source'?80:(won?240:400),sy=t.t==='source'?60:(won?372:60);
  ctx.drawImage(iconSheet,sx,sy,280,280,x,y,size,size);
 }else{
  const c=center(t,{x,y,tile:size});drawNode(t,{x,y,tile:size},won);
 }
}
function routerInputConnected(t,side,tilesByCoord){
 const nx=t.x+NL_SIM.DX[side],ny=t.y+NL_SIM.DY[side];
 const neighbor=tilesByCoord.get(nx+','+ny);
 if(!neighbor)return false;
 // A closed Gate still has a physical cable. Its signal state must not hide the arrow.
 const physical=neighbor.t==='gate'?{...neighbor,open:true}:neighbor;
 return NL_SIM.openings(physical).includes((side+2)%4);
}
function drawRouterInputArrow(t,l,now,tilesByCoord){
 // Only the user-confirmed solved-route input side(s) are shown.
 const sides=Array.isArray(t.hintInputs)?t.hintInputs:NL_SIM.openings(t);
 if(!sides.length)return;
 const c=center(t,l),s=l.tile;
 const pulse=.78+.22*Math.sin(now/190);
 for(const side of sides){
  if(routerInputConnected(t,side,tilesByCoord))continue;
  ctx.save();
  ctx.translate(c.x,c.y);
  ctx.rotate(side*Math.PI/2);
  ctx.globalAlpha=pulse;
  ctx.lineCap='round';ctx.lineJoin='round';
  // Animated dashed stem, positioned just inside this Router input edge.
  const dash=Math.max(3,s*.055),gap=Math.max(2.5,s*.04);
  ctx.setLineDash([dash,gap]);
  ctx.lineDashOffset=-(now/95)%(dash+gap);
  ctx.strokeStyle='#55ff9a';ctx.lineWidth=Math.max(3,s*.055);
  ctx.shadowColor='#28ff85';ctx.shadowBlur=s*.17;
  ctx.beginPath();ctx.moveTo(0,-s*.44);ctx.lineTo(0,-s*.235);ctx.stroke();
  ctx.setLineDash([]);
  // Inward arrowhead points from the accepted side toward the Router centre.
  ctx.beginPath();ctx.moveTo(-s*.115,-s*.325);ctx.lineTo(0,-s*.205);ctx.lineTo(s*.115,-s*.325);ctx.stroke();
  ctx.shadowBlur=0;ctx.strokeStyle='#eafff1';ctx.lineWidth=Math.max(1.5,s*.016);
  ctx.beginPath();ctx.moveTo(-s*.06,-s*.31);ctx.lineTo(0,-s*.245);ctx.lineTo(s*.06,-s*.31);ctx.stroke();
  ctx.restore();
 }
}
function targetGlitching(state,t){
 if(!state.sim)return false;
 const key=t.x+','+t.y;
 // A clean signal reaching this Router takes priority over infected branches.
 if(state.sim.reached&&state.sim.reached.has(key))return false;
 const cache=state.renderCache;return cache&&cache.rejectedTargets?cache.rejectedTargets.has(key):Array.isArray(state.sim.rejectedTargets)&&state.sim.rejectedTargets.some(r=>r.x===t.x&&r.y===t.y);
}
function drawRouterGlitchFrame(x,y,size,now){
 // Router infection: exact casing outline plus unmistakable antenna beacons.
 const k=size/280,phase=now%1280,pulse=.72+.28*Math.sin(now/370);
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 ctx.lineCap='round';ctx.lineJoin='round';

 // Matrix-style falling hacker code across the FULL Router tile.
 // Larger glyphs and wider spacing make the digits/letters visibly readable at game scale.
 ctx.save();
 ctx.beginPath();ctx.rect(0,0,280,280);ctx.clip();
 ctx.fillStyle='rgba(0,8,14,.10)';ctx.fillRect(0,0,280,280);
 const matrixChars='010101101001ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&<>[]{}';
 ctx.textAlign='center';ctx.textBaseline='middle';
 const columns=10,rowH=25;
 for(let col=0;col<columns;col++){
  const xx=14+col*28;
  const offset=(now/(82+(col%4)*19)+col*29)%330;
  const length=12+(col%4);
  for(let row=0;row<length;row++){
   const yy=((offset+row*rowH)%355)-30;
   const index=(Math.floor(now/210)+col*17+row*9+Math.floor(now/78))%matrixChars.length;
   const ch=matrixChars[index],head=row===0;
   const fade=Math.max(.16,1-row/length);
   ctx.globalAlpha=head?1:.38+fade*.42;
   ctx.fillStyle=head?'#effff6':(col%4===0?'#d6ff55':col%3===0?'#48dfff':'#45ff9a');
   ctx.font=(head?'bold 25px':'bold 23px')+' monospace';
   ctx.fillText(ch,xx,yy);
  }
 }
 ctx.restore();

 // Exact silhouette from SVG #rt, mapped to the router icon crop.
 const casing=()=>{
  ctx.beginPath();
  ctx.moveTo(84,148);ctx.lineTo(72,76);
  ctx.moveTo(196,148);ctx.lineTo(208,76);
  ctx.roundRect(56,148,168,64,16);
 };
 // Very lightweight falling command-code behind the Router casing.
 // Six fixed columns, a few short text draws each; no blur, gradients or extra canvases.
 ctx.save();
 ctx.beginPath();ctx.roundRect(57,149,166,62,14);ctx.clip();
 ctx.fillStyle='rgba(1,10,18,.72)';ctx.fillRect(57,149,166,62);
 ctx.globalAlpha=.13;ctx.fillStyle='#8affb5';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='bold 17px Arial';ctx.fillText('ROUTER',140,181);
 const streams=['01 10','A7 F2','RX 04','7C 1B','10 01','F0 2A'];
 ctx.font='bold 8px monospace';ctx.textAlign='left';
 for(let i=0;i<6;i++){
  const x=64+i*26,offset=((now/190+i*13)%34);
  ctx.globalAlpha=.22+(i%2)*.08;ctx.fillStyle=i%2?'#ffe45c':'#55ffad';
  for(let row=0;row<4;row++){
   const y=151+((offset+row*13)%58);
   ctx.fillText(streams[(i+row)%streams.length],x,y);
  }
 }
 ctx.restore();

 // Warm yellow infection trace layered over the original red casing.
 ctx.globalAlpha=.2+.12*pulse;ctx.strokeStyle='#ffe45c';ctx.lineWidth=12;
 ctx.shadowColor='#ffe45c';ctx.shadowBlur=13;casing();ctx.stroke();
 ctx.globalAlpha=.96;ctx.lineWidth=2.8;ctx.shadowBlur=5;
 ctx.strokeStyle='#ffd83d';casing();ctx.stroke();
 ctx.globalAlpha=.9;ctx.lineWidth=1;ctx.shadowBlur=0;
 ctx.strokeStyle='#fff4a8';casing();ctx.stroke();

 // Lightweight falling terminal code, clipped strictly to the router's front window.
 // Fixed strings + seven small text draws; no particles, random values or per-frame blur.
 ctx.save();
 ctx.beginPath();ctx.roundRect(60,152,160,56,10);ctx.clip();
 ctx.fillStyle='rgba(0,12,10,.58)';ctx.fillRect(60,152,160,56);
 ctx.globalAlpha=.16;ctx.fillStyle='#55ff9b';ctx.font='bold 18px monospace';
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ROUTER',140,180);
 const codeRows=[
  '01 1010 > LINK_OK',
  'RX: 7F 2A 9C 01',
  '0101 ROUTE_SYNC',
  'PING 192.168.0.1',
  '0A FF 31 C8 > TX',
  'SYS://NODE_ACTIVE',
  '10110010 01101001'
 ];
 ctx.font='8px monospace';ctx.textAlign='left';ctx.textBaseline='middle';
 const scroll=(now/105)%10.5;
 for(let i=0;i<7;i++){
  const yy=151+i*10.5+scroll;
  ctx.globalAlpha=.42+(i%3)*.12;
  ctx.fillStyle=i%2?'#49f5a0':'#a0ff70';
  ctx.fillText(codeRows[i],65,yy);
 }
 ctx.restore();

 // Two bright travelling currents around the casing.
 ctx.globalAlpha=.98;ctx.lineWidth=3;ctx.shadowBlur=7;
 ctx.setLineDash([9,17]);ctx.lineDashOffset=-(now/24)%26;
 ctx.strokeStyle='#ffe34e';ctx.shadowColor='#ffe34e';casing();ctx.stroke();
 ctx.lineDashOffset=(now/31)%26;
 ctx.strokeStyle='#37f5bd';ctx.shadowColor='#37f5bd';casing();ctx.stroke();
 ctx.setLineDash([]);ctx.shadowBlur=0;

 // Large, unmistakable front-panel LEDs.
 const leds=[{x:88,c:'#43ff9a'},{x:108,c:'#ffe34e'},{x:128,c:'#48bfff'}];
 const active=Math.floor(now/210)%3;
 for(let i=0;i<leds.length;i++){
  const led=leds[i],on=i===active || (i===(active+2)%3 && Math.floor(now/630)%2===0);
  ctx.globalAlpha=on?1:.24;ctx.fillStyle=led.c;ctx.shadowColor=led.c;ctx.shadowBlur=on?15:2;
  ctx.beginPath();ctx.arc(led.x,184,on?6.2:4.8,0,Math.PI*2);ctx.fill();
  if(on){
   ctx.globalAlpha=.8;ctx.lineWidth=2;ctx.beginPath();ctx.arc(led.x,184,10,0,Math.PI*2);ctx.strokeStyle=led.c;ctx.stroke();
   ctx.globalAlpha=.32;ctx.beginPath();ctx.arc(led.x,184,15,0,Math.PI*2);ctx.stroke();
  }
 }

 // Big pulsing warning beacons at BOTH antenna tips. Rings expand well beyond the tips.
 const antennaSignals=(tx,offset)=>{
  const cycle=now/620+offset,t=((cycle%1)+1)%1;
  const color=Math.floor(cycle)%2===0?'#45ff9b':'#ffe34e';
  const beat=.5+.5*Math.sin(now/115+offset*Math.PI*2);
  ctx.globalAlpha=1;ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=18;
  ctx.beginPath();ctx.arc(tx,76,5.5+beat*2.5,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.9;ctx.fillStyle='#f4fff9';ctx.shadowBlur=9;
  ctx.beginPath();ctx.arc(tx,76,2.8+beat,0,Math.PI*2);ctx.fill();
  for(let n=0;n<2;n++){
   const q=(t+n*.5)%1,radius=9+q*27;
   ctx.globalAlpha=(1-q)*.9;ctx.lineWidth=2.4-q*.65;
   ctx.strokeStyle=color;ctx.shadowColor=color;ctx.shadowBlur=12;
   ctx.beginPath();ctx.arc(tx,76,radius,0,Math.PI*2);ctx.stroke();
  }
 };
 antennaSignals(72,0);antennaSignals(208,.5);
 ctx.shadowBlur=0;

 // Distinctive digital tearing: cyan/yellow horizontal slices jump across the router face.
 if(phase<145 || (phase>510&&phase<620) || (phase>980&&phase<1060)){
  const yy=phase<145?158:phase<620?190:174;
  const shift=phase<145?5:phase<620?-4:3;
  ctx.globalAlpha=.95;ctx.fillStyle='#ffe34e';ctx.fillRect(66+shift,yy,48,2.5);
  ctx.fillStyle='#39eaff';ctx.fillRect(151-shift,yy+5,57,2);
  ctx.globalAlpha=.35;ctx.fillStyle='#ff3b72';ctx.fillRect(82-shift,yy-4,108,1.5);
 }

 // A jagged neon data spark briefly branches across the casing.
 if(phase<125 || (phase>720&&phase<820)){
  ctx.globalAlpha=.95;ctx.lineWidth=2;ctx.strokeStyle='#fff06a';
  ctx.shadowColor='#ffe34e';ctx.shadowBlur=8;
  ctx.beginPath();ctx.moveTo(148,151);ctx.lineTo(140,163);ctx.lineTo(149,169);
  ctx.lineTo(139,181);ctx.stroke();
 }
 ctx.restore();
}

// Cache the animated infected-Router pass at 30 FPS.
// The game can render at 60 FPS, so the same complete visual frame is reused in-between.
// All matrix rain, terminal text, casing glow, moving dashes, LEDs, antenna pulses,
// glitch slices and sparks remain present; only redundant raster work is skipped.
const routerGlitchFrames=new Map();
function drawRouterGlitch(x,y,size,now){
 const dpr=curDpr,cacheKey=Math.round(size*10)+'|'+dpr,frameMs=1000/30;
 const frame=Math.floor(now/frameMs);
 let entry=routerGlitchFrames.get(cacheKey);
 if(!entry){
  const cv=document.createElement('canvas');
  cv.width=cv.height=Math.max(1,Math.ceil(size*dpr));
  entry={cv,frame:-1};
  if(routerGlitchFrames.size>8)routerGlitchFrames.clear();
  routerGlitchFrames.set(cacheKey,entry);
 }
 if(entry.frame!==frame){
  const off=entry.cv.getContext('2d');
  off.setTransform(1,0,0,1,0,0);
  off.clearRect(0,0,entry.cv.width,entry.cv.height);
  off.setTransform(dpr,0,0,dpr,0,0);
  const liveCtx=ctx;
  try{
   ctx=off;
   drawRouterGlitchFrame(0,0,size,frame*frameMs);
  }finally{
   ctx=liveCtx;
  }
  entry.frame=frame;
 }
 ctx.drawImage(entry.cv,x,y,size,size);
}

const routerFx=new Map();
function routerFxSprite(on,size){
 const key=(on?'on':'off')+'|'+Math.round(size)+'|'+curDpr;
 let e=routerFx.get(key);if(e)return e;
 if(routerFx.size>8)routerFx.clear();
 const cv=document.createElement('canvas');cv.width=cv.height=Math.max(1,Math.ceil(size*curDpr));
 const g=cv.getContext('2d'),sc=curDpr*size/280;g.scale(sc,sc);
 const col=on?'#2dff9a':'#ff3b5c',rgb=on?'45,255,154':'255,59,92';
 g.lineCap='round';g.lineJoin='round';
 let gr=g.createRadialGradient(140,176,6,140,176,120);
 gr.addColorStop(0,'rgba('+rgb+','+(on?.20:.14)+')');gr.addColorStop(1,'rgba('+rgb+',0)');
 g.fillStyle=gr;g.fillRect(0,0,280,280);
 g.save();g.translate(140,228);g.scale(1,.12);
 gr=g.createRadialGradient(0,0,0,0,0,86);gr.addColorStop(0,'rgba('+rgb+',.55)');gr.addColorStop(1,'rgba('+rgb+',0)');
 g.fillStyle=gr;g.beginPath();g.arc(0,0,86,0,Math.PI*2);g.fill();g.restore();
 g.strokeStyle='#ffffff';g.globalAlpha=.32;g.lineWidth=1.6;g.beginPath();g.moveTo(68,152.5);g.lineTo(212,152.5);g.stroke();
 g.globalAlpha=.10;g.lineWidth=1;g.beginPath();g.roundRect(60,156,160,48,10);g.stroke();
 g.strokeStyle=col;g.lineWidth=2.2;g.globalAlpha=.55;
 for(let i=0;i<6;i++){g.beginPath();g.moveTo(158+i*9,160);g.lineTo(158+i*9,172);g.stroke();}
 for(const [x,y] of [[78,112],[202,112]]){
  g.globalAlpha=.9;g.lineWidth=2;g.strokeStyle=col;g.beginPath();g.arc(x,y,4,0,Math.PI*2);g.stroke();
  g.fillStyle='#ffffff';g.beginPath();g.arc(x,y,1.4,0,Math.PI*2);g.fill();
 }
 g.globalAlpha=.55;g.fillStyle=col;
 for(const x of [72,184]){g.beginPath();g.roundRect(x,214,24,5,2.5);g.fill();}
 e={cv};routerFx.set(key,e);return e;
}
function drawRouterAlive(x,y,size,on,now){
 ctx.drawImage(routerFxSprite(on,size).cv,x,y,size,size);
 const col=on?'#2dff9a':'#ff3b5c',speed=on?900:1600;
 ctx.save();ctx.translate(x,y);ctx.scale(size/280,size/280);ctx.lineCap='round';
 for(const tx of [72,208])for(let n=0;n<2;n++){
  const q=((now/speed)+n*.5+(tx>140?.25:0))%1;
  ctx.globalAlpha=(1-q)*(on?.75:.38);ctx.strokeStyle=col;ctx.lineWidth=2.2-q;
  ctx.beginPath();ctx.arc(tx,74,8+q*(on?26:20),Math.PI*1.2,Math.PI*1.8);ctx.stroke();
 }
 const leds=[88,108,128];
 for(let i=0;i<3;i++){
  const ph=on?Math.max(0,Math.sin(now/260-i*.9)):(i===1?.5+.5*Math.sin(now/700):0);
  if(ph<=0)continue;
  ctx.globalAlpha=.55*ph;ctx.fillStyle=on?'#d9fff0':'#ffd0d8';
  ctx.beginPath();ctx.arc(leds[i],184,5.2,0,Math.PI*2);ctx.fill();
 }
 ctx.globalAlpha=(on?.16:.08)*(.6+.4*Math.sin(now/520));ctx.strokeStyle=col;ctx.lineWidth=9;
 ctx.beginPath();ctx.roundRect(56,148,168,64,16);ctx.stroke();
 ctx.restore();
}
function hash01(t,salt){let h=(t.x*73856093)^(t.y*19349663)^((salt||0)*83492791);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
const introEase=q=>1-Math.pow(1-q,3);
const introBack=q=>{const c=1.70158;return 1+(c+1)*Math.pow(q-1,3)+c*Math.pow(q-1,2);};
function introP(state,now){return Math.max(0,Math.min(1,(now-state.phaseAt)/(state.introMs||1500)));}
function introBegin(state,level,t,l,now){
 if(state.phase!=='intro')return null;
 const p=introP(state,now),h=hash01(t,level.id),endpoint=t.t==='source'||t.t==='target',c=center(t,l);
 let q,e,sc,dx=0,dy=0,rot=0,vx=0,vy=0,landP;
 if(endpoint){
  const st=.40+h*.10;landP=st+.34;q=Math.max(0,Math.min(1,(p-st)/.34));
  if(q<=0)return false;
  e=introBack(q);sc=.35+.65*e;
 }else{
  const st=h*.44;landP=st+.5;q=Math.max(0,Math.min(1,(p-st)/.5));
  if(q<=0)return false;
  e=introEase(q);
  const bx=l.x+level.cols*l.tile/2,by=l.y+level.rows*l.tile/2;
  vx=c.x-bx;vy=c.y-by;const len=Math.hypot(vx,vy)||1;vx/=len;vy/=len;
  const dist=l.tile*(2.6+3*hash01(t,7))*(1-e);
  dx=vx*dist;dy=vy*dist;sc=.55+.45*e;rot=(hash01(t,3)-.5)*1.3*(1-e);
 }
 ctx.save();ctx.translate(c.x+dx,c.y+dy);ctx.rotate(rot);ctx.scale(sc,sc);ctx.translate(-c.x,-c.y);
 ctx.globalAlpha=Math.min(1,q*2.4);
 return {q,e,endpoint,c,vx,vy,since:p-landP};
}
function introEnd(ix,t,l){
 if(!ix)return;
 ctx.restore();
 if(ix.endpoint&&ix.q>0&&ix.q<1){
  const col=t.t==='source'?'#2dff9a':'#ff3b5c',x=l.x+t.x*l.tile,y=l.y+t.y*l.tile,s=l.tile;
  ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=2;
  ctx.globalAlpha=(1-ix.q)*.8;ctx.beginPath();ctx.arc(ix.c.x,ix.c.y,s*(.25+.55*ix.q),0,Math.PI*2);ctx.stroke();
  ctx.globalAlpha=Math.max(0,1-Math.abs(ix.q-.5)*2)*.8;ctx.fillRect(x+4,y+s*ix.q-1,s-8,2);
  ctx.restore();
 }
}
function introOverlay(state,t,l,now,draw){
 if(state.phase!=='intro'){draw();return;}
 const q=Math.max(0,Math.min(1,(introP(state,now)-(.60+hash01(t,5)*.14))/.2));
 if(q<=0)return;
 if(q<.75&&Math.floor(now/60)%2)return;
 const c=center(t,l),s=1+(1-q)*.6;
 ctx.save();ctx.translate(c.x,c.y);ctx.scale(s,s);ctx.translate(-c.x,-c.y);draw();ctx.restore();
}
function drawIntroBase(state,level,l,now){
 ctx.drawImage(background(level,l),0,0,l.w,l.h);
 buildStaticBoard(level,l,state.renderCache&&state.renderCache.boardShape);
 const TH=THEMES[themeOf(level)];
 for(const t of level.tiles){
  if(t.t==='source'||t.t==='target'||t.t==='empty'&&!t.slot)continue;
  const ix=introBegin(state,level,t,l,now);if(ix===false)continue;
  const x=l.x+t.x*l.tile,y=l.y+t.y*l.tile,s=l.tile;
  if(ix.q<1){for(const k of [1,2]){
   ctx.save();ctx.globalAlpha*=.28/k;ctx.strokeStyle=TH.accent;ctx.lineWidth=1.2;
   roundedRectPath(ctx,x+2+ix.vx*(1-ix.e)*s*.35*k,y+2+ix.vy*(1-ix.e)*s*.35*k,s-4,s-4,8);ctx.stroke();ctx.restore();
  }}
  ctx.fillStyle='rgba(5,19,35,.78)';ctx.strokeStyle=TH.rim;ctx.lineWidth=1.4;
  roundedRectPath(ctx,x+2,y+2,s-4,s-4,8);ctx.fill();ctx.stroke();
  if(ix.q<.8){
   ctx.save();ctx.globalAlpha=(1-ix.q/.8)*.9;ctx.fillStyle=TH.accent;
   ctx.font='bold '+Math.round(s*.26)+'px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(((Math.floor(now/70)*37+Math.floor(hash01(t,11)*255))&255).toString(16).toUpperCase().padStart(2,'0'),ix.c.x,ix.c.y);
   ctx.restore();
  }
  if(ix.since>0&&ix.since<.08){
   ctx.save();ctx.globalAlpha=(1-ix.since/.08)*.7;ctx.strokeStyle=TH.accent;ctx.lineWidth=2.2;
   roundedRectPath(ctx,x+2,y+2,s-4,s-4,8);ctx.stroke();ctx.restore();
  }
  introEnd(ix,t,l);
 }
}
// Static board layer: background and cell plates are rasterised once per
 // level/layout/board structure. Wires, portals, overlays and all animated effects stay live.
let staticBoard=null,staticBoardKey='';
function boardStaticKey(level,l,shape,dpr){
 return [level.id,themeOf(level),l.w,l.h,l.x,l.y,l.tile,l.compact,dpr,shape||''].join('|');
}
function roundedRectPath(g,x,y,w,h,r){
 const radius=Math.max(0,Math.min(r,w/2,h/2));
 g.beginPath();g.moveTo(x+radius,y);g.arcTo(x+w,y,x+w,y+h,radius);g.arcTo(x+w,y+h,x,y+h,radius);g.arcTo(x,y+h,x,y,radius);g.arcTo(x,y,x+w,y,radius);g.closePath();
}
function buildStaticBoard(level,l,shape){
 const rim=THEMES[themeOf(level)].rim;
 const dpr=curDpr,key=boardStaticKey(level,l,shape,dpr);
 if(staticBoard&&staticBoardKey===key)return staticBoard;
 const cv=document.createElement('canvas');
 cv.width=Math.max(1,Math.ceil(l.w*dpr));cv.height=Math.max(1,Math.ceil(l.h*dpr));
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 g.drawImage(background(level,l),0,0,l.w,l.h);
 for(const t of level.tiles){
  const x=l.x+t.x*l.tile,y=l.y+t.y*l.tile;
  if(t.t==='empty'){if(t.slot){g.fillStyle='rgba(5,19,35,.78)';g.strokeStyle=rim;g.lineWidth=1.4;roundedRectPath(g,x+2,y+2,l.tile-4,l.tile-4,8);g.fill();g.stroke();}continue;}
  if(t.t!=='source'&&t.t!=='target'){
   g.fillStyle='rgba(5,19,35,.78)';g.strokeStyle=rim;g.lineWidth=1.4;
   roundedRectPath(g,x+2,y+2,l.tile-4,l.tile-4,8);g.fill();g.stroke();
  }
 }
 staticBoard=cv;staticBoardKey=key;return staticBoard;
}

function drawEndpointCaption(t,x,y,size,inputSide,lang){
 const source=t.t==='source',label=source?'WI-FI':(lang==='ru'?'РОУТЕР':'ROUTER');
 const color=source?'#48dfff':'#65ffc0';
 ctx.save();
 // WI-FI is deliberately restored to its original bottom position and sizing.
 if(source){
  let font=Math.max(5,Math.min(11,size*.15));
  ctx.font='bold '+font+'px Arial';const measured=ctx.measureText(label).width;
  if(measured>size-8)font*=((size-8)/measured);
  ctx.font='bold '+font+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=Math.min(size-4,ctx.measureText(label).width+8),h=Math.max(8,font+4);
  const bx=x+(size-w)/2,by=y+size-h-2;
  ctx.fillStyle='rgba(2,10,23,.94)';ctx.strokeStyle=color;ctx.lineWidth=1;
  ctx.beginPath();ctx.roundRect(bx,by,w,h,4);ctx.fill();ctx.stroke();
  ctx.fillStyle=color;ctx.fillText(label,x+size/2,by+h/2+.3);
  ctx.restore();return;
 }
 // Router captions use only the top/bottom edges. Side arrows never move the label.
 const maxWidth=size*.94;
 let font=Math.min(12,Math.max(7,size*.18));
 ctx.font='bold '+font+'px Arial';
 const measured=ctx.measureText(label).width;
 if(measured>maxWidth-6)font=Math.max(6,font*((maxWidth-6)/measured));
 ctx.font='bold '+font+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
 const w=Math.min(maxWidth,ctx.measureText(label).width+6),h=Math.max(8,font+4);
 const bx=x+(size-w)/2;
 // Arrow entering from above => label below; entering from below => label above.
 // Left/right arrows leave the label at its normal bottom position.
 const by=y+(inputSide===0?size-h-2:inputSide===2?2:size-h-2);
 ctx.fillStyle='rgba(2,10,23,.94)';ctx.strokeStyle=color;ctx.lineWidth=Math.max(.8,size*.008);
 ctx.beginPath();ctx.roundRect(bx,by,w,h,4);ctx.fill();ctx.stroke();
 ctx.fillStyle=color;ctx.fillText(label,bx+w/2,by+h/2+.2);
 ctx.restore();
}
function drawNode(t,l,won){const c=center(t,l),r=l.tile*.29;ctx.save();ctx.fillStyle='#071b2b';ctx.strokeStyle=t.t==='source'?C.source:(won?C.targetOn:C.target);ctx.lineWidth=3;ctx.beginPath();ctx.arc(c.x,c.y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.font='bold '+Math.round(l.tile*.27)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t.t==='source'?'⌁':(won?'✓':'◎'),c.x,c.y+1);ctx.restore();}
function drawCompleteScreen(state,l){
 const ru=state.lang==='ru',w=Math.min(560,l.w-28),h=Math.min(310,l.h-24),x=(l.w-w)/2,y=(l.h-h)/2;
 ctx.save();ctx.fillStyle='rgba(0,4,14,.84)';ctx.fillRect(0,0,l.w,l.h);
 ctx.fillStyle='rgba(3,17,34,.98)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=2;ctx.shadowColor='#19cfff';ctx.shadowBlur=24;ctx.beginPath();ctx.roundRect(x,y,w,h,18);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#74ffd0';ctx.font='bold '+Math.max(18,Math.min(30,w*.055))+'px Arial';ctx.fillText('CAMPAIGN COMPLETED',l.w/2,y+42);
 ctx.fillStyle='#eaffff';ctx.font='bold '+Math.max(20,Math.min(29,w*.052))+'px Arial';ctx.fillText(ru?'СПАСИБО ЗА ИГРУ!':'THANK YOU FOR PLAYING!',l.w/2,y+92);
 ctx.fillStyle='#b9dff0';ctx.font='bold '+Math.max(12,Math.min(17,w*.029))+'px Arial';
 const lines=ru?['Ты прошёл все 40 уровней первой кампании NEON LINK.','Но это только начало. Новые уровни уже в планах —','впереди ещё больше испытаний!']:['You completed all 40 levels of the first NEON LINK campaign.','But this is only the beginning. More levels are planned —','more challenges are waiting ahead!'];
 lines.forEach((line,i)=>ctx.fillText(line,l.w/2,y+143+i*23));
 const bw=Math.min(260,w-48),bh=46,bx=(l.w-bw)/2,by=y+h-68;
 ctx.fillStyle='rgba(26,190,235,.18)';ctx.strokeStyle='#58e5ff';ctx.lineWidth=1.8;ctx.beginPath();ctx.roundRect(bx,by,bw,bh,10);ctx.fill();ctx.stroke();
 ctx.fillStyle='#eaffff';ctx.font='bold 16px Arial';ctx.fillText(ru?'ВЫБРАТЬ УРОВЕНЬ':'SELECT LEVEL',l.w/2,by+bh/2);
 ctx.restore();
}
function levelSelectLayout(l){const w=Math.min(660,l.w-24),h=Math.min(450,l.h-24),x=(l.w-w)/2,y=(l.h-h)/2,pad=18,titleH=58,cols:8;return {w,h,x,y,pad,titleH,cols:8,rows:5,gap:8,cell:Math.min((w-pad*2-7*8)/8,(h-titleH-pad-4*8)/5)};}
function drawLevelSelect(state,l){
 const ru=state.lang==='ru',p=levelSelectLayout(l),cell=Math.max(20,p.cell),gridW=8*cell+7*p.gap,gridH=5*cell+4*p.gap,startX=(l.w-gridW)/2,startY=p.y+68;
 ctx.save();ctx.fillStyle='rgba(0,4,14,.86)';ctx.fillRect(0,0,l.w,l.h);ctx.fillStyle='rgba(3,17,34,.99)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=1.8;ctx.shadowColor='#19cfff';ctx.shadowBlur=20;ctx.beginPath();ctx.roundRect(p.x,p.y,p.w,p.h,16);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 ctx.fillStyle='#eaffff';ctx.font='bold 19px Arial';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(ru?'ВЫБОР УРОВНЯ':'SELECT LEVEL',p.x+20,p.y+31);ctx.fillStyle='#49d9ff';ctx.font='bold 25px Arial';ctx.textAlign='center';ctx.fillText('×',p.x+p.w-25,p.y+30);
 for(let id=1;id<=40;id++){const i=id-1,cx=i%8,cy=Math.floor(i/8),bx=startX+cx*(cell+p.gap),by=startY+cy*(cell+p.gap);ctx.fillStyle=id===state.level.id?'rgba(52,220,255,.30)':'rgba(8,35,57,.94)';ctx.strokeStyle=id===state.level.id?'#a7f7ff':'#3d9fcb';ctx.lineWidth=id===state.level.id?2:1.2;ctx.shadowColor='#29cfff';ctx.shadowBlur=id===state.level.id?10:3;ctx.beginPath();ctx.roundRect(bx,by,cell,cell,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#eaffff';ctx.font='bold '+Math.max(11,Math.min(19,cell*.38))+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(id),bx+cell/2,by+cell/2);}
 ctx.restore();
}
function levelSelectHit(x,y,l){const p=levelSelectLayout(l);if(x<p.x||x>p.x+p.w||y<p.y||y>p.y+p.h)return {button:'levelSelectClose'};if(x>p.x+p.w-52&&y<p.y+56)return {button:'levelSelectClose'};const cell=Math.max(20,p.cell),gap=p.gap,gridW=8*cell+7*gap,startX=(l.w-gridW)/2,startY=p.y+68;if(x<startX||y<startY)return null;const col=Math.floor((x-startX)/(cell+gap)),row=Math.floor((y-startY)/(cell+gap));if(col<0||col>=8||row<0||row>=5)return null;const bx=startX+col*(cell+gap),by=startY+row*(cell+gap);if(x>bx+cell||y>by+cell)return null;const level=row*8+col+1;return level<=40?{button:'selectLevel',level}:null;}
function render(state,now){if(!canvas)return;const level=state.level,l=ensureLayout(level);ctx.clearRect(0,0,l.w,l.h);if(state.phase==='intro')drawIntroBase(state,level,l,now);else ctx.drawImage(buildStaticBoard(level,l,state.renderCache&&state.renderCache.boardShape),0,0,l.w,l.h);
 const tilesByCoord=(state.renderCache&&state.renderCache.tilesByCoord)||new Map(level.tiles.map(t=>[t.x+','+t.y,t]));
 const H=hudLayout(l,state.lang,level.id);drawHud(H,state);if(state.debug)drawDebugHud(state,l);

 if(l.w<l.h&&!window.NL_PREVIEW_ALLOW_PORTRAIT){drawRotate(l,state.lang);return;}
 for(const t of level.tiles){const x=l.x+t.x*l.tile,y=l.y+t.y*l.tile;if(t.t==='empty')continue;const ix=introBegin(state,level,t,l,now);if(ix===false)continue;try{
  if(t.t==='source'||t.t==='target'){
   drawEndpointPorts(t,x,y,l.tile,themeOf(level));
   const glitch=t.t==='target'&&targetGlitching(state,t);
    drawEndpointIcon(t,x,y,l.tile,t.t==='target'&&targetActivated(state,t,now));
    if(t.t==='source')drawWifiSignal(x,y,l.tile,now);
    if(glitch)drawRouterGlitch(x,y,l.tile,now);
    if(t.t==='target'&&!glitch)drawRouterAlive(x,y,l.tile,targetActivated(state,t,now),now);
    if(t.t==='target')drawRouterInputArrow(t,l,now,tilesByCoord);
   const routerInputs=Array.isArray(t.hintInputs)?t.hintInputs:NL_SIM.openings(t);
   drawEndpointCaption(t,x,y,l.tile,t.t==='target'?routerInputs[0]:undefined,state.lang);
   continue;
  }
  // Baked hacker code sits behind the cable, so the wire stays fully readable.
  drawHackerCode(t,l,state,now);
  // Static cell plate is already present in the cached board layer.
  if(t.t==='straight'||t.t==='corner'||t.t==='tee'||t.t==='cross'||t.t==='stub'||(t.t==='switch'&&t.wire!==undefined)||t.t==='gate'){const cache=state.renderCache,active=cache&&cache.activeCoords?cache.activeCoords.has(t.x+','+t.y):!!(state.sim&&state.sim.visited&&Array.from(state.sim.visited).some(v=>v.startsWith(t.x+','+t.y+',')));drawWire(t,l,active&&state.phase!=='intro',themeOf(level));}
  // Cable first, lever artwork on top; only the lever is emphasized, not the cell.
  if(t.t==='switch')drawSwitchSprite(t,x,y,l.tile,state);
  if(t.t==='portal')drawPortal(t,l,now,state,level);
  const overlay=t.over||t.overlay,overlayType=typeof overlay==='string'?overlay:overlay&&overlay.type;
  if(t.t==='gate')drawSwitchGate(t,l,now,state);
  if(overlayType==='key'||overlayType==='hacker'||overlayType==='virus'||overlayType==='antivirus')introOverlay(state,t,l,now,()=>drawOverlay(t,l,state,now));
  if(state.debug&&(t.t==='straight'||t.t==='corner'||t.t==='tee'||t.t==='stub'))drawDebugSol(t,l);
  }finally{introEnd(ix,t,l);}
 }
 if(state.phase==='win')drawWinWave(state,l,now);else drawPulses(state,l,now);
 if(state.phase==='complete')drawCompleteScreen(state,l);
 drawSettings(state,l);
 if(state.levelSelectOpen)drawLevelSelect(state,l);
 if(state.phase==='play'&&window.NL_TUTORIAL)NL_TUTORIAL.draw({ctx,state,level,l,now,hud:H});
 drawRings(ctx,now);
}
function drawCampaignGuide(guide,level,l,now,lang){
 if(guide.kind==='timed'&&now-guide.started>=guide.duration)return;
 const font=Math.max(14,Math.min(19,l.tile*.15)),maxW=Math.min(l.w-24,620),pad=12,lineH=font*1.28;
 ctx.save();ctx.font='bold '+font+'px Arial';
 const words=guide.text.split(' '),lines=[];let line='';
 for(const word of words){const test=line?line+' '+word:word;if(line&&ctx.measureText(test).width>maxW-pad*2){lines.push(line);line=word;}else line=test;}
 if(line)lines.push(line);
 const w=Math.min(maxW,Math.max(...lines.map(v=>ctx.measureText(v).width))+pad*2),h=lines.length*lineH+pad*2;
 const y=l.y>h+18?Math.max(6,l.y-h-10):Math.min(l.h-h-6,l.y+l.tile*level.rows+8),x=(l.w-w)/2;
 ctx.fillStyle='rgba(2,12,25,.96)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x,y,w,h,9);ctx.fill();ctx.stroke();
 ctx.fillStyle='#e8fbff';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((v,i)=>ctx.fillText(v,l.w/2,y+pad+lineH*(i+.5)));
 if(guide.kind==='timed'&&(level.id===21||level.id===32||level.id===36)){
  const ru=guide.text&&/[А-Яа-яЁё]/.test(guide.text);const marks=level.id===21?[[5,ru?'КЛЮЧ':'KEY','#ffd36a'],[15,ru?'ХАКЕР':'HACKER','#ff6388']]:level.id===32?[[12,ru?'АНТИВИРУС':'ANTIVIRUS','#35ffad']]:[[11,ru?'РЫЧАГ':'LEVER','#b6ff3b'],[13,ru?'ВОРОТА':'GATE','#ff6388']];
  for(const [cell,label,color] of marks){const idx=cell-1,gx=idx%level.cols,gy=Math.floor(idx/level.cols),px=l.x+(gx+.5)*l.tile,py=l.y+(gy+.5)*l.tile;
   ctx.globalAlpha=.9;ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(px,py,l.tile*.34,0,Math.PI*2);ctx.stroke();
   ctx.fillStyle=color;ctx.font='bold '+Math.max(12,font*.82)+'px Arial';ctx.fillText(label,px,py-l.tile*.40);
  }
 }else if(guide.kind==='steps'){
  const cell=guide.steps[guide.index],idx=cell-1,gx=idx%level.cols,gy=Math.floor(idx/level.cols),px=l.x+(gx+.5)*l.tile,py=l.y+(gy+.5)*l.tile;
  // Reuse the exact animated cyan ring and hand cursor from campaign tutorials on levels 1–3.
  drawTutorialPointer({x:px,y:py},l,now);
  ctx.fillStyle='#d9ffff';ctx.font='bold '+Math.max(13,font*.9)+'px Arial';ctx.fillText(lang==='ru'?'НАЖМИ':'TAP',px,py-l.tile*.42);
 }
 ctx.restore();
}
function drawDebugHud(state,l){
 ctx.save();ctx.textAlign='right';ctx.textBaseline='top';ctx.font='11px monospace';ctx.fillStyle='#70e8ff';
 ctx.fillText('FPS '+(state.fps||'…')+'  LEVEL '+state.level.id, l.w-18,12);
 ctx.fillText('SEED '+(state.seed||'manual'),l.w-18,27);ctx.restore();
}
function drawDebugSol(tile,l){
 const x=l.x+(tile.x+1)*l.tile-7,y=l.y+(tile.y+1)*l.tile-7;
 ctx.save();ctx.fillStyle='rgba(2,10,22,.9)';ctx.strokeStyle='#ffbd55';ctx.lineWidth=1;
 ctx.beginPath();ctx.arc(x,y,10,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.fillStyle='#ffdb91';ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(tile.sol),x,y);ctx.restore();
}
function targetActivated(state,t,now){
 if(state.phase==='next'||state.phase==='complete')return true;
 if(state.phase!=='win'||!state.sim||!state.sim.traces)return false;
 const elapsed=Math.max(0,now-state.phaseAt),progress=Math.min(1,elapsed/Math.max(NL_CONFIG.WIN_MIN_TRAVEL_MS,Math.min(NL_CONFIG.WIN_MAX_TRAVEL_MS,(state.sim.maxDistance||1)/NL_CONFIG.WIN_TRAVEL_SPEED*1000)))*Math.max(1,state.sim.maxDistance||1);
 return state.sim.traces.some(tr=>tr.x===t.x&&tr.y===t.y&&tr.to===-1&&progress>=tr.distance+tr.length);
}
function drawWinWave(state,l,now){
 const sim=state.sim;if(!sim||!sim.traces||!sim.traces.length)return;
 const elapsed=Math.max(0,now-state.phaseAt),duration=Math.max(NL_CONFIG.WIN_MIN_TRAVEL_MS,Math.min(NL_CONFIG.WIN_MAX_TRAVEL_MS,(state.sim.maxDistance||1)/NL_CONFIG.WIN_TRAVEL_SPEED*1000));
 const progress=Math.min(1,elapsed/duration)*Math.max(1,sim.maxDistance||1);
 const half=l.tile*.5;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 for(const tr of sim.traces){
  const local=progress-tr.distance;if(local<=0)continue;
  const p=Math.min(1,local/Math.max(.001,tr.length));
  const tile=(state.renderCache&&state.renderCache.tilesByCoord?state.renderCache.tilesByCoord.get(tr.x+','+tr.y):state.level.tiles.find(t=>t.x===tr.x&&t.y===tr.y));if(!tile||tile.t==='target')continue;
  const a=tr.from<0?{x:0,y:0}:dirPoint(tr.from,half);
  const b=tr.to<0?{x:0,y:0}:dirPoint(tr.to,half);
  const c=center(tile,l);
  // Completed cable glows continuously; the leading edge is a single bright wave.
  ctx.beginPath();ctx.moveTo(c.x+a.x,c.y+a.y);
  if(tile.t==='cross'){
   const point=p<=.5?{x:a.x*(1-p*2),y:a.y*(1-p*2)}:{x:b.x*((p-.5)*2),y:b.y*((p-.5)*2)};
   ctx.lineTo(c.x+point.x,c.y+point.y);
  }else{
   const shape=tile.t==='gate'?(tile.wire||'straight'):tile.t;const steps=shape==='corner'||shape==='tee'?18:1;
   for(let i=1;i<=steps*p;i++){
    const q=i/steps,u=1-q;
    const x=u*u*a.x+q*q*b.x,y=u*u*a.y+q*q*b.y;
    ctx.lineTo(c.x+x,c.y+y);
   }
   if(p>0&&p<1){
    const q=p,u=1-q,point=shape==='tee'?(q<=.5?{x:a.x*(1-q*2),y:a.y*(1-q*2)}:{x:b.x*((q-.5)*2),y:b.y*((q-.5)*2)}):{x:u*u*a.x+q*q*b.x,y:u*u*a.y+q*q*b.y};
    ctx.lineTo(c.x+point.x,c.y+point.y);
   }
  }
  ctx.strokeStyle='rgba(45,255,154,.24)';ctx.lineWidth=Math.max(8,l.tile*.13);ctx.stroke();
  ctx.strokeStyle='rgba(45,255,154,.95)';ctx.lineWidth=Math.max(3,l.tile*.055);ctx.stroke();
  // Bright wave head with a cheap layered glow (no shadowBlur).
  const q=p,u=1-q;
  const shape=tile.t==='gate'?(tile.wire||'straight'):tile.t;const head=shape==='cross'?(q<=.5?{x:a.x*(1-q*2),y:a.y*(1-q*2)}:{x:b.x*((q-.5)*2),y:b.y*((q-.5)*2)}):{x:u*u*a.x+q*q*b.x,y:u*u*a.y+q*q*b.y};
  const hx=c.x+head.x,hy=c.y+head.y;
  ctx.globalAlpha=.28;ctx.fillStyle='#2dff9a';ctx.beginPath();ctx.arc(hx,hy,l.tile*.14,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(hx,hy,l.tile*.085,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=1;ctx.fillStyle='#efffff';ctx.beginPath();ctx.arc(hx,hy,Math.max(3,l.tile*.035),0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}
function drawRings(context,now){
 for(let i=rings.length-1;i>=0;i--){
  const ring=rings[i],p=(now-ring.start)/460;
  if(p>=1){rings.splice(i,1);continue;}
  context.save();
  const fade=1-p;
  // Two lightweight expanding holographic ripples and a brief central touch spark.
  context.globalAlpha=fade*.9;context.strokeStyle='#63eaff';context.lineWidth=2.2*(1-p*.45);
  context.beginPath();context.arc(ring.x,ring.y,5+p*37,0,Math.PI*2);context.stroke();
  const p2=Math.max(0,p-.16)/.84;
  if(p>.16){context.globalAlpha=(1-p2)*.48;context.strokeStyle='#b6f7ff';context.lineWidth=1.25;context.beginPath();context.arc(ring.x,ring.y,4+p2*27,0,Math.PI*2);context.stroke();}
  context.globalAlpha=fade*.72;context.fillStyle='#d9fbff';context.beginPath();context.arc(ring.x,ring.y,1.5+fade*2.2,0,Math.PI*2);context.fill();
  context.restore();
 }
}
const pulseGlows=new Map();
function pulseGlow(R,rgb){
 const key=Math.round(R)+'|'+rgb;let e=pulseGlows.get(key);if(e)return e;
 if(pulseGlows.size>12)pulseGlows.clear();
 const half=Math.ceil(R),cv=document.createElement('canvas');cv.width=cv.height=half*2;
 const g=cv.getContext('2d'),gr=g.createRadialGradient(half,half,0,half,half,half);
 gr.addColorStop(0,'rgba('+rgb+',.95)');gr.addColorStop(.35,'rgba('+rgb+',.45)');gr.addColorStop(1,'rgba('+rgb+',0)');
 g.fillStyle=gr;g.fillRect(0,0,half*2,half*2);e={cv,half};pulseGlows.set(key,e);return e;
}
function drawPulses(state,l,now){
 const sim=state.sim;
 if(!sim||!sim.traces||!sim.traces.length||state.phase==='intro'||state.phase==='next'||state.phase==='complete')return;
 const tiles=(state.renderCache&&state.renderCache.tilesByCoord)||new Map(state.level.tiles.map(t=>[t.x+','+t.y,t]));
 const elapsed=Math.max(0,(now-(state.levelPulseStartedAt||now))/1000);
 const speed=state.phase==='win'?Math.max(1, (sim.maxDistance||1)/(Math.max(NL_CONFIG.WIN_MIN_TRAVEL_MS,Math.min(NL_CONFIG.WIN_MAX_TRAVEL_MS,(sim.maxDistance||1)/NL_CONFIG.WIN_TRAVEL_SPEED*1000))/1000)):1.15;
 const spacing=2.25,travel=elapsed*speed,keyColors=['#ffc45b','#55dfff','#c58cff','#ff789d','#8dff8a'];
 for(const tr of sim.traces){
  const tile=tiles.get(tr.x+','+tr.y);if(!tile||tile.t==='switch'||tile.t==='target')continue;
  const length=Math.max(.001,tr.length||0);
  let pos=((travel-tr.distance)%spacing+spacing)%spacing;
  if(pos>length)continue;
  const p=pos/length;
  const from=tr.from<0?{x:0,y:0}:dirPoint(tr.from,l.tile*.5);
  const to=tr.to<0?{x:0,y:0}:dirPoint(tr.to,l.tile*.5);
  const point=tracePoint(tile,from,to,p,l.tile*.5),x=center(tile,l).x+point.x,y=center(tile,l).y+point.y;
  const infected=!!tr.infected,keys=(tr.keys||0)>>>0;
  ctx.save();
  const R=Math.max(10,l.tile*.16),gl=pulseGlow(R,infected?'255,64,95':'255,222,130');
  ctx.globalAlpha=.95;ctx.drawImage(gl.cv,x-gl.half,y-gl.half,gl.half*2,gl.half*2);
  if(keys){
   const count=Math.min(5,keyColors.length),active=[];
   for(let bit=0;bit<count;bit++)if(keys&(1<<bit))active.push(bit);
   if(active.length){
    ctx.globalAlpha=.95;ctx.strokeStyle='#ffd16a';ctx.lineWidth=1.35;
    ctx.beginPath();ctx.arc(x,y,7.4,0,Math.PI*2);ctx.stroke();
    for(let i=0;i<active.length;i++){
     const a=-Math.PI/2+i*Math.PI*2/active.length;
     ctx.fillStyle=keyColors[active[i]];ctx.beginPath();ctx.arc(x+Math.cos(a)*7.4,y+Math.sin(a)*7.4,2.15,0,Math.PI*2);ctx.fill();
    }
   }
  }
  ctx.globalAlpha=1;ctx.fillStyle=infected?'#fff0f2':'#fffbe8';
  ctx.beginPath();ctx.arc(x,y,Math.max(3.5,l.tile*.05),0,Math.PI*2);ctx.fill();
  ctx.restore();
 }
}
const traceCurves=new Map();
function tracePoint(tile,a,b,p,s){
 const shape=tile.t==='gate'||tile.t==='switch'?(tile.wire||'straight'):tile.t;
 if(shape==='tee'||shape==='cross')return p<=.5?{x:a.x*(1-p*2),y:a.y*(1-p*2)}:{x:b.x*((p-.5)*2),y:b.y*((p-.5)*2)};
 if(shape!=='corner')return {x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p};
 const key=[a.x,a.y,b.x,b.y,s].join('|');let curve=traceCurves.get(key);
 if(!curve){
  const steps=96,points=[a],lengths=[0];let total=0;
  for(let i=1;i<=steps;i++){const t=i/steps,u=1-t,q={x:u*u*a.x+t*t*b.x,y:u*u*a.y+t*t*b.y};total+=Math.hypot(q.x-points[points.length-1].x,q.y-points[points.length-1].y);points.push(q);lengths.push(total);}
  if(traceCurves.size>128)traceCurves.clear();curve={points,lengths,total};traceCurves.set(key,curve);
 }
 const remaining=curve.total*Math.max(0,Math.min(1,p));
 for(let i=1;i<curve.points.length;i++){const prev=curve.points[i-1],next=curve.points[i],d=curve.lengths[i]-curve.lengths[i-1];if(remaining<=curve.lengths[i]){const f=d?(remaining-curve.lengths[i-1])/d:0;return {x:prev.x+(next.x-prev.x)*f,y:prev.y+(next.y-prev.y)*f};}}
 return b;
}
function dirPoint(d,s){return {x:d===1?s:d===3?-s:0,y:d===2?s:d===0?-s:0};}
function sameOpenings(tile,rot){const a=NL_SIM.openings(tile).slice().sort((x,y)=>x-y).join(',');const b=NL_SIM.openings({...tile,rot}).slice().sort((x,y)=>x-y).join(',');return a===b;}

function drawTutorialPointer(c,l,now){
 const pulse=.5+.5*Math.sin(now/190);
 ctx.save();
 ctx.globalAlpha=.35+.55*pulse;ctx.strokeStyle='#19d3ff';ctx.lineWidth=2.5;
 ctx.beginPath();ctx.arc(c.x,c.y,l.tile*.38+pulse*4,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=.95;ctx.fillStyle='#d9ffff';ctx.strokeStyle='#19d3ff';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(c.x+8,c.y+2);ctx.lineTo(c.x+8,c.y+20);ctx.lineTo(c.x+13,c.y+15);ctx.lineTo(c.x+18,c.y+25);ctx.lineTo(c.x+22,c.y+23);ctx.lineTo(c.x+17,c.y+13);ctx.lineTo(c.x+24,c.y+13);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.restore();
}
function drawTutorial(level,l,now){
 const t=level.tiles.find(v=>(v.t==='straight'||v.t==='corner')&&!sameOpenings(v,v.sol));
 if(t)drawTutorialPointer(center(t,l),l,now);
}
function drawTutorialHint(level,l,state){
 const message=state.lang==='ru'?(level.id===8?'Т-образный провод: 3 направления':'Нажми на провод, чтобы повернуть  •  Синий = сигнал'):(level.id===8?'T-junction: 3 directions':'Tap a wire to rotate it  •  Blue = signal');
 // Use genuinely readable screen-space typography; wrap on narrow phones instead of shrinking it.
 const compact=l.w>l.h&&l.h<700;
 const font=Math.max(compact?15:16,Math.min(compact?18:22,l.tile*.16));
 const padX=14,padY=10,lineH=font*1.28,maxW=Math.max(120,Math.min(l.w-20,560));
 ctx.save();ctx.font='bold '+font+'px Arial';
 const words=message.split(/\s+/),lines=[];let line='';
 for(const word of words){
  const test=line?line+' '+word:word;
  if(line&&ctx.measureText(test).width>maxW-padX*2){lines.push(line);line=word;}else line=test;
 }
 if(line)lines.push(line);
 const h=lines.length*lineH+padY*2;
 const w=Math.min(maxW,Math.max(...lines.map(v=>ctx.measureText(v).width))+padX*2);
 const boardTop=l.y,boardBottom=l.y+l.tile*level.rows;
 const topGap=boardTop,bottomGap=l.h-boardBottom;
 let y;
 if(bottomGap>=h+12)y=boardBottom+8;
 else if(topGap>=h+44)y=boardTop-h-8;
 else y=Math.max(38,Math.min(l.h-h-6,boardBottom+6));
 // Level 8's T-junction hint stays outside the board whenever there is room.
 if(level.id===8&&bottomGap>=h+12)y=boardBottom+8;
 const x=(l.w-w)/2;
 ctx.fillStyle='rgba(2,12,25,.96)';ctx.strokeStyle='rgba(73,217,255,.95)';ctx.lineWidth=1.6;
 ctx.beginPath();ctx.roundRect(x,y,w,h,9);ctx.fill();ctx.stroke();
 ctx.fillStyle='#e8fbff';ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((v,i)=>ctx.fillText(v,l.w/2,y+padY+lineH*(i+.5)));
 ctx.restore();
}
function drawGearButton(r){
 const {x,y}=r;ctx.save();ctx.fillStyle='rgba(7,25,43,.94)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r.r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.translate(x,y);ctx.strokeStyle='#d8faff';ctx.lineWidth=2.4;ctx.lineCap='round';
 for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a)*5,Math.sin(a)*5);ctx.lineTo(Math.cos(a)*9,Math.sin(a)*9);ctx.stroke();}
 ctx.beginPath();ctx.arc(0,0,5.2,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(0,0,2,0,Math.PI*2);ctx.fillStyle='#49d9ff';ctx.fill();ctx.restore();
}
let hudKey='',hudCache=null;
function hudLayout(l,lang,levelId){
 const label=(lang==='ru'?'УРОВЕНЬ ':'LEVEL ')+levelId,compact=l.compact,key=[l.w,l.h,Math.round(l.x),label,compact?1:0].join('|');if(hudCache&&hudKey===key)return hudCache;
 const font=(compact?'600 12px':'600 14px')+' Arial';ctx.save();ctx.font=font;const lw=Math.ceil(ctx.measureText(label).width);ctx.restore();
 const r=compact?14:17,gap=8,pad=compact?10:20,H={label,font,compact};
 if(!compact){H.labelPos={x:pad,y:26};H.settings={x:pad+lw+gap+r,y:26,r};H.restart={x:pad+r-6,y:56,r};}
 else{H.labelPos={x:pad,y:18};H.settings={x:pad+lw+gap+r,y:18,r};H.restart={x:pad+r,y:44+13+gap+r,r};}
 H.levelSelect={x:H.restart.x+2*r+7,y:H.restart.y,r:compact?13:15};
 hudKey=key;hudCache=H;return H;
}
function drawLevelGridIcon(r){ctx.save();ctx.fillStyle='rgba(7,25,43,.94)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,Math.PI*2);ctx.fill();ctx.stroke();const z=r.r*.30,g=r.r*.12;for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++){ctx.fillStyle=(xx===0&&yy===0)?'#d9fbff':'#49d9ff';ctx.fillRect(r.x+(xx-0.5)*z*1.55-g/2,r.y+(yy-0.5)*z*1.55-g/2,g,g);}ctx.restore();}
function drawHud(H,state){ctx.save();ctx.fillStyle='#b9eaff';ctx.font=H.font;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(H.label,H.labelPos.x,H.labelPos.y);ctx.restore();drawGearButton(H.settings);drawButton(H.restart.x,H.restart.y,'↻',H.restart.r);if(state.campaignComplete){drawLevelGridIcon(H.levelSelect);}}
function drawSettingsSwitch(x,y,on){const w=43,h=23;ctx.save();ctx.fillStyle=on?'rgba(35,224,169,.24)':'rgba(92,116,139,.22)';ctx.strokeStyle=on?'#43ffc0':'#66849b';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2);ctx.fill();ctx.stroke();ctx.fillStyle=on?'#75ffd0':'#9bb0c0';ctx.beginPath();ctx.arc(x+(on?10:-10),y,7,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawSettings(state,l){
 if(!state.settingsOpen)return;ctx.save();ctx.fillStyle='rgba(0,5,14,.70)';ctx.fillRect(0,0,l.w,l.h);
 const w=Math.min(340,l.w-28),h=236,x=(l.w-w)/2,y=(l.h-h)/2,ru=state.lang==='ru';
 ctx.fillStyle='rgba(4,17,32,.98)';ctx.strokeStyle='#49d9ff';ctx.lineWidth=1.7;ctx.shadowColor='#19cfff';ctx.shadowBlur=22;ctx.beginPath();ctx.roundRect(x,y,w,h,14);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 ctx.fillStyle='#e7fbff';ctx.font='bold 17px Arial';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(ru?'НАСТРОЙКИ':'SETTINGS',x+20,y+28);ctx.fillStyle='#49d9ff';ctx.font='bold 22px Arial';ctx.textAlign='center';ctx.fillText('×',x+w-22,y+27);
 const rows=[{label:ru?'ЯЗЫК':'LANGUAGE',value:state.lang,type:'lang'},{label:ru?'ЗВУКИ':'SOUND EFFECTS',value:state.sound,type:'sound'},{label:ru?'МУЗЫКА':'MUSIC',value:state.music,type:'music'}];
 rows.forEach((row,i)=>{const yy=y+78+i*51;ctx.strokeStyle='rgba(73,217,255,.16)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+18,yy-20);ctx.lineTo(x+w-18,yy-20);ctx.stroke();ctx.fillStyle='#c8eefa';ctx.font='bold 12px Arial';ctx.textAlign='left';ctx.fillText(row.label,x+20,yy);
 if(row.type==='lang'){const bw=52,bh=27,bx=x+w-130;['EN','RU'].forEach((v,j)=>{const sx=bx+j*57,active=(v==='RU')===(state.lang==='ru');ctx.fillStyle=active?'rgba(49,205,255,.28)':'rgba(7,25,43,.9)';ctx.strokeStyle=active?'#49d9ff':'#31536a';ctx.beginPath();ctx.roundRect(sx,yy-13.5,bw,bh,7);ctx.fill();ctx.stroke();ctx.fillStyle=active?'#eaffff':'#86a9bc';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillText(v,sx+bw/2,yy+.5);});}
 else{ctx.fillStyle=row.value?'#65ffc0':'#91a7b8';ctx.font='bold 10px Arial';ctx.textAlign='right';ctx.fillText(row.value?'ON':'OFF',x+w-76,yy+.5);drawSettingsSwitch(x+w-39,yy,row.value);}
 });ctx.restore();
}
function settingsHit(x,y,l){const w=Math.min(340,l.w-28),h=236,px=(l.w-w)/2,py=(l.h-h)/2;if(x<px||x>px+w||y<py||y>py+h)return {button:'settingsClose'};if(x>px+w-48&&y<py+52)return {button:'settingsClose'};if(y>=py+64&&y<py+105)return {button:'settingsLanguage',lang:x>px+w-74?'ru':'en'};if(y>=py+105&&y<py+156)return {button:'settingsSound'};if(y>=py+156&&y<py+207)return {button:'settingsMusic'};return {button:'settingsClose'};}
function drawButton(x,y,s,r=17){ctx.save();ctx.fillStyle='rgba(7,25,43,.9)';ctx.strokeStyle='#28628d';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#c8f5ff';ctx.font=(r*1.18)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function drawRotate(l,lang){ctx.save();ctx.fillStyle='rgba(3,9,20,.98)';ctx.fillRect(0,0,l.w,l.h);ctx.fillStyle='#b9eaff';ctx.textAlign='center';ctx.font='16px Arial';ctx.fillText(lang==='ru'?'ПОВЕРНИТЕ УСТРОЙСТВО':'ROTATE DEVICE',l.w/2,l.h/2+65);ctx.strokeStyle='#49d9ff';ctx.lineWidth=5;ctx.strokeRect(l.w/2-42,l.h/2-75,84,48);ctx.restore();}
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function overlayTypeOf(t){const o=t.over||t.overlay;return typeof o==='string'?o:o&&o.type;}
function assetsReady(state){
 if(!(iconSheet.complete&&tileSheet.complete))return false;
 for(const t of state.level.tiles){
  const ot=overlayTypeOf(t);
  if(ot==='antivirus'&&!overlayArt.antivirus)return false;
  if(ot==='hacker'&&!(overlayArt.hacker&&overlayArt.hackerOff))return false;
  if(ot==='virus'&&!(overlayArt.virus&&overlayArt.virusOff))return false;
 }
 return true;
}
let prewarmTile=0;
function prewarm(state){
 const level=state.level,l=ensureLayout(level),accent=THEMES[themeOf(level)].accent;
 if(l.tile!==prewarmTile){
  wireSprites.clear();overlaySprites.clear();overlayGlows.clear();
  if(typeof routerFx!=='undefined')routerFx.clear();
  if(typeof pulseGlows!=='undefined')pulseGlows.clear();
  prewarmTile=l.tile;
 }
 background(level,l);
 buildStaticBoard(level,l,state.renderCache&&state.renderCache.boardShape);
 for(const t of level.tiles){
  if(['straight','corner','tee','cross','stub','switch','gate'].includes(t.t)&&!(t.t==='switch'&&t.wire===undefined)){
   const base=t.t==='gate'?{...t,open:true}:t.t==='switch'?{...t,t:t.wire||'straight'}:t;
   const shape=(t.t==='gate'||t.t==='switch')?(t.wire||'straight'):t.t;
   for(let rot=0;rot<4;rot++){
    const ops=NL_SIM.openings({...base,rot});if(!ops.length)continue;
    wireSprite(shape,ops,l.tile,false,accent);wireSprite(shape,ops,l.tile,true,accent);
   }
  }
  const ot=overlayTypeOf(t),s=l.tile,d=s*((ot==='hacker'||ot==='antivirus')?.9:.86);
  if(ot==='antivirus'&&overlayArt.antivirus)overlaySprite('antivirus',false,overlayArt.antivirus,s,d);
  if(ot==='hacker'){if(overlayArt.hacker)overlaySprite('hacker',false,overlayArt.hacker,s,d);if(overlayArt.hackerOff)overlaySprite('hacker',true,overlayArt.hackerOff,s,d);}
  if(ot==='virus'){if(overlayArt.virus)overlaySprite('virus',false,overlayArt.virus,s,d);if(overlayArt.virusOff)overlaySprite('virus',true,overlayArt.virusOff,s,d);overlayGlow(d,'rgba(255,35,79,1)');}
 }
 if(typeof routerFxSprite==='function'){routerFxSprite(false,l.tile);routerFxSprite(true,l.tile);}
 if(typeof pulseGlow==='function'){const R=Math.max(10,l.tile*.16);pulseGlow(R,'255,222,130');pulseGlow(R,'255,64,95');}
}
window.NL_RENDER={ready:assetsReady,prewarm,ring(x,y,now){if(rings.length>8)rings.shift();rings.push({x,y,start:now});},init(c){canvas=c;ctx=c.getContext('2d');resize();addEventListener('resize',resize);},render,layout:()=>layout||null,hit(x,y,state){const l=ensureLayout(state.level),H=hudLayout(l,state.lang,state.level.id);const inC=(c,p)=>Math.hypot(x-c.x,y-c.y)<=c.r+p;if(state.levelSelectOpen)return levelSelectHit(x,y,l);if(state.settingsOpen)return settingsHit(x,y,l);if(state.campaignComplete&&inC(H.levelSelect,6))return {button:'levelSelect'};if(state.phase==='complete'){const w=Math.min(560,l.w-28),h=Math.min(310,l.h-24),bw=Math.min(260,w-48),bx=(l.w-bw)/2,by=(l.h-h)/2+h-68;if(x>=bx&&x<=bx+bw&&y>=by&&y<=by+46)return {button:'levelSelect'};return null;}if(inC(H.settings,7))return {button:'settings'};if(inC(H.restart,6))return {button:'restart'};const gx=Math.floor((x-l.x)/l.tile),gy=Math.floor((y-l.y)/l.tile);const inGrid=gx>=0&&gy>=0&&gx<state.level.cols&&gy<state.level.rows;const extraTile=!inGrid&&(state.level.tiles||[]).some(t=>t.x===gx&&t.y===gy);if(!inGrid&&!extraTile)return null;return {x:gx,y:gy};}};
})();