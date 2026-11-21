(() => {
'use strict';
const KEY='neon-link-save-v1';let memory={v:1,level:1,sound:true};
function load(){try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(d&&d.v===1)memory={v:1,level:Math.max(1,Math.min(50,d.level|0)),sound:d.sound!==false};}}catch(e){}return Object.assign({},memory);}
function save(data){memory={v:1,level:data.level|0,sound:data.sound!==false};try{localStorage.setItem(KEY,JSON.stringify(memory));}catch(e){}}
window.NL_STORAGE={load,save};
})();