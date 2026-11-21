(() => {
'use strict';
const C=NL_CONFIG.colors;
let canvas,ctx,bg=null,layout=null;
function resize(){const d=Math.min(window.devicePixelRatio||1,NL_CONFIG.DPR_MAX),w=innerWidth,h=innerHeight;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);layout=null;bg=null;}
function makeLayout(level){const w=innerWidth,h=innerHeight,margin=36,top=74,bottom=36;const tile=Math.max(34,Math.min((w-margin*2)/level.cols,(h-top-bottom)/level.rows,118));const gw=tile*level.cols,gh=tile*level.rows;return {w,h,tile,x:(w-gw)/2,y:top+(h-top-bottom-gh)/2};}
function background(level,l){if(bg&&bg.width===l.w&&bg.height===l.h)return bg;const b=document.createElement('canvas');b.width=Math.ceil(l.w);b.height=Math.ceil(l.h);const g=b.getContext('2d'),p=NL_CONFIG.palette[level.world%NL_CONFIG.palette.length];g.fillStyle=p.bg;g.fillRect(0,0,b.width,b.height);g.strokeStyle=p.line;g.lineWidth=1;
 for(let i=0;i<18;i++){const x=(i*97)%b.width,y=(i*67)%b.height;g.beginPath();g.moveTo(x,y);g.lineTo(x+36,y);g.lineTo(x+36,y+24);g.lineTo(x+92,y+24);g.stroke();g.fillStyle=p.line;g.beginPath();g.arc(x,y,2,0,Math.PI*2);g.fill();}
 bg=b;return bg;}
function center(tile,l){return {x:l.x+(tile.x+.5)*l.tile,y:l.y+(tile.y+.5)*l.tile};}
function drawWire(t,l,active){const c=center(t,l),s=l.tile*.5-3,ops=NL_SIM.openings(t);if(!ops.length)return;
 ctx.save();ctx.translate(c.x,c.y);ctx.strokeStyle=active?C.active:C.wire;ctx.lineCap='round';ctx.lineJoin='round';
 const width=Math.max(3,l.tile*.055);ctx.lineWidth=width+5;ctx.globalAlpha=.17;wirePath(t,ops,s);ctx.stroke();ctx.globalAlpha=1;ctx.lineWidth=width;wirePath(t,ops,s);ctx.stroke();
 ctx.fillStyle=active?C.active:C.wire;ctx.beginPath();ctx.arc(0,0,width*.58,0,Math.PI*2);ctx.fill();ctx.restore();}
function wirePath(t,ops,s){ctx.beginPath();if(t.t==='straight'){const a=ops[0],b=ops[1];ctx.moveTo(NLX(a,s),NLY(a,s));ctx.lineTo(NLX(b,s),NLY(b,s));}else if(t.t==='corner'){const a=ops[0],b=ops[1];ctx.moveTo(NLX(a,s)*.72,NLY(a,s)*.72);ctx.quadraticCurveTo(0,0,NLX(b,s)*.72,NLY(b,s)*.72);}else{for(const d of ops){ctx.moveTo(0,0);ctx.lineTo(NLX(d,s),NLY(d,s));}}}
function NLX(d,s){return d===1?s:d===3?-s:0;}function NLY(d,s){return d===2?s:d===0?-s:0;}
function drawNode(t,l,won){const c=center(t,l),r=l.tile*.29;ctx.save();ctx.fillStyle='#071b2b';ctx.strokeStyle=t.t==='source'?C.source:(won?C.targetOn:C.target);ctx.lineWidth=3;ctx.beginPath();ctx.arc(c.x,c.y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.font='bold '+Math.round(l.tile*.27)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t.t==='source'?'⌁':(won?'✓':'◎'),c.x,c.y+1);ctx.restore();}
function render(state,now){if(!canvas)return;const level=state.level,l=layout|| (layout=makeLayout(level));const p=NL_CONFIG.palette[level.world%NL_CONFIG.palette.length];ctx.clearRect(0,0,l.w,l.h);ctx.drawImage(background(level,l),0,0);
 ctx.fillStyle='#b9eaff';ctx.font='600 13px Arial';ctx.textAlign='left';ctx.fillText('LEVEL '+level.id,20,28);
 drawButton(26,52,'↻');drawButton(l.w-26,52,state.sound?'◖':'◗');
 if(l.w<l.h){drawRotate(l);return;}
 for(const t of level.tiles){const x=l.x+t.x*l.tile,y=l.y+t.y*l.tile;if(t.t==='empty')continue;ctx.fillStyle='rgba(5,19,35,.78)';ctx.strokeStyle=C.border;ctx.lineWidth=1.4;roundRect(x+2,y+2,l.tile-4,l.tile-4,8);ctx.fill();ctx.stroke();
  if(t.t==='source'||t.t==='target')drawNode(t,l,state.won&&t.t==='target');else if(t.t==='straight'||t.t==='corner')drawWire(t,l,state.sim&&state.sim.visited&&Array.from(state.sim.visited).some(v=>v.startsWith(t.x+','+t.y+',')));
 }
 drawPulses(state,l,now);
 if(state.phase==='stars'||state.phase==='next'){for(let i=0;i<3;i++){const a=Math.min(1,Math.max(0,(now-state.phaseAt-i*NL_CONFIG.STAR_GAP_MS)/180));if(a>0){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#b7faff';ctx.font='34px Arial';ctx.textAlign='center';ctx.fillText('★',l.w/2+(i-1)*52,l.y-18);ctx.restore();}}}
 if(state.phase==='complete'){ctx.fillStyle='#b7faff';ctx.font='bold 42px Arial';ctx.textAlign='center';ctx.fillText('✓',l.w/2,l.h/2);}
 NL_FX.draw(ctx,now);
}
function drawPulses(state,l,now){if(!state.sim||!state.sim.edges)return;const edges=state.sim.edges;for(let i=0;i<edges.length;i++){const e=edges[i],a={x:l.x+(e.ax+.5)*l.tile,y:l.y+(e.ay+.5)*l.tile},b={x:l.x+(e.bx+.5)*l.tile,y:l.y+(e.by+.5)*l.tile};ctx.save();ctx.strokeStyle='rgba(25,211,255,.38)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();const q=((now/850+i*.19)%1);ctx.fillStyle='#d9ffff';ctx.shadowColor='#19d3ff';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*q,a.y+(b.y-a.y)*q,3,0,Math.PI*2);ctx.fill();ctx.restore();}}
function drawButton(x,y,s){ctx.save();ctx.fillStyle='rgba(7,25,43,.9)';ctx.strokeStyle='#28628d';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#c8f5ff';ctx.font='20px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function drawRotate(l){ctx.save();ctx.fillStyle='#b9eaff';ctx.textAlign='center';ctx.font='16px Arial';ctx.fillText('ROTATE DEVICE',l.w/2,l.h/2+65);ctx.strokeStyle='#49d9ff';ctx.lineWidth=5;ctx.strokeRect(l.w/2-42,l.h/2-75,84,48);ctx.restore();}
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
window.NL_RENDER={init(c){canvas=c;ctx=c.getContext('2d');resize();addEventListener('resize',resize);},render,layout:()=>layout||null,hit(x,y,state){const l=layout||makeLayout(state.level);if(x<48&&y<78)return {button:'restart'};if(x>l.w-52&&y<78)return {button:'sound'};if(x<l.x||y<l.y||x>=l.x+l.tile*state.level.cols||y>=l.y+l.tile*state.level.rows)return null;return {x:Math.floor((x-l.x)/l.tile),y:Math.floor((y-l.y)/l.tile)};}};
})();