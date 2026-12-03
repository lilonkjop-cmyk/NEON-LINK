(() => {
'use strict';
// NEON LINK tutorial layer. Draws: coach card, spotlight, reticle, animated tap-hand, step chips, marks.
// Everything is vector + cached text wrapping: no shadowBlur, no per-frame allocations beyond a few small objects.
const T={
1:{c:'#49d9ff',en:['TAP TO ROTATE','Tap a wire to turn it. Light a path from the Wi-Fi to the router.'],ru:['НАЖМИ, ЧТОБЫ ПОВЕРНУТЬ','Нажми на провод, чтобы повернуть его. Проведи сигнал от Wi-Fi к роутеру.']},
3:{c:'#49d9ff',en:['CORNERS','Corner wires bend the signal. Rotate them to build the path.'],ru:['УГЛЫ','Угловые провода поворачивают сигнал. Вращай их, чтобы построить путь.']},
8:{c:'#49d9ff',en:['T-JUNCTION','Three ends: the signal splits and flows in both directions.'],ru:['Т-ОБРАЗНЫЙ ПРОВОД','Три конца: сигнал разделяется и идёт в обе стороны.']},
16:{c:'#c78bff',en:['PORTALS','Portals carry the signal across the board. One receives, the other sends.'],ru:['ПОРТАЛЫ','Порталы переносят сигнал через поле. Один принимает, другой отправляет.']},
21:{c:'#ffd36a',en:['KEY + HACKER','The hacker blocks the signal until you grab the key. Connect BOTH routers.'],ru:['КЛЮЧ + ХАКЕР','Хакер блокирует сигнал, пока ты не возьмёшь ключ. Соедини ОБА роутера.']},
31:{c:'#ff4d6d',en:['VIRUS','It lets the signal through, but infects routers. Find a path around it.'],ru:['ВИРУС','Он пропускает сигнал, но заражает роутеры. Найди путь в обход.']},
'31b':{c:'#ff4d6d',en:['ROUTE AROUND IT','The virus does not block the signal, it infects the routers. Keep it away from them.'],ru:['ОБОЙДИ ВИРУС','Вирус не блокирует сигнал, он заражает роутеры. Не пускай его к ним.']},
32:{c:'#35ffad',en:['ANTIVIRUS','Route the signal through it to keep the network protected.'],ru:['АНТИВИРУС','Проведи сигнал через него, чтобы защитить сеть.']},
36:{c:'#b6ff3b',en:['LEVER + GATE','Send the signal to the lever to open the gate.'],ru:['РЫЧАГ + ВОРОТА','Направь сигнал к рычагу, чтобы открыть ворота.']}
};
const MARKS={
21:[[5,'KEY','КЛЮЧ','#ffd36a'],[15,'HACKER','ХАКЕР','#ff6388']],
32:[[12,'ANTIVIRUS','АНТИВИРУС','#35ffad']],
36:[[11,'LEVER','РЫЧАГ','#b6ff3b'],[13,'GATE','ВОРОТА','#ff6388']]
};
let cur={key:'',since:0},nudgeAt=-1e9;
const wrapCache=new Map();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-clamp(t,0,1),3);
function nudge(){nudgeAt=performance.now();}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function wrap(ctx,text,font,maxW){
 const k=text+'|'+font+'|'+Math.round(maxW);let v=wrapCache.get(k);if(v)return v;
 ctx.font=font;const lines=[];let line='';
 for(const w of text.split(' ')){const t=line?line+' '+w:w;if(line&&ctx.measureText(t).width>maxW){lines.push(line);line=w;}else line=t;}
 if(line)lines.push(line);if(wrapCache.size>60)wrapCache.clear();wrapCache.set(k,lines);return lines;
}
function same(t){
 if(t.sol===undefined)return true;
 const a=NL_SIM.openings(t).slice().sort((x,y)=>x-y).join(),b=NL_SIM.openings({...t,rot:t.sol}).slice().sort((x,y)=>x-y).join();
 return a===b;
}
const cellPos=(cell,level,l)=>{const i=cell-1;return {x:l.x+((i%level.cols)+.5)*l.tile,y:l.y+(Math.floor(i/level.cols)+.5)*l.tile};};

// ---- pieces -----------------------------------------------------------------------------------
function dim(ctx,o,f,alpha){
 const {l,level}=o,half=l.tile/2-1;
 ctx.save();ctx.fillStyle='rgba(2,8,18,'+alpha+')';ctx.beginPath();
 ctx.rect(l.x-4,l.y-4,l.tile*level.cols+8,l.tile*level.rows+8);
 ctx.roundRect(f.x-half,f.y-half,half*2,half*2,10);
 ctx.fill('evenodd');ctx.restore();
}
function reticle(ctx,f,size,color,now,flash){
 const p=.5+.5*Math.sin(now/260),g=size*.5+2+p*3+flash*6,len=size*.24;
 ctx.save();ctx.strokeStyle=color;ctx.lineCap='round';
 ctx.globalAlpha=.16+.16*p+flash*.3;ctx.lineWidth=6;rr(ctx,f.x-g,f.y-g,g*2,g*2,12);ctx.stroke();
 ctx.globalAlpha=.8+.2*p;ctx.lineWidth=3;
 for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  ctx.beginPath();ctx.moveTo(f.x+sx*g,f.y+sy*(g-len));ctx.lineTo(f.x+sx*g,f.y+sy*g);ctx.lineTo(f.x+sx*(g-len),f.y+sy*g);ctx.stroke();
 }
 ctx.restore();
}
function hand(ctx,x,y,s,press){
 const k=s*(1-.09*press),parts=[[-3.6,0,7.2,19,3.6],[-9.5,14,23,18,7],[-14,17,8,11,4]];
 ctx.save();ctx.translate(x,y);ctx.rotate(-.2);ctx.scale(k,k);ctx.lineJoin='round';
 ctx.strokeStyle='rgba(25,211,255,.32)';ctx.lineWidth=8;for(const p of parts){rr(ctx,p[0],p[1],p[2],p[3],p[4]);ctx.stroke();}
 ctx.strokeStyle='#19d3ff';ctx.lineWidth=3.4;for(const p of parts){rr(ctx,p[0],p[1],p[2],p[3],p[4]);ctx.stroke();}
 ctx.fillStyle='#effcff';for(const p of parts){rr(ctx,p[0],p[1],p[2],p[3],p[4]);ctx.fill();}
 ctx.restore();
}
function pill(ctx,x,yEdge,text,color,size,above){
 ctx.save();ctx.font='bold '+size+'px Arial';
 const w=ctx.measureText(text).width+16,h=size+10,py=above?yEdge-h:yEdge;
 rr(ctx,x-w/2,py,w,h,h/2);ctx.fillStyle='rgba(2,10,22,.93)';ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.stroke();
 ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,py+h/2+.5);ctx.restore();
}
function label(ctx,o,p,text,color,size){
 const half=o.l.tile*.5,aboveOk=p.y-half-size-16>2;
 pill(ctx,p.x,aboveOk?p.y-half-5:p.y+half+5,text,color,size,aboveOk);
}

// ---- card -------------------------------------------------------------------------------------
function layoutCard(o,topic,lang,compact,extraH,focus){
 const {ctx,l,level,hud}=o;
 const tS=compact?11:12,bS=compact?14:16,pad=compact?10:13,bar=4,lh=bS*1.32;
 const body=topic[lang][1],bFont='bold '+bS+'px Arial';
 const bx=l.x,by=l.y,bw=l.tile*level.cols,bh=l.tile*level.rows,side=hud&&hud.mode==='side';
 const sideTop=side?hud.sound.y+hud.sound.r+8:8;
 const leftX=side?Math.max(hud.labelPos.x+hud.lw,hud.lang.x+hud.lang.w/2,hud.restart.x+hud.restart.r)+10:10;
 const topY=hud&&hud.mode==='strip'?78:(hud&&hud.mode==='row'?42:8);
 const regs=[
  {k:'right',x:bx+bw+10,y:sideTop,w:l.w-(bx+bw+10)-10,h:l.h-sideTop-10},
  {k:'left',x:leftX,y:8,w:bx-10-leftX,h:l.h-16},
  {k:'bottom',x:10,y:by+bh+8,w:l.w-20,h:l.h-(by+bh+8)-6},
  {k:'top',x:10,y:topY,w:l.w-20,h:by-topY-8}
 ];
 const mk=(r,cw)=>{
  const inner=cw-pad*2-bar-6,lines=wrap(ctx,body,bFont,inner),h=pad*2+tS*1.45+lines.length*lh+extraH;
  return {lines,h,cw,tS,bS,pad,bar,lh};
 };
 for(const r of regs){
  if(r.w<150||r.h<64)continue;
  const cw=Math.min(r.k==='bottom'||r.k==='top'?420:270,r.w),m=mk(r,cw);
  if(m.h>r.h)continue;
  m.x=r.x+(r.w-cw)/2;
  m.y=(r.k==='right'||r.k==='left')?clamp((focus?focus.y:by+bh/2)-m.h/2,r.y,r.y+r.h-m.h):r.y;
  m.region=r.k;return m;
 }
 const cw=Math.min(420,l.w-20),m=mk(null,cw);
 m.x=(l.w-cw)/2;m.y=focus&&focus.y<l.h*.5?l.h-m.h-8:topY;m.region='overlay';m.alpha=.92;return m;
}
function drawCard(o,topic,lang,m,now,fade,progress,timer){
 const {ctx}=o,c=topic.c,a=ease((now-cur.since)/260)*fade;
 if(a<=0)return;
 const cx=m.x+m.cw/2,cy=m.y+m.h/2;
 ctx.save();ctx.globalAlpha=a*(m.alpha||1);
 ctx.translate(cx,cy+(1-a)*8);ctx.scale(.96+.04*a,.96+.04*a);ctx.translate(-cx,-cy);
 rr(ctx,m.x,m.y,m.cw,m.h,12);ctx.fillStyle='rgba(3,12,26,.95)';ctx.fill();
 ctx.strokeStyle='rgba(73,217,255,.85)';ctx.lineWidth=1.5;ctx.stroke();
 rr(ctx,m.x+7,m.y+9,3,m.h-18,1.5);ctx.fillStyle=c;ctx.fill();
 ctx.strokeStyle=c;ctx.lineWidth=2.2;ctx.lineCap='round';
 for(const [sx,sy] of [[0,0],[1,0],[1,1],[0,1]]){
  const px=m.x+sx*m.cw,py=m.y+sy*m.h,dx=sx?-1:1,dy=sy?-1:1;
  ctx.beginPath();ctx.moveTo(px,py+dy*10);ctx.lineTo(px,py);ctx.lineTo(px+dx*10,py);ctx.stroke();
 }
 const tx=m.x+m.pad+m.bar+6;
 ctx.textAlign='left';ctx.textBaseline='top';
 ctx.font='bold '+m.tS+'px Arial';ctx.fillStyle=c;ctx.fillText(topic[lang][0],tx,m.y+m.pad);
 ctx.font='bold '+m.bS+'px Arial';ctx.fillStyle='#e8fbff';
 let left=Math.floor((now-cur.since)/14);
 m.lines.forEach((v,i)=>{
  const n=clamp(left,0,v.length);left-=v.length+1;
  if(n>0)ctx.fillText(v.slice(0,n),tx,m.y+m.pad+m.tS*1.45+i*m.lh);
 });
 const by=m.y+m.h-m.pad-4;
 if(progress){
  const n=progress.total,pw=Math.min(10,(m.cw-m.pad*2-m.bar-6-(n-1)*3)/n);
  for(let i=0;i<n;i++){rr(ctx,tx+i*(pw+3),by,pw,4,2);ctx.fillStyle=i<progress.done?c:'rgba(120,190,220,.28)';ctx.fill();}
 }
 if(timer!==undefined){rr(ctx,tx,by,(m.cw-m.pad*2-m.bar-6)*clamp(timer,0,1),3,1.5);ctx.fillStyle=c;ctx.globalAlpha=a*.8;ctx.fill();}
 ctx.restore();
}

// ---- main entry -------------------------------------------------------------------------------
function draw(o){
 const {ctx,state,level,l,now}=o,id=level.id,g=state.guide,lang=state.lang==='ru'?'ru':'en',compact=l.w>l.h&&l.h<700;
 let topic=null,focus=null,mode='',fade=1,progress=null,timer,chipText='',dimA=0;
 if(g&&g.kind==='steps'){
  mode='steps';topic=T[id];const cell=g.steps[g.index];focus=cellPos(cell,level,l);
  let rep=1;while(g.steps[g.index+rep]===cell)rep++;
  chipText=(lang==='ru'?'НАЖМИ':'TAP')+(rep>1?' ×'+rep:'');progress={total:g.steps.length,done:g.index};dimA=.5;
 }else if(g&&g.kind==='timed'){
  if(now<g.started||now-g.started>=g.duration)return;
  mode='timed';topic=g.follow?T[id+'b']:T[id];fade=clamp((g.duration-(now-g.started))/500,0,1);timer=1-(now-g.started)/g.duration;
 }else if(id<=3){
  mode='basic';topic=T[id];const t=level.tiles.find(v=>(v.t==='straight'||v.t==='corner')&&!same(v));if(t){focus=cellPos(t.x+t.y*level.cols+1,level,l);dimA=.3;}
 }else if(id===8){mode='info';topic=T[8];}
 if(!topic&&!focus)return;
 const key=id+lang+(g&&g.follow?'b':'')+mode;
 if(cur.key!==key){cur.key=key;cur.since=mode==='timed'?g.started:now;}
 if(mode==='basic'||mode==='info'){const s=(now-cur.since)/1000;fade=s<13?1:Math.max(0,1-(s-13));}
 const flash=clamp(1-(now-nudgeAt)/450,0,1),accent=topic?topic.c:'#49d9ff';
 const shake=flash>0?Math.sin(now/22)*3*flash:0;
 if(focus){
  const f={x:focus.x+shake,y:focus.y};
  if(dimA)dim(ctx,o,f,dimA*ease((now-cur.since)/300));
  reticle(ctx,f,l.tile,accent,now,flash);
  // tap hand: approach, press, release, ripple
  const P=1600,ph=(now%P)/P,travel=ph<.4?ease(ph/.4):ph<.62?1:1-ease((ph-.62)/.38),press=ph>.4&&ph<.62?Math.sin((ph-.4)/.22*Math.PI):0,s=clamp(l.tile/60,.75,1.25);
  const rq=((now%P)-P*.46)/700;
  if(rq>0&&rq<1){ctx.save();ctx.strokeStyle='#effcff';ctx.globalAlpha=(1-rq)*.8;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,f.y,l.tile*(.12+.4*rq),0,Math.PI*2);ctx.stroke();ctx.restore();}
  hand(ctx,f.x+l.tile*.04+(1-travel)*22*s,f.y+l.tile*.06+(1-travel)*30*s+press*3,s,press);
  if(chipText)label(ctx,o,f,chipText,'#effcff',compact?12:13);
 }
 if(mode==='timed'&&MARKS[id]){
  const pulse=.5+.5*Math.sin(now/240);
  for(const [cell,en,ru,col] of MARKS[id]){
   const p=cellPos(cell,level,l);ctx.save();ctx.globalAlpha=.55+.4*pulse;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p.x,p.y,l.tile*(.34+.04*pulse),0,Math.PI*2);ctx.stroke();ctx.restore();
   label(ctx,o,p,lang==='ru'?ru:en,col,compact?11:12);
  }
 }
 if(topic){
  const m=layoutCard(o,topic,lang,compact,(progress||timer!==undefined)?10:0,focus);
  drawCard(o,topic,lang,m,now,fade,progress,timer);
  return m.region;
 }
}
window.NL_TUTORIAL={draw,nudge};
})();