(() => {
'use strict';
const GROUPS=[
 {from:1,to:10,id:'base',name:'Базовые соединения',unlock:[]},
 {from:11,to:15,id:'geometry',name:'Разветвления и стены',unlock:['junctions','walls']},
 {from:16,to:20,id:'portals',name:'Порталы',unlock:['portals']},
 {from:21,to:25,id:'keys',name:'Ключи и хакеры',unlock:['keys','hackers']},
 {from:26,to:30,id:'locked',name:'Заблокированные плитки',unlock:['locked']},
 {from:31,to:35,id:'infection',name:'Вирусы и антивирусы',unlock:['virus','antivirus']},
 {from:36,to:40,id:'switches',name:'Переключатели и ворота',unlock:['switches','gates']},
 {from:41,to:50,id:'finale',name:'Финальные комбинации',unlock:[]}
];
const INTRO={11:['junctions','walls'],16:['portals'],21:['keys','hackers'],26:['locked'],31:['virus','antivirus'],36:['switches','gates']};
const DIFFICULTY=[
 [1,10,8,25],[11,15,22,42],[16,20,28,50],[21,25,32,55],
 [26,30,38,62],[31,35,42,68],[36,40,48,74],[41,50,58,84]
];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function groupFor(id){return GROUPS.find(g=>id>=g.from&&id<=g.to)||null;}
function unlockedAt(id){
 const out=new Set();
 for(const g of GROUPS)if(g.from<=id)for(const m of g.unlock)out.add(m);
 return [...out];
}
function getProfile(id){
 if(!Number.isInteger(id)||id<1||id>50)throw Error('Номер кампании должен быть от 1 до 50.');
 const group=groupFor(id),index=(id-1)%5,band=DIFFICULTY.find(x=>id>=x[0]&&id<=x[1]);
 const intro=INTRO[id]||[];
 const isFinale=id>=41;
 const span=band[3]-band[2],progress=(id-band[0])/(band[1]-band[0]||1);
 const targetMin=Math.round(band[2]+span*progress);
 const targetMax=clamp(targetMin+9,band[2]+5,band[3]+5);
 return {
  levelId:id,group:group.id,groupName:group.name,groupIndex:index+1,
  introduction:intro.length>0,introduces:intro.slice(),
  unlockedMechanics:unlockedAt(id),
  availableMechanics:unlockedAt(id),
  finale:isFinale,
  difficulty:{min:targetMin,max:targetMax,preferred:Math.round((targetMin+targetMax)/2)},
  cadence:intro.length?'gentle-introduction':isFinale?'boss-combination': 'full-puzzle',
  generation:{candidateCount:6,allowCycles:false,requireCleanTargets:true}
 };
}
window.NL_GENERATOR_V3_CAMPAIGN={groups:GROUPS,profileIds:Array.from({length:50},(_,i)=>i+1),getProfile,unlockedAt};
})();