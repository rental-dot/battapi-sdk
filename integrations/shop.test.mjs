import {test}from'node:test';
import {strict as a}from'node:assert';
import {localDraft,sample,serialCsv,pilot,outputs,platforms,origin}from'./shop.mjs';
for(const shop of platforms)test(shop+' | sample to QR link, same request, missing source and mixed customer event',async()=>{
 const payload=sample(shop),d=localDraft(payload);a.equal(d.idempotency,localDraft(payload).idempotency);
 a.ok(d.missing.length&&d.scope==='passport'&&d.trial&&!d.register&&!d.public);
 for(const wrong of [{mode:'live'},{customer:'unexpected'},{product:{}},{serial:'../other'},{shop:'url'}])a.throws(()=>localDraft({...payload,...wrong}));
 const p={serial:d.serial,url:origin+'/test/muster/01/'+d.data.gtin+'/21/'+d.serial,uid:'EXAMPLE',trial:true};
 const out=outputs(d,p);a.ok(serialCsv([out]).includes('/21/'+d.serial));
 for (const q of [{trial:false},{url:'https://example.invalid'},{serial:'two'},{url:p.url+'?token=forbidden'},{uid:'../xyz'}])a.throws(()=>outputs(d,{...p,...q}));
 let calls=0;
 const api={origin,call:async(path,body,method,id)=>{
  calls++;
  if(path==='/v1/validate')return {errors:[],check:{kind:'passport'}};
  if(path==='/v1/models')return {id:'EXAMPLE',version:1,data:body.data};
  a.equal(path,'/v1/passports/batch');a.equal(method,'POST');a.equal(id,d.idempotency);a.equal(body.trial,true);a.equal(body.register,false);a.equal(body.accept_overage,false);
  return {id:'B01',count:1,preview:[p]}
 }};
 const verified=await pilot(payload,api);
 a.equal((await verified.replay()).id,'B01');a.equal(calls,4);
 await a.rejects(pilot({...payload,order:'ANOTHER'},api));await a.rejects(pilot(payload,{...api,origin:'https://example.invalid'}));a.equal(calls,4)
});
