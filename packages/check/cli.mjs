#!/usr/bin/env node
import {readFile,stat}from'node:fs/promises';
import {check,sandbox,PROFILE}from'./dist/index.mjs';
const a=process.argv.slice(2);
async function run(){
 if(a.length>1)throw Error('Use exactly one option or JSON file. Never pass an API key to this CLI.');
 const k=a[0]||'--demo';
 if(k==='--help'||k==='-h')return 'battapi-check [--demo|--cn|--de|--api-key|--tool|--schema|model.json|-]\nReads one JSON object or up to 1000 objects. Local only. No account required.';
 if(k==='--api-key')return sandbox.key+'\nUse fictional data with the hosted sandbox. Never post credentials here or include the key in your source code.';
 if(k==='--tool')return sandbox.check;
 if(k==='--schema')return (await readFile(new URL('dist/battery-passport.schema.json',import.meta.url),'utf8')).trim();
 let raw='',limit=2_000_000;
 if(['--demo','--de','--cn'].includes(k))raw=await readFile(new URL('fixtures/'+({'--demo':'europe','--de':'germany','--cn':'china'}[k])+'.json',import.meta.url),'utf8');
 else if(k==='-'){process.stdin.setEncoding('utf8');for await(const s of process.stdin){raw+=s;if(raw.length>limit)throw Error('Max 2 MB')}}
 else{
  if(!/\.json$/i.test(k)||/^(?:-|https?:|[\\/]{2})/i.test(k))throw Error('Choose a local .json file or --help');
  const st=await stat(k);if(!st.isFile()||st.size>limit)throw Error('Max 2 MB');
  raw=await readFile(k,'utf8')
 }
 if(Buffer.byteLength(raw)>limit)throw Error('Max 2 MB');
 let input;try{input=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('Invalid JSON. Check the original locally.')}
 const records=Array.isArray(input)?input:[input];
 if(!records.length||records.length>1000)throw Error('Expected 1–1000 records');
 const results=records.map((input,i)=>{
  const x=check(input);
  if(x.blocked||x.mode==='unknown'||!Object.keys(x.data).length)process.exitCode=2;
  return {row:i+1,mode:x.mode,reviewRequired:true,blocked:x.blocked,issues:x.issues,estimateWh:x.estimateWh,normalizedKeys:Object.keys(x.data),initialMissing:x.missing.map(v=>v.n),conditional:x.groups.conditional.map(v=>v.n),operating:x.groups.operating.map(v=>v.n),deferred:x.groups.deferred.map(v=>v.n),qrOnlyGaps:x.links,voluntary:x.voluntary,readyForPublication:false};
 });
 return JSON.stringify({profile:PROFILE,results,tools:{localReview:sandbox.check,sandboxKey:sandbox.key}},null,2)
}
try{console.log(await run())}catch(e){console.error(e.code?'File is unavailable locally.':e.message);process.exitCode=1}
