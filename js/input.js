(() => {
'use strict';
function bind(canvas,getState,actions){canvas.addEventListener('pointerdown',e=>{const s=getState(),r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,h=NL_RENDER.hit(x,y,s);if(h&&h.button==='restart'){actions.restart();return;}if(h&&h.button==='sound'){actions.sound();return;}if(s.tutorial&&s.tutorial.active){actions.tutorialNext();return;}if(!h||s.phase!=='play')return;const t=s.level.tiles.find(t=>t.x===h.x&&t.y===h.y);if(t&&t.t==='switch'){actions.toggleSwitch(t);return;}if(t&&(t.t==='straight'||t.t==='corner'||t.t==='tee'||t.t==='stub'||t.t==='portal'))actions.rotate(t);});}
window.NL_INPUT={bind};
})();