/* Independent export adapters. Only local records. No shop writes, network or credentials. */
import { check, gtin14, serial21 } from '../packages/check/dist/index.mjs';
import { parseCells, csv } from '../tools/kaufland/join.mjs';

const common=['sku','gtin','model','manufacturer','category','nominalVoltage','capacityAh','energy','chemistry'];
export const fields=Object.freeze({
  xentral:['Artikelnummer','EAN','Modell','Hersteller','Batteriekategorie','Nennspannung_V','Kapazitaet_Ah','Energie_Wh','Chemie'],
  plentyone:['variation_number','gtin','model','maker','category','voltage_v','capacity_ah','energy_wh','chemistry'],
  akeneo:['sku','ean','battery_model','maker','battery_category','battery_voltage_v','battery_capacity_ah','battery_energy_wh','battery_chemistry']
});
for (const keys of Object.values(fields)) Object.freeze(keys);
function requireValue(ok,why){if(!ok)throw new Error(why)}
const safeId=(v,name)=>{
  requireValue(typeof v==='string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,62}$/.test(v),name+' must be a non-empty text identifier');
  return v;
};
function value(v,name){
  requireValue(typeof v==='string'&&v.length>0&&v.length<=120&&v.trim()===v&&!/^[=+＠@＝－＋-]|[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(v),name+' is missing or unsafe');
  return v;
}
function amount(v,suffix){
  requireValue(['number','string'].includes(typeof v),'Missing '+suffix);
  const x=String(v);
  requireValue(/^(?:0|[1-9]\d{0,7})(?:[.,]\d{1,6})?$/.test(x),'Use an ungrouped decimal for '+suffix);
  requireValue(!/^[1-9]\d{0,2}[.,]\d{3}$/.test(x),'Ambiguous separator. Use an integer or trim trailing zeros for '+suffix);
  return x.replace(',','.')+' '+suffix;
}
function sheet(text,keys,which=0){
  const {headers,rows}=parseCells(text,which,'en');
  const indices=keys.map(k=>headers.indexOf(k));
  requireValue(headers.length===keys.length&&indices.every(i=>i>=0),'Use exactly these columns once each: '+keys.join(', '));
  return rows.map(values=>indices.map(i=>values[i]));
}
function isRecord(v){return v!==null&&typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype}
function akeneo(text,{locale=null,scope=null}){
  // Use one complete product per line. Explicit locale and scope match only localized / scoped values.
  requireValue(typeof text==='string'&&text.length<=8*1024*1024,'Expected a small NDJSON export');
  const lines=text.replace(/^\uFEFF/,'').replace(/\r?\n$/,'').split(/\r?\n/);
  requireValue(lines.length>0&&lines.length<=1000,'Check product count');
  return lines.map((line,i)=>{
    const row='Product '+(i+1);
    let obj;
    try{obj=JSON.parse(line)}catch{throw Error(row+' is not valid JSON')}
    requireValue(isRecord(obj)&&isRecord(obj.values),row+' is missing its values');
    if(Object.hasOwn(obj,'enabled'))requireValue(obj.enabled===true,row+' is disabled');
    return fields.akeneo.map(name=>{
      const all=Object.hasOwn(obj.values,name)&&obj.values[name];
      requireValue(Array.isArray(all)&&all.length>0&&all.every(x=>isRecord(x)&&Object.hasOwn(x,'scope')&&Object.hasOwn(x,'locale')&&Object.hasOwn(x,'data')),row+' missing '+name);
      const local=all.some(x=>x.locale!==null),scoped=all.some(x=>x.scope!==null);
      requireValue((!local||locale!==null&&all.every(x=>typeof x.locale==='string'))&&(!scoped||scope!==null&&all.every(x=>typeof x.scope==='string')),row+' choose locale/channel for '+name);
      const selected=all.filter(x=>x.locale===(local?locale:null)&&x.scope===(scoped?scope:null));
      requireValue(selected.length===1,row+' missing or ambiguous '+name);
      return selected[0].data;
    });
  });
}
function model(row){
  const [sku,gtin,label,maker,kind,V,Ah,Wh,chemistry]=row;
  const item=safeId(sku,'SKU'),code=gtin14(gtin);
  const data={gtin:code,model:value(label,'Model'),manufacturer:value(maker,'Manufacturer'),
    category:value(kind,'Category'),nominalVoltage:amount(V,'V'),capacityAh:amount(Ah,'Ah'),
    energy:amount(Wh,'Wh'),chemistry:value(chemistry,'Chemistry')};
  const r=check(data);
  requireValue(!r.blocked&&!r.issues.length&&['passport','light'].includes(r.mode)&&common.slice(1).every(k=>Object.hasOwn(r.data,k)),
    'Review category, units and declared energy for '+item+(r.issues.length?' ('+r.issues.map(t=>t.field).join(', ')+')':''));
  return {sku:item,data:r.data,route:r.mode,open:r.mode==='light'?r.links:r.missing.map(t=>t.n)};
}
export function review(source,products,stock,options={}){
  requireValue(Object.hasOwn(fields,source),'Unsupported source');
  const records=source==='akeneo'?akeneo(products,options):sheet(products,fields[source]);
  requireValue(records.length>=1&&records.length<=1000,'Use 1 to 1000 products');
  const bySku=new Map(), codes=new Set();
  for(const [i,row] of records.entries()){
    let m;
    try{m=model(row)}catch(e){throw Error('Product '+(i+1)+': '+e.message)}
    requireValue(!bySku.has(m.sku)&&!codes.has(m.data.gtin),'Conflicting SKU or GTIN at product '+(i+1));
    bySku.set(m.sku,m);codes.add(m.data.gtin);
  }
  const seen=new Set(), counted=new Set();
  const units=sheet(stock,['bin','sku','serial'],1).map(([bin,sku,no],i)=>{
    const loc=safeId(bin,'Bin'),m=bySku.get(sku);
    requireValue(m,'Unknown SKU in stock row '+(i+2));
    const serial=serial21(no),id=m.data.gtin+'#'+serial;
    requireValue(!seen.has(id),'Duplicate GTIN and serial in stock row '+(i+2));
    seen.add(id);counted.add(sku);
    return {bin:loc,sku,gtin:m.data.gtin,serial,route:m.route};
  });
  const models=[...bySku.values()];
  return {source,models,units,withoutStock:models.filter(m=>!counted.has(m.sku)).map(m=>m.sku),
    passportUnits:units.filter(u=>u.route==='passport').length,
    lightModels:models.filter(m=>counted.has(m.sku)&&m.route==='light').length,
    register:false,public:false,readyForPublication:false};
}
export function reviewCsv(result){
  return csv([['bin','sku','gtin','serial','preview','status'],...result.units.map(u=>[u.bin,u.sku,u.gtin,u.serial,u.route,'REVIEW_ONLY'])]);
}
