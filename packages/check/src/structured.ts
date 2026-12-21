// Typed, explicit input names. Product text, evidence excerpts and publication fields stay separate.
import shape from './shape.json' with {type:'json'};
import names from './fields.json' with {type:'json'};
const types=shape as Record<string,(string|string[])[]>;
const fields=names as Record<string,(string|number)[]>;
export const normalizeKey=(s:string)=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\u3400-\u9fff]/g,'');
const aliases=new Map<string,string>();
function map(k:string,...labels:string[]){for(const v of labels)if(v)aliases.set(normalizeKey(v),k)}
for(const [k,f]of Object.entries(types)){
 const unit=String(f[1]),a=fields[k];
 map(k,k,unit?k+' '+unit:'');
 if(a)for(const label of [String(a[1]),String(a[2])]){
  map(k,label);if(unit)map(k,label+' '+unit)
 }
}
for(const [k,f]of Object.entries({
 model:['Model number','Model name','Modellnummer','Modellbezeichnung','SKU model','产品型号','型号','规格型号','电池型号','Model no'],
 category:['Battery type code','电池类别','类别','Kategorie'],
 manufacturer:['Manufacturer name','Herstellername','制造商','生产厂家','制造商名称','生产商'],
 country:['Country of manufacture','Fertigungsland','制造国'],city:['Manufacturing city','Fertigungsort','制造城市'],
 made:['Date of manufacture','Manufacture date','Herstellungsdatum','生产年月','生产日期'],
 address:['Manufacturer address','Herstelleranschrift','制造商地址'],batch:['Lot number','Batch number','Losnummer','Chargenkennzeichnung','批号'],
 capacityAh:['Rated capacity Ah','Nominal capacity (Ah)','Kapazität (Ah)','Nennkapazität (Ah)','额定容量Ah','标称容量Ah','容量Ah'],
 nominalVoltage:['Voltage V','Nennspannung','Nennspannung V','Spannung V','额定电压V','标称电压V','电压V'],
 minimalVoltage:['Min voltage V','Minimum voltage V','Minimalspannung V','最低电压V'],
 maximumVoltage:['Max voltage V','Maximum voltage V','Maximalspannung V','最高电压V'],
 energy:['Energy kWh','Nennenergie kWh','Energie kWh','额定能量kWh','能量kWh'],
 weight:['Gewicht kg','Mass kg','重量kg','质量kg'],
 chemistry:['Zellchemie','Battery chemistry','化学体系','化学成分','电池化学成分'],
 expectedLifetimeCycles:['Expected lifetime cycles','Cycle durability cycles','Erwartete Zyklenzahl','预期循环寿命'],
 cycles:['Number of cycles in use','Actual charge cycles','Absolvierte Zyklen','已循环次数'],
 batteryStatus:['Batteriestatus','电池状态'],collection:['Separates Sammelsymbol','Separate collection symbol','分类收集标志'],
 rechargeable:['Wiederaufladbar','Aufladbar','可充电'],stationary:['Stationärer Speicher','Stationary storage','固定式储能'],bms:['Batteriemanagementsystem','Battery management system','电池管理系统'],
 serial:['Serial','Serial number','S/N','Seriennummer','序列号'],gtin:['EAN','EAN13','GTIN-14','条码'],
})){map(k,...f)}
export const identify=(s:string)=>aliases.get(normalizeKey(s));
export const primary=['model','manufacturer','chemistry','nominalVoltage','capacityAh','energy','weight','gtin','serial','category'];
const settings=['stationary','bms','rechargeable'];
export const additional=(k:string)=>Object.hasOwn(types,k)&&!primary.includes(k)&&!settings.includes(k);
export const hint=(k:string)=>settings.includes(k);
export const unitFor=(k:string)=>Object.hasOwn(types,k)?String(types[k][1]):'';
export const canBeZero=(k:string)=>[17,20,21,22,23,24,33,34,36,37,52,54,56,57,58,61,62,63,64,65,68].includes(Number(fields[k]?.[0]))||k==='soh';
const categories:Record<string,string[]>={IND:['industrie','Industriebatterie','industrial','Industrial battery','工业电池'],LMT:['LV','Light means of transport','LV-Batterie','轻型交通工具电池'],EVB:['EV','Electric vehicle','Elektrofahrzeugbatterie','电动汽车电池'],SLI:['Starterbatterie','Starting lighting ignition','启动电池'],PORTABLE:['Gerätebatterie','Portable battery','便携式电池']};
export function categoryName(v:string){
 const key=normalizeKey(v);
 return Object.keys(categories).find(c=>[c,...categories[c]].some(n=>normalizeKey(n)===key))
}
export function normalizeChoice(v:string){return /^(?:ja|yes|y|true|1|是)$/i.test(v)?'yes':/^(?:nein|no|n|false|0|否)$/i.test(v)?'no':v}
function convert(v:number,src:string,target:string){
 if(src===target)return v;
 if(!src||!target)return;
 const families:[string,string,number][]=[['mΩ','Ω',.001],['mAh','Ah',.001],['mV','V',.001],['kW','W',1000],['Wh','kWh',.001],['g','kg',.001],['Jahre','Monate',12],['Monate','Jahre',1/12]];
 const f=families.find(([from,to])=>src===from&&to===target);
 return f?v*f[2]:undefined
}
export function asValue(k:string,raw:unknown):string|number|string[]|undefined {
 if(!Object.hasOwn(types,k)||raw==null||typeof raw==='object'&&!Array.isArray(raw))return;
 let v=String(raw).normalize('NFKC').trim();
 if(!v||v.length>350||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(v)||/^(?:[-–—]|unknown|n\.?a\.?|n\/a|unbekannt|null|undefined|tbd|offen|keine Angabe)$/i.test(v))return;
 const [kind,unit,values]=types[k], opts=values as string[];
 if(kind==='number'){
  const m=v.match(/^([+-]?\d{1,12}(?:[.,]\d{1,8})?)\s*(kWh|Wh|mAh|Ah|mV|V|kW|W|kg|g|mΩ|Ω|mOhm|Ohm|°C|C|%|%\/Jahr|%\/year|[Zz]yklen|[Cc]ycles?|[Mm]onths?|[Mm]onate?|[Yy]ears?|[Jj]ahre?)?$/);
  if(!m)return;
  const n=Number(m[1].replace(',','.')),u=String(unit),s=(m[2]||u).replace('Ohm','Ω').replace(/^(?:months?|monate?)$/i,'Monate').replace(/^(?:years?|jahre?)$/i,'Jahre').replace(/^(?:zyklen|cycles?)$/i,'Zyklen').replace('%/year','%/Jahr');
  const val=convert(n,s,u);
  if(val===undefined||!Number.isFinite(val)||Math.abs(val)>1e10||u==='°C'&&(val< -90||val>500)||u!=='°C'&&val<0||val===0&&!canBeZero(k)||u==='%'&&val>100&&k!=='internalResistanceIncrease'||['Monate','Zyklen'].includes(u)&&!Number.isInteger(val))return;
  return Number(val.toFixed(8))
 }
 if(k==='category')return categoryName(v);
 if(kind==='gtin')return /^(?:\d{8}|\d{12,14})$/.test(v)&&!/^0+$/.test(v)&&[...v].reverse().reduce((n,c,i)=>n+Number(c)*(i%2?3:1),0)%10===0?v.padStart(14,'0'):undefined;
 if(kind==='select'){
  if(opts.includes('yes'))v=normalizeChoice(v);
  return opts.find(opt=>opt.toLowerCase()===v.toLowerCase())
 }
 if(kind==='tags'){
  const chosen=v.split(/\s*[,|;，]\s*/).filter(Boolean).map(s=>s.trim());
  if(!chosen.length||chosen.some(s=>!opts.includes(s)))return;
  return [...new Set(chosen)]
 }
 if(kind==='email')return /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(v)?v:undefined;
 if(kind==='country')return /^[a-z]{2}$/i.test(v)?v.toUpperCase():undefined;
 if(kind==='month'){const m=v.match(/^(19\d\d|20\d\d)[-/.年](0?[1-9]|1[012])(?:月|[-/.](?:0?[1-9]|[12]\d|3[01]))?$/);return m?m[1]+'-'+m[2].padStart(2,'0'):undefined}
 if(kind==='url'){try{const u=new URL(v);return u.protocol==='https:'&&u.hostname.includes('.')&&!u.username&&!u.password?v:undefined}catch{return}}
 if(kind==='json'||kind==='document')return;
 if(/^[=+@<>]/.test(v)||v.length>145||/[<>]/.test(v))return;
 return v
}
export function explicit(line:string,table:boolean){
 const m=line.match(/^([^:=]{1,93})[:=]\s*(.{1,350})$/);
 if(!m)return;
 const k=identify(m[1]);
 if(!k||primary.includes(k)||!table&&!['minimalVoltage','maximumVoltage','batteryStatus','expectedLifetimeCycles','originalPowerCapability','powerLimit','expectedLifetimeYears','commercialWarrantyPeriod','made','batch','rechargeable','stationary','bms'].includes(k))return;
 const v=asValue(k,m[2]);if(v===undefined)return;
 return {key:k,value:Array.isArray(v)?v.join(','):v,unit:unitFor(k)};
}
