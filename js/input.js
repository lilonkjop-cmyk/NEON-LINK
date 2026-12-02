(() => {
'use strict';
function bind(canvas,getState,actions){canvas.addEventListener('pointerdown',e=>{const s=getState(),r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,h=NL_RENDER.hit(x,y,s);if(h&&h.button==='restart'){actions.restart();return;}if(h&&h.button==='sound'){actions.sound();return;}if(h&&h.button==='language'){actions.language();return;}if(s.phase==='intro'){if(!s.introPending){s.phase='play';s.phaseAt=performance.now();s.levelPulseStartedAt=performance.now();}return;}if(!h||s.phase!=='play')return;const t=s.level.tiles.find(t=>t.x===h.x&&t.y===h.y);if(t&&(t.t==='straight'||t.t==='corner'||t.t==='tee'||t.t==='stub'||t.t==='portal')){
 if(s.guide&&s.guide.kind==='steps'){
  const expected=s.guide.steps[s.guide.index],cell=t.y*s.level.cols+t.x+1;
  if(cell!==expected)return;
  actions.rotate(t);s.guide.index++;
  if(s.guide.index>=s.guide.steps.length){
   s.guide=s.level.id===31?{kind:'timed',started:performance.now(),duration:6500,text:'The virus infects routers but does not block the signal. Your goal: route around it.'}:null;
  }
  return;
 }
 actions.rotate(t);
}});}
window.NL_INPUT={bind};
})();