(() => {
'use strict';
const rings=[];
function ring(x,y,now){if(rings.length>8)rings.shift();rings.push({x,y,start:now});}
function draw(ctx,now){for(let i=rings.length-1;i>=0;i--){const r=rings[i],p=(now-r.start)/500;if(p>=1){rings.splice(i,1);continue;}ctx.save();ctx.globalAlpha=1-p;ctx.strokeStyle='#45dfff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(r.x,r.y,8+p*34,0,Math.PI*2);ctx.stroke();ctx.restore();}}
window.NL_FX={ring,draw};
})();