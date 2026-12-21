import test from 'node:test';
import {strict as a}from'node:assert';
import {readFileSync as file}from'node:fs';
import {spawnSync}from'node:child_process';
import Ajv2020 from 'ajv/dist/2020.js';
import {check,assess,applies,gtin14,serial21,issuerPattern,digitalLink,normalizeField,PROFILE}from'../dist/index.mjs';
const read=p=>JSON.parse(file(new URL('../'+p,import.meta.url),'utf8'));
const schema=read('dist/battery-passport.schema.json');
const meta=read('dist/datapoints.json');
const validator=new Ajv2020({strict:false,allErrors:true}).compile(schema);
test('The draft schema carries 71 positions and #72 separately',()=>{
 a.equal(meta.length,72);a.deepEqual(meta.map(item=>item.id),Array.from({length:72},(_,i)=>i+1));a.ok(meta.every(item=>item.fields.length>0&&item.fields.every(f=>f.en&&f.de)));a.ok(meta.at(-1).voluntary);a.equal(meta.filter(x=>x.voluntary).length,1);a.ok(PROFILE.includes('v5'));
 a.ok(!validator({}));a.ok(!validator({other:1}));a.ok(!validator({capacityAh:0}));a.ok(!validator({gtin:401}));a.ok(!validator({energy:'test'}))
});
test('Three fictional suppliers give equivalent data with units converted',()=>{
 const rows=['china','germany','europe'].map(v=>check(read('fixtures/'+v+'.json')));
 for(const r of rows){
  a.deepEqual(r.issues,[]);a.equal(r.estimateWh,4800);a.equal(r.mode,'passport');a.equal(r.entries.length,71);a.equal(r.readyForPublication,false);a.equal(r.data.weight,38.5);
  a.ok(validator(r.data),JSON.stringify(validator.errors));a.deepEqual({...r.data,manufacturer:null},{...rows[0].data,manufacturer:null});
  a.deepEqual(r.groups.deferred.map(v=>v.n),[17,18,19,20,21,22,23,45])
 }
});
test('Strictly above 2 kWh for industrial products. LMT and EVB without that threshold.',()=>{
 a.deepEqual(read('fixtures/boundaries.json').map(v=>check(v).mode),['light','passport','passport','component','passport','light','light']);
 a.equal(check({category:'IND',nominalVoltage:48,capacityAh:100}).mode,'unknown');
 a.equal(check({category:'LMT',endProduct:false}).mode,'component');
 a.equal(check({category:'LMT',voluntaryData:{a:1}}).voluntary.documented,true);
 for(const e of ['0','2000Wh/kg','-1 Wh',Infinity,{},null,'two'])a.equal(check({category:'IND',energy:e}).mode,'unknown');
 for(let i=1;i<=5000;i++)a.equal(check({category:'IND',energy:i+' Wh'}).mode,i>2000?'passport':'light')
});
test('Group applicability remains distinct from missing evidence',()=>{
 for(const category of ['IND','LMT','EVB'])for(const bms of ['yes','no',undefined])for(const stationary of ['yes','no',undefined])for(const used of ['yes','no'])for(const cyclic of ['yes','no'])for(const rechargeable of ['yes','no']){
  const r=assess({category,energy:3,bms,stationary,used,cyclic,rechargeable},{capacityAh:100,cycles:0});
  a.equal(r.entries.length,71);a.equal(new Set(Object.values(r.groups).flat().map(x=>x.n)).size,71);
  a.ok(r.missing.every(x=>x.group==='initial'&&!x.documented));a.equal(r.entries[67].documented,true);a.equal(r.entries[50].documented,true);
  a.ok(r.entries.every(x=>['legitimate_interest','authority','internal','public'].includes(x.role)));a.equal(r.readyForPublication,false)
 }
});
test('Conflicting evidence, impossible units, missing slots and ambiguous thousands do not get laundered into facts',()=>{
 for(const obj of [{energy:'2,500 Wh'},{energy:'2 kW'},{energy:'1 Wh/kg'},{energy:2.1,capacityAh:20,nominalVoltage:100},{energy:2,'Energy kWh':'4 kWh'},{minimalVoltage:58,maximumVoltage:40},{ratedCapacity:3,capacityAh:18}]){
  const r=check({category:'IND',...obj});a.equal(r.blocked,true,JSON.stringify(obj))
 }
 const a1=check({category:'IND',energy:'2001 Wh',Energie:'1 kWh',Nennenergie:'3 kWh'});a.equal(a1.data.energy,undefined);a.equal(a1.mode,'unknown');
 a.equal(check({category:'IND',Energie:2,nominalVoltage:50,capacityAh:40.1}).mode,'unknown');
 a.equal(check({energyWh:4000,capacitymAh:800,voltagemV:12000}).data.energy,4);
 for(const k of ['word','__proto__','constructor'])a.equal(normalizeField(k,'bogus'),undefined);
 a.equal(check(JSON.parse('{"model":"demo","__proto__":{"unsafe":true}}')).blocked,true);a.equal({}.unsafe,undefined);
 for(const bad of [{made:'2027-02-29'},{website:'javascript:abc'},{declaration:'https://foo@example.com'},{raw:['none','lithium']},{gtin:12345678},{manufacturer:'=HYPERLINK()'},{model:true},{stateOfChargeHistogram:{'constructor':{}}}])a.ok(check(bad).blocked,JSON.stringify(bad));
});
test('GTIN 14 digits, safe AI 21, issuer-supplied values',()=>{
 a.equal(gtin14('4012345678901'),'04012345678901');a.equal(digitalLink('https://id.example.invalid','04012345678901','TEST-12'),'https://id.example.invalid/01/04012345678901/21/TEST-12');
 for(const v of ['00000000','4012345678902',' 4012345678901','4012345678'])a.throws(()=>gtin14(v));
 for(const s of ['?x','../other','A/B','Z'.repeat(21),'','<svg>'])a.throws(()=>serial21(s));
 for(const s of ['http://example.invalid','https://foo.invalid/other','https://x@y.invalid'])a.throws(()=>digitalLink(s,'04012345678901','TEST'));
 a.equal(issuerPattern('ZZ','TEST','123').assigned,false);a.throws(()=>issuerPattern('','TEST','123'))
});
test('CLI is local, needs no account and never takes a token',()=>{
 for(const args of [[],['--cn'],['--de'],['--api-key'],['--tool'],['fixtures/boundaries.json'],['--schema'],['-']]){
  const p=spawnSync(process.execPath,['cli.mjs',...args],{encoding:'utf8',input:'{"category":"EVB"}'});
  a.equal(p.status,0,p.stderr+p.stdout.slice(0,500));a.ok(!p.stdout.includes('TRAIN-0001'));a.ok(!p.stdout.includes('Musterenergie'));
  if(args[0]==='--api-key')a.match(p.stdout,/^https:\/\/app\.battapi\.eu\/app\/keys/);
 }
 const rejected=spawnSync(process.execPath,['cli.mjs','--api-key','FOO'],{encoding:'utf8'});a.equal(rejected.status,1);a.ok(!rejected.stderr.includes('FOO'))
});
