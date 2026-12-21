/* No connection to a shop. A caller must supply a verified product record after the shop has authenticated the webhook. */
import {createHash} from 'node:crypto';
import {readFileSync as file} from 'node:fs';
import {check,gtin14,serial21}from'../packages/check/dist/index.mjs';
export const origin='https://app.battapi.eu';
export const platforms=['shopify','shopware','woocommerce','jtl'];
const must=(v,m='Invalid product')=>{if(!v)throw Error(m)};
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const isObject=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const unpack=v=>{if(typeof v==='string'&&v.length<6000)try{return JSON.parse(v)}catch{throw Error('Expected JSON product field')}return v};
export function sample(shop){
 must(platforms.includes(shop));
 return JSON.parse(file(new URL('./samples/'+shop+'.json',import.meta.url),'utf8'));
}
export function localDraft(payload){
 must(isObject(payload)&&payload.mode==='sample'&&Object.keys(payload).sort().join(',')==='mode,order,product,serial,shop','Expected a sample event with a product only');
 const {shop,order,serial,product:p}=payload;
 must(platforms.includes(shop)&&isObject(p)&&/^[A-Za-z0-9][A-Za-z0-9_-]{1,63}$/.test(order)&&typeof order==='string');
 serial21(serial);
 let sku,gtin,v;
 if(shop==='shopify'){
  const m=p.metafield;
  must(m?.namespace==='battapi'&&m.key==='draft'&&m.type==='json','Fetch the variant and its battapi.draft JSON metafield first');
  sku=p.sku;gtin=p.barcode;v=unpack(m.value)
 }else if(shop==='shopware'){
  sku=p.productNumber;gtin=p.ean;v=unpack(p.customFields?.battapi_draft)
 }else if(shop==='woocommerce'){
  const meta=k=>{const f=p.meta_data?.filter(x=>x.key===k);must(f?.length===1,'Expected a unique product meta field');return f[0].value};
  sku=p.sku;gtin=meta('_battapi_gtin');v=unpack(meta('_battapi_draft'))
 }else{
  sku=p.Artikelnummer;gtin=p.EAN;v=unpack(p.EigeneFelder?.BattAPI)
 }
 must(typeof sku==='string'&&/^[a-zA-Z0-9][A-Za-z0-9_.-]{0,59}$/.test(sku),'SKU');
 must(isObject(v)&&Object.keys(v).every(k=>['model','manufacturer','chemistry','category','nominalVoltage','capacityAh','energy','weight','country','bms','stationary','rechargeable','endProduct'].includes(k)),'Only whitelisted product fields are allowed');
 const result=check({...v,gtin:gtin14(gtin)});
 must(result.data.model&&result.data.category&&!result.issues.length&&['passport','light'].includes(result.mode),'Review the category, declared energy, model and units first');
 const data=result.data;
 const draft={sku,shop,order,serial,scope:result.mode,data,missing:result.missing.map(t=>t.n),trial:true,register:false,accept_overage:false,public:false};
 return {...draft,idempotency:'ba5-'+digest(draft).slice(0,40)};
}
export function serialCsv(rows){
 if(!rows.length)throw Error('No results');
 const k=['shop','sku','gtin','serial','label','product','deliveryNote'];
 return [k,...rows.map(v=>k.map(p=>{const x=v[p];must(typeof x==='string'&&!/^[=+@-]|[;"\r\n]/.test(x));return x}))].map(r=>r.join(';')).join('\r\n')+'\r\n'
}
export function outputs(d,p){
 const u=new URL(p.url);must(u.origin===origin&&!u.search&&!u.hash&&!u.username&&!u.password&&p.trial===true&&p.serial===d.serial&&u.pathname.endsWith('/01/'+d.data.gtin+'/21/'+d.serial)&&/^\/test\/[a-zA-Z0-9_-]+\/01\/\d{14}\/21\/[A-Za-z0-9_.-]+$/.test(u.pathname),'Unexpected QR destination');
 if(!/^[a-zA-Z0-9_-]+$/.test(p.uid))throw Error('Passport ID');
 // The product page links to a per-serial selector in a real shop. In this one-serial demo the three destinations agree.
 return {sku:d.sku,shop:d.shop,gtin:d.data.gtin,serial:d.serial,label:p.url,product:p.url,deliveryNote:p.url,qrPath:'/v1/passports/'+p.uid+'/qr?format=png',trial:true,temporary:true};
}
/** Restricted to the four exact bundled fictional requests. The client must be bound to the pilot. */
export async function pilot(payload,api){
 must(api.origin===origin,'Pilot origin required');
 const d=localDraft(payload);
 must(d.scope==='passport'&&digest(payload)===digest(sample(payload.shop)),'Only the exact bundled examples can be issued');
 const validated=await api.call('/v1/validate',d.data);
 must(!validated.errors.length&&validated.check.kind===d.scope,'Pilot and offline check disagree');
 const m=await api.call('/v1/models',{data:d.data});
 must(m.id&&m.version>=1&&m.data.model===d.data.model,'Check created model');
 const body={model_id:m.id,model_version:m.version,serials:[d.serial],trial:true,register:false,accept_overage:false,confirm_public:true};
 const issue=()=>api.call('/v1/passports/batch',body,'POST',d.idempotency);
 const b=await issue();
 must(b.count===1&&b.preview.length===1&&b.id,'Expected one test passport');
 return {output:outputs(d,b.preview[0]),model:m.id,batch:b.id,replay:issue,labels:b.labels}
}
