import {assess,applies,PROFILE} from './assessment.ts';
import {asValue,categoryName,identify,normalizeKey,normalizeChoice} from './structured.ts';
import types from './shape.json' with {type:'json'};
import {serial21} from './identifiers.ts';
import type {BatteryDraft} from './draft.ts';
export type {BatteryDraft} from './draft.ts';
export type {Entry,Group,Scope,Normal} from './assessment.ts';
export {assess,applies,PROFILE,GUIDE_PDF,LAW,GUIDANCE,labelsOf,kwh} from './assessment.ts';
export {gtin14,serial21,issuerPattern,digitalLink} from './identifiers.ts';
export const sandbox={key:'https://app.battapi.eu/app/keys?lang=en',check:'https://app.battapi.eu/dateicheck?lang=en&src=sdk',pricing:'https://app.battapi.eu/preise?lang=en',docs:'https://battapi.eu/en/docs'} as const;
export type Field = keyof BatteryDraft;
export type Issue={field:string;reason:'unknown'|'invalid'|'conflict'|'energy_mismatch'|'voltage_order'|'ambiguous_number'|'cross_check'};
const alias=new Map<string,Field>();
function names(key:Field,items:string[]){for(const x of items)alias.set(normalizeKey(x),key)}
names('energy',['Energie','Nennenergie','Energieinhalt','Battery energy','Stored energy','Rated energy','Nominal energy','能量','标称能量','额定能量','电池能量','能量Wh','energyWh','Energie Wh']);
names('capacityAh',['Nennkapazität','Kapazität','capacitymAh','标称容量mAh','额定容量mAh','Nominal capacity','Rated capacity','标称容量','额定容量','电池容量','容量','Capacity mAh','capacity']);
names('nominalVoltage',['Nominal voltage','Rated voltage','Spannung','电池电压','电压','标称电压','额定电压','voltage','Nennspannung mV','Nominal voltage mV','voltagemV']);
names('weight',['Gewicht','Masse','Weight','重量','质量','重量g','Mass g']);names('chemistry',['Materialsystem','化学类型','化学体系','化学成分','Chemie']);
names('category',['Batterietyp','battery category','battery type','电池类型']);
names('serial',['serial','serial number','Seriennummer','序列号']);names('endProduct',['endProduct','Endprodukt','Fertigprodukt','成品']);names('cyclic',['cyclic','zyklisch','循环使用']);names('used',['used','gebraucht','已使用']);
const kinds=types as Record<string,(string|string[])[]>;
const get=(raw:string):Field|undefined=>{
 const key=alias.get(normalizeKey(raw))??identify(raw);
 return key as Field|undefined
};
function namedUnit(key:string,raw:string){
 const u=({energy:['kWh','Wh'],capacityAh:['mAh','Ah'],nominalVoltage:['mV','V'],weight:['kg','g']} as Record<string,string[]>)[key];
 if(!u)return;
 const compact=normalizeKey(raw);
 if(key==='energy'&&compact.endsWith('wh'))return compact.endsWith('kwh')?'kWh':'Wh';
 if(key==='capacityAh'&&compact.endsWith('mah'))return 'mAh';
 if(key==='nominalVoltage'&&compact.endsWith('mv'))return 'mV';
 const name=raw.trim().replace(/[\]\)）】]\s*$/,'');
 return u.find(x=>name.endsWith(x)&&(name.length===x.length||/[\W_0-9]/.test(name[name.length-x.length-1])||/[A-Z]/.test(x[0])&&x.length>1&&name.slice(0,-x.length).endsWith('energy')))
}
function jsonsafe(x:unknown,level=0):boolean{
 if(level>8)return false;
 if(x===null||typeof x==='boolean')return true;
 if(typeof x==='string')return x.length<=350&&!/[\x00-\x1f<>]/.test(x);
 if(typeof x==='number')return Number.isFinite(x);
 if(Array.isArray(x))return x.length<=512&&x.every(y=>jsonsafe(y,level+1));
 return typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length<=100&&Object.entries(x).every(([k,v])=>!['prototype','__proto__','constructor'].includes(k)&&k.length<90&&jsonsafe(v,level+1))
}
function primitive(k:Field,s:unknown,field:string){
 if(s===null||s===undefined)return;
 if(k==='serial'){try{return serial21(String(s))}catch{return}}
 if(k==='gtin'&&typeof s!=='string')return;
 if(['cyclic','used','endProduct'].includes(k)){
  const v=normalizeChoice(String(s));return (v==='yes'||v==='no')?v:undefined
 }
 if(k==='category'&&/^(cell|module|zelle|einzelzelle|电芯|单体电池)$/i.test(String(s).trim()))return 'CELL';
 if(k==='chemistry'&&/^(?:LFP|LiFePO4|磷酸铁锂|磷酸铁锂电池|lithium iron phosphate)$/i.test(String(s).normalize('NFKC').trim()))return 'lithiumIonLFP';
 const [t]=kinds[k];
 if(t==='json'){
  if(typeof s!=='object'||!Object.keys(s).length||!jsonsafe(s))return;
  return s
 }
 if(t==='document'||t==='url'){
  if(typeof s!=='string'||s.length>350||!/^https:\/\/[^/@\s]+\.[^/@\s]+(?:\/[^\s]*)?$/.test(s)||/[\u0000-\u001f<>\\]/.test(s))return;
  try{const u=new URL(s);return u.hostname.includes('.')&&!u.username&&!u.password?s:undefined}catch{return}
 }
 if(typeof s==='object'&&t!=='tags'||Array.isArray(s)&&s.some(x=>typeof x!=='string'))return;
 if(t==='email'&&String(s).length>254)return;
 if(t==='month'&&typeof s==='string'){
   const parts=s.match(/^(19\d\d|20\d\d)[-/.](\d\d?)[-/.](\d\d?)$/);
   if(parts&&new Date(Date.UTC(+parts[1],+parts[2]-1,+parts[3])).getUTCDate()!==+parts[3])return;
 }
 if(t==='number'){
  let v=String(s).trim().normalize('NFKC').replace(/毫安时$/,'mAh').replace(/安时$/,'Ah').replace(/千瓦时$/,'kWh').replace(/瓦时$/,'Wh').replace(/伏特?$/,'V').replace(/千克$/,'kg');
  const unit=namedUnit(k,field);
  if(unit&&/^\d+(?:[.,]\d+)?$/.test(v)&&field!==k)v+=' '+unit;
  v=v.replace(/(kwh|wh|mah|ah|mv|v|kg|g)$/i,m=>['kWh','Wh','mAh','Ah','mV','V','kg','g'].find(x=>x.toLowerCase()===m.toLowerCase())||m);
  const x=asValue(k,v);
  if(x===0&&['capacityAh','energy','weight','nominalVoltage'].includes(k))return;
  return x
 }
 if(typeof s==='boolean'&&t!=='select')return;
 const x=asValue(k,s);
 if(k==='raw'&&Array.isArray(x)&&x.includes('none')&&x.length!==1)return;
 return x
}
export function normalizeField(key:Field,raw:unknown):BatteryDraft[Field]|undefined{
 if(typeof key!=='string'||(!Object.hasOwn(kinds,key)&&!['serial','endProduct','used','cyclic'].includes(key)))return;
 return primitive(key,raw,key) as BatteryDraft[Field]|undefined
}
export function normalize(input:Record<string,unknown>){
 if(!input||typeof input!=='object'||Array.isArray(input)||![Object.prototype,null].includes(Object.getPrototypeOf(input))||Object.keys(input).length>250)throw new TypeError('Expected one JSON record with at most 250 keys');
 const target:Record<string,unknown>={},issues:Issue[]=[],conflicts=new Set<string>();
 const reject=(k:string,reason:Issue['reason'])=>issues.push({field:k.slice(0,95),reason});
 for(const [name,v]of Object.entries(input)){
  if(name.length>95||['__proto__','prototype','constructor'].includes(name)){reject('input','invalid');continue}
  const k=get(name);
  if(!k){reject(name,'unknown');continue}
  if(conflicts.has(k))continue;
  if(typeof v==='string'&&['capacityAh','nominalVoltage','energy','weight'].includes(k)&&/^\s*[1-9]\d{0,2}[.,]\d{3}\s*(?:Wh|g|mAh|mV)\s*$/.test(v)){reject(k,'ambiguous_number');continue}
  const x=primitive(k,v,name);
  if(x===undefined){reject(k,'invalid');continue}
  if(Object.hasOwn(target,k)&&JSON.stringify(target[k])!==JSON.stringify(x)){delete target[k];conflicts.add(k);reject(k,'conflict');continue}
  target[k]=x
 }
 const b=target as BatteryDraft;
 const estimateWh=b.nominalVoltage!==undefined&&b.capacityAh!==undefined?Number((b.nominalVoltage*b.capacityAh).toFixed(6)):undefined;
 if(estimateWh!==undefined&&b.energy!==undefined){
  if((b.energy>2)!==(estimateWh>2000)&&b.category==='IND'||Math.abs(estimateWh-1000*b.energy)>Math.max(.5,.025*estimateWh))reject('energy','energy_mismatch')
 }
 if(b.minimalVoltage!==undefined&&b.maximumVoltage!==undefined&&b.minimalVoltage>b.maximumVoltage||b.nominalVoltage!==undefined&&((b.minimalVoltage??0)>b.nominalVoltage||(b.maximumVoltage??Infinity)<b.nominalVoltage))reject('nominalVoltage','voltage_order');
 if(b.ratedCapacity&&b.capacityAh&&b.ratedCapacity!==b.capacityAh)reject('ratedCapacity','cross_check');
 return {data:b,issues,estimateWh}
}
/** Evidence presence is not a conformity judgement. Inferred energy never decides industrial scope. */
export function check(input:Record<string,unknown>){
 const parsed=normalize(input),b=parsed.data;
 const blocked=parsed.issues.some(x=>x.reason!=='unknown');
 const scopeConflict=parsed.issues.some(x=>x.reason!=='unknown'&&(['category','endProduct'].includes(x.field)||b.category==='IND'&&['energy','nominalVoltage','capacityAh'].includes(x.field)));
 const profile=assess(scopeConflict?{}:b,b as Record<string,unknown>);
 return {...parsed,...profile,blocked,readyForPublication:false as const,voluntary:{position:72,documented:!!b.voluntaryData},reviewRequired:true as const}
}
