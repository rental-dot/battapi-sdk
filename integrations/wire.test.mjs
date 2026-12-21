import {readFileSync as file}from'node:fs';
import {test}from'node:test';
import {strict as a}from'node:assert';
import {runInNewContext}from'node:vm';
import {check}from'../packages/check/dist/index.mjs';
const read=f=>JSON.parse(file(new URL('./'+f+'.json',import.meta.url),'utf8'));
const examples=read('examples'),make=read('make.blueprint'),n8n=read('n8n.workflow'),postman=read('BattAPI.postman_collection'),api=read('marketplace.openapi'),schema=read('webhook.schema');
const run=(node,input)=>JSON.parse(JSON.stringify(runInNewContext('(()=>{'+node.parameters.jsCode+'})()',{$input:{first:()=>({json:input})}},{timeout:200,contextCodeGeneration:{strings:false,wasm:false}})))[0].json;
const stringify=v=>JSON.stringify(v);
const unquote=v=>JSON.parse(v);
function makeMap(input){
 const f=make.flow[1];
 if(!f.filter.conditions.some(set=>set.every(g=>g.a==='{{1.sample}}'&&g.o==='text:equal'&&input.sample===g.b)))throw Error('sample rejected');
 const b=f.mapper.data.replace(/\{\{switch\(1\.sample; "bike"; (.*?); "limit"; (.*?); (.*?)\)\}\}/g,(_,x,y,z)=>unquote(input.sample==='bike'?x:input.sample==='limit'?y:z));
 return JSON.parse(b)
}
test('Both workflow templates are unbound to any account and have no message, payment, upload or registration nodes',()=>{
 a.equal(n8n.active,false);a.equal(n8n.nodes.length,4);a.equal(n8n.nodes[0].parameters.authentication,'headerAuth');a.equal(n8n.nodes[0].parameters.responseMode,'lastNode');
 a.equal(make.flow.length,3);a.equal(make.flow[0].parameters.hook,null);
 for(const u of [make.flow[1].mapper.url,n8n.nodes[2].parameters.url])a.equal(u,'https://app.battapi.eu/v1/validate');
 a.ok(!/credentials|Bearer |password|api_token|sk_live_|gclid|cid=|sendEmail|checkout|passports\/batch|\.pdf/i.test(stringify([make,n8n])));
 for(const k of Object.keys(examples)){
  const input={sample:k};
  a.deepEqual(run(n8n.nodes[1],{body:input}),examples[k]);
  a.deepEqual(makeMap(input),examples[k]);a.deepEqual(makeMap({...input,ignore:'unsafe'}),examples[k]);
  a.equal(run(n8n.nodes[3],{errors:[],check:{kind:k==='limit'?'light':'passport',answered:6,total:71}}).registered,false)
 }
 for(const v of ['__proto__','constructor','paid','other','"inject"','../v1/users',null,{}]){
  a.throws(()=>run(n8n.nodes[1],{body:{sample:v}}));a.throws(()=>makeMap({sample:v}))
 }
 a.throws(()=>run(n8n.nodes[1],{body:{sample:'bike',name:'anything'}}));
});
test('HTTP examples, Postman and marketplace contract agree on all three cases',()=>{
 a.deepEqual(schema.properties.sample.enum,Object.keys(examples));
 for(const [k,v]of Object.entries(examples)){
  const contract=api.paths['/v1/validate'].post.requestBody.content['application/json'];
  a.deepEqual(v,contract.examples[k].value);
  a.deepEqual(JSON.parse(postman.item.find(o=>o.name==='POST · '+k).request.body.raw),v);
  const local=check(v);
  a.equal(local.mode,k==='limit'?'light':'passport');a.equal(local.blocked,false)
 }
 a.equal(postman.item.length,7);
 for(const {request:r} of postman.item){
  a.equal(r.url,'https://app.battapi.eu/v1/validate');a.equal(r.method,'POST');
  a.equal(check(JSON.parse(r.body.raw)).blocked,false)
 }
 const fixed=api.paths['/v1/validate'].post; a.deepEqual(fixed.security,[]);a.equal(api.servers.length,1);a.equal(api.servers[0].url,'https://app.battapi.eu')
});
