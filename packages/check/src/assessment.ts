// Engineering review profile. Applicability is separate from evidence and customer confirmation.
import f from './fields.json' with {type:'json'};
export const PROFILE='EU · v5 · 23.12.2026';
export const GUIDE_PDF='https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=DigitalBatteriesPassport-datapointbycategory.pdf';
export const LAW='https://eur-lex.europa.eu/eli/reg/2023/1542/oj/';
export const GUIDANCE='https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en';
export type Scope={category?:string;energy?:string|number;rechargeable?:string;bms?:string;stationary?:string;cyclic?:string;used?:string;endProduct?:string};
export type Group='initial'|'conditional'|'operating'|'deferred'|'other'|'outside';
export type Entry={n:number;keys:string[];role:string;de:string;en:string;group:Group;documented:boolean;pending:string[]};
export type Normal='passport'|'light'|'component'|'unknown';
export function kwh(s:unknown){
 if(typeof s==='number')return Number.isFinite(s)&&s>0?s:undefined;
 if(typeof s!=='string')return;
 const m=s.trim().match(/^(\d{1,8}(?:[.,]\d{1,8})?)\s*(k?Wh)?$/i);
 if(!m)return;
 const n=Number(m[1].replace(',','.'))/(m[2]?.toLowerCase()==='wh'?1000:1);
 return n>0?n:undefined
}
export function applies(s:Scope):Normal{
 if(s.category==='CELL'||s.endProduct==='no')return 'component';
 if(s.category==='EVB'||s.category==='LMT')return 'passport';
 if(s.category==='PORTABLE'||s.category==='SLI')return 'light';
 if(s.category!=='IND')return 'unknown';
 const energy=kwh(s.energy);return energy===undefined?'unknown':energy>2?'passport':'light'
}
const mustHave=['manufacturer','address','model','category','chemistry','collection','labelInfo','declaration','disposal'];
const all=Object.entries(f);
function conditions(n:number,s:Scope):Group{
 if([17,18,19,20,21,22,23,45].includes(n))return 'deferred';
 if([5,16,25,40].includes(n))return 'other';
 if([13,35,42].includes(n))return 'conditional';
 if(n===33&&s.category!=='EVB'||n===61&&s.category!=='EVB')return 'outside';
 if(n>=62&&n<=66){
  if(s.category==='EVB'||s.bms==='no'||s.category==='IND'&&s.stationary==='no')return 'outside';
  if(s.bms!=='yes'||s.category==='IND'&&s.stationary!=='yes')return 'conditional';
  return 'operating'
 }
 if(n>=68&&n<=71)return 'operating';
 if(s.category==='IND'&&[31,32,36,37,39].includes(n))return s.cyclic==='no'&&[31,32,39].includes(n)?'outside':'conditional';
 if(s.category==='IND'&&n>=51&&n<=60){
  if(s.rechargeable==='no'||n===59&&s.cyclic==='no')return 'outside';
  if(s.rechargeable!=='yes'||n===59&&s.cyclic!=='yes')return 'conditional'
 }
 if(n===51)return 'other';
 if([57,58].includes(n))return 'conditional';
 if(n===61)return s.used==='yes'?'initial':'operating';
 return 'initial'
}
function present(k:string,v:unknown){
 if(v==null||v===''||v===false||Array.isArray(v)&&v.length===0||typeof v==='string'&&(!v.trim()||/^(?:-|n\/?a|unknown|unbekannt)$/i.test(v.trim())))return false;
 if(k==='collection'&&v==='no')return false;
 if(['capacityAh','energy','weight','nominalVoltage','minimalVoltage','maximumVoltage'].includes(k))return kwh(v)!==undefined;
 return true
}
export function assess(scope:Scope,input:Record<string,unknown>={}){
 const mode=applies(scope),fields={...input,category:scope.category}as Record<string,unknown>;
 const entries:Entry[]=[];
 const groups:Record<Group,Entry[]>={initial:[],conditional:[],operating:[],deferred:[],other:[],outside:[]};
 if(mode==='passport'){
  for(let n=1;n<=71;n++){
   const rows=all.filter(([,a])=>a[0]===n),ks=rows.map(([k])=>k).filter(k=>!(n===7&&k==='batch'||n===12&&k==='otherChemistry'&&fields.chemistry!=='otherChemistry'));
   const labels=rows.filter(([k])=>ks.includes(k)).map(([,v])=>v),group=conditions(n,scope);
   const any=(a:string[])=>a.some(k=>present(k,fields[k]));
   const pending=n===51&&any(['capacityAh'])||n===7&&any(['model','batch','serial'])||n===5&&any(['website','email'])?[]:ks.filter(k=>!present(k,fields[k]));
   const entry={n,role:String(labels[0][3]),keys:ks,de:labels.map(a=>String(a[1])).join(' / '),en:labels.map(a=>String(a[2])).join(' / '),group,documented:!pending.length,pending};
   entries.push(entry);groups[group].push(entry)
  }
 }
 const missing=groups.initial.filter(x=>!x.documented),links=mode==='light'?mustHave.filter(k=>!present(k,fields[k])):[];
 return {profile:PROFILE,mode,groups,entries,links,missing,readyForPublication:false as const}
}
export const labelsOf=(k:string,en=false)=>{const a=all.find(([name])=>name===k)?.[1];return a?String(a[en?2:1]):({labelInfo:en?'Labelling information':'Kennzeichnungsangaben'}as Record<string,string>)[k]||k};
