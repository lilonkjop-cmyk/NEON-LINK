(() => {
'use strict';
const MECHANICS={
 portals:{label:'Порталы',family:'topology',firstLevel:16},
 keys:{label:'Ключи',family:'signal-state',firstLevel:21},
 hackers:{label:'Хакеры',family:'signal-state',firstLevel:21},
 locked:{label:'Заблокированные плитки',family:'player-control',firstLevel:26},
 virus:{label:'Вирус',family:'signal-state',firstLevel:31},
 antivirus:{label:'Антивирус',family:'signal-state',firstLevel:31},
 switches:{label:'Переключатели',family:'interactive-state',firstLevel:36},
 gates:{label:'Ворота',family:'interactive-state',firstLevel:36}
};
const clone=v=>JSON.parse(JSON.stringify(v));
const coord=(x,y)=>x+','+y;
function tileMap(level){return new Map((level.tiles||[]).map(t=>[coord(t.x,t.y),t]));}
function mechanicOf(tile){
 const over=tile&&(tile.over||tile.overlay),type=typeof over==='string'?over:over&&over.type;
 if(tile&&tile.t==='portal')return 'portals';
 if(type==='key')return 'keys';if(type==='hacker')return 'hackers';
 if(type==='virus')return 'virus';if(type==='antivirus')return 'antivirus';
 if(tile&&tile.locked===true)return 'locked';
 if(tile&&tile.t==='switch')return 'switches';if(tile&&tile.t==='gate')return 'gates';
 return null;
}
function validate(level,options={}){
 const errors=[],warnings=[],tiles=level.tiles||[],map=tileMap(level),present=new Map();
 for(const t of tiles){const m=mechanicOf(t);if(m){if(!present.has(m))present.set(m,[]);present.get(m).push(t);}}
 const fail=(code,message,meta={})=>errors.push({code,message,...meta});
 for(const t of tiles){
  const m=mechanicOf(t);if(!m)continue;
  if(options.allowedMechanics&&!options.allowedMechanics.includes(m))fail('mechanic-locked','Использована ещё не открытая механика: '+m,{x:t.x,y:t.y,mechanic:m});
  if(t.t==='portal'){
   if(t.over||t.overlay||t.wire!==undefined||t.endpointShape!==undefined)fail('portal-overlay','Портал не может иметь наложений или дополнительных форм.',{x:t.x,y:t.y});
  }
  const over=t.over||t.overlay,type=typeof over==='string'?over:over&&over.type;
  if(type==='key'||type==='hacker'){
   const id=Number.isInteger(t.keyId)?t.keyId:(Number.isInteger(over&&over.keyId)?over.keyId:1);
   if(id<1||id>31)fail('invalid-key-id','keyId должен быть от 1 до 31.',{x:t.x,y:t.y,keyId:id});
  }
  if(t.t==='gate'){
   if(!t.linkId)fail('gate-link-missing','У ворот должен быть linkId.',{x:t.x,y:t.y});
   if(!['straight','corner','tee'].includes(t.wire||'straight'))fail('gate-wire-invalid','У ворот указана неподдерживаемая форма провода.',{x:t.x,y:t.y});
  }
  if(t.t==='switch'&&!t.linkId)fail('switch-link-missing','У переключателя должен быть linkId.',{x:t.x,y:t.y});
  if(t.locked===true&&['source','target','portal','empty','obstacle','switch','gate'].includes(t.t))fail('locked-tile-invalid','Locked должен быть свойством обычной проводной плитки.',{x:t.x,y:t.y});
 }
 const keyTiles=tiles.filter(t=>{const o=t.over||t.overlay;return o==='key'||o&&o.type==='key';});
 const hackers=tiles.filter(t=>{const o=t.over||t.overlay;return o==='hacker'||o&&o.type==='hacker';});
 for(const h of hackers){
  const o=h.over||h.overlay,id=Number.isInteger(h.keyId)?h.keyId:(Number.isInteger(o&&o.keyId)?o.keyId:1);
  if(!keyTiles.some(k=>{const ko=k.over||k.overlay,kid=Number.isInteger(k.keyId)?k.keyId:(Number.isInteger(ko&&ko.keyId)?ko.keyId:1);return kid===id;}))
   fail('hacker-without-key','Для Hacker не найден Key с совпадающим keyId.',{x:h.x,y:h.y,keyId:id});
 }
 const groups=new Map();
 for(const t of tiles)if(t.t==='switch'||t.t==='gate'){
  const id=String(t.linkId||'');if(!groups.has(id))groups.set(id,{switches:[],gates:[]});
  groups.get(id)[t.t==='switch'?'switches':'gates'].push(t);
 }
 for(const [id,g] of groups){
  if(!g.gates.length)fail('switch-without-gate','У группы Switch нет связанных Gate.',{linkId:id});
  if(!g.switches.length)fail('gate-without-switch','У группы Gate нет связанного Switch.',{linkId:id});
  if(g.gates.some(t=>typeof t.open!=='boolean'))fail('gate-state-missing','У каждой Gate должно быть явно задано open true/false.',{linkId:id});
 }
 const viruses=present.get('virus')||[],antis=present.get('antivirus')||[];
 if(viruses.length&&!antis.length)warnings.push('Есть Virus, но нет Antivirus: заражённая ветка не сможет очиститься.');
 if(antis.length&&!viruses.length)warnings.push('Есть Antivirus без Virus: проверьте, что он нужен в этой задаче.');
 // Validate state-changing overlays along the actual solved signal routes, not merely by tile counts.
 if(window.NL_CORE_SIM&&window.NL_GENERATOR_V3_CORE){
  const solved={...level,tiles:tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot,...(t.t==='gate'?{open:true}:{})}))};
  const sim=window.NL_CORE_SIM.simulate(solved);
  const routes=window.NL_GENERATOR_V3_CORE.signalRoute(level,sim);
  const keyIdOf=t=>{const o=t.over||t.overlay;return Number.isInteger(t.keyId)?t.keyId:(Number.isInteger(o&&o.keyId)?o.keyId:1);};
  for(const h of hackers){
   const id=keyIdOf(h),validRoute=routes.some(path=>{
    const hi=path.indexOf(coord(h.x,h.y));
    return hi>0&&path.slice(0,hi).some(k=>{const t=map.get(k),o=t&&(t.over||t.overlay);return (o==='key'||o&&o.type==='key')&&keyIdOf(t)===id;});
   });
   if(!validRoute)fail('hacker-key-order','Ни один решённый маршрут не доставляет подходящий Key до Hacker.',{x:h.x,y:h.y,keyId:id});
  }
  for(const virus of viruses){
   const vi=coord(virus.x,virus.y);
   const cleared=antis.some(a=>routes.some(path=>path.indexOf(coord(a.x,a.y))>path.indexOf(vi)&&path.indexOf(vi)>=0));
   if(!cleared&&!options.allowUnclearedVirus&&!level.design?.virusChoiceRoutes)fail('virus-not-cleared','После Virus не найден Antivirus на том же решённом маршруте.',{x:virus.x,y:virus.y});
  }
  for(const a of antis){
   const ai=coord(a.x,a.y);
   const followsVirus=viruses.some(v=>routes.some(path=>path.indexOf(ai)>path.indexOf(coord(v.x,v.y))&&path.indexOf(coord(v.x,v.y))>=0));
   if(!followsVirus&&!level.design?.virusChoiceRoutes)fail('antivirus-before-virus','Antivirus должен следовать после Virus по решённому маршруту.',{x:a.x,y:a.y});
  }
 }
 for(const t of tiles)if(t.locked===true&&Number.isInteger(t.sol)&&t.rot!==t.sol)
  fail('locked-unsolved-orientation','Заблокированная плитка уже должна иметь правильную ориентацию: игрок не сможет её повернуть.',{x:t.x,y:t.y,rot:t.rot,sol:t.sol});
 const portalErrors=window.NL_CORE_SIM?window.NL_CORE_SIM.validatePortals(level):[];
 for(const e of portalErrors)fail('portal-'+e.type,'Некорректная пара порталов.',e);
 return {valid:errors.length===0,errors,warnings,present:Object.fromEntries([...present].map(([k,v])=>[k,v.length]))};
}
function applyOverlay(tile,type,extra={}){
 if(!['key','hacker','virus','antivirus'].includes(type))throw Error('Неизвестное наложение: '+type);
 if(tile.t==='portal'||tile.t==='source'||tile.t==='target'||tile.t==='switch'||tile.t==='gate'||tile.t==='empty'||tile.t==='obstacle')throw Error('Наложение нельзя разместить на этой плитке.');
 const out=clone(tile);out.over={type,...extra};if(Number.isInteger(extra.keyId))out.keyId=extra.keyId;return out;
}
function setLocked(tile,locked=true){
 if(!['straight','corner','tee','stub'].includes(tile.t))throw Error('Locked применим только к обычной проводной плитке.');
 const out=clone(tile);out.locked=!!locked;return out;
}
window.NL_GENERATOR_V3_MECHANICS={catalog:MECHANICS,validate,mechanicOf,applyOverlay,setLocked};
})();