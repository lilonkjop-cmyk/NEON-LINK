(() => {
'use strict';
const KEY='neon-link-save-v1';
let memory={v:1,level:1,sound:true,music:true,lang:'en',tutorial21Seen:false,campaignComplete:false};
let backend=null,ready=false;
function readLocal(){try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(d&&d.v===1)memory={v:1,level:Math.max(1,Math.min(50,d.level|0)),sound:d.sound!==false,music:d.music!==false,lang:d.lang==='ru'?'ru':'en',tutorial21Seen:d.tutorial21Seen===true,campaignComplete:d.campaignComplete===true};}}catch(e){}return Object.assign({},memory);}
async function init(){
 if(ready)return;
 ready=true;
 const sdk=window.CrazyGames&&window.CrazyGames.SDK;
 if(sdk&&typeof sdk.init==='function'){
  try{
   await sdk.init();
   if(sdk.data&&typeof sdk.data.getItem==='function'&&typeof sdk.data.setItem==='function'){
    backend=sdk.data;
    const cloudValue=backend.getItem(KEY);
    if(cloudValue===null){
     const localValue=localStorage.getItem(KEY);
     if(localValue!==null)backend.setItem(KEY,localValue);
    }
    const saved=backend.getItem(KEY);
    if(saved){const d=JSON.parse(saved);if(d&&d.v===1)memory={v:1,level:Math.max(1,Math.min(50,d.level|0)),sound:d.sound!==false,music:d.music!==false,lang:d.lang==='ru'?'ru':'en',tutorial21Seen:d.tutorial21Seen===true,campaignComplete:d.campaignComplete===true};}
    return;
   }
  }catch(e){console.warn('NEON LINK: CrazyGames Data Module unavailable; using local save.',e);backend=null;}
 }
 readLocal();
}
function load(){
 if(backend){try{const raw=backend.getItem(KEY);if(raw){const d=JSON.parse(raw);if(d&&d.v===1)memory={v:1,level:Math.max(1,Math.min(50,d.level|0)),sound:d.sound!==false,music:d.music!==false,lang:d.lang==='ru'?'ru':'en',tutorial21Seen:d.tutorial21Seen===true,campaignComplete:d.campaignComplete===true};}}catch(e){console.warn('NEON LINK: cloud save read failed.',e);}}
 else readLocal();
 return Object.assign({},memory);
}
function save(data){
 memory={v:1,level:data.level|0,sound:data.sound===undefined?memory.sound:data.sound!==false,music:data.music===undefined?memory.music:data.music!==false,lang:data.lang===undefined?memory.lang:(data.lang==='ru'?'ru':'en'),tutorial21Seen:data.tutorial21Seen===undefined?memory.tutorial21Seen:data.tutorial21Seen===true,campaignComplete:data.campaignComplete===undefined?memory.campaignComplete:data.campaignComplete===true};
 try{if(backend)backend.setItem(KEY,JSON.stringify(memory));else localStorage.setItem(KEY,JSON.stringify(memory));}catch(e){console.warn('NEON LINK: save failed.',e);}
}
window.NL_STORAGE={init,load,save};
})();