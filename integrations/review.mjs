// Read-only stock reconciliation. Four arguments at most. No HTTP, auth or order writes.
import { readFile, stat } from 'node:fs/promises';
import { review, reviewCsv, fields } from './erp.mjs';
import { decodeCSV, LIMIT } from '../tools/kaufland/join.mjs';
async function read(path){
  const info=await stat(path);
  if(!info.isFile()||info.size>LIMIT)throw Error('Use regular files up to 8 MiB');
  return decodeCSV(await readFile(path),0,'en');
}
async function run(){
  const args=process.argv.slice(2);
  const csv=args.at(-1)==='--csv';
  if(csv)args.pop();
  if(![1,3].includes(args.length)||!Object.hasOwn(fields,args[0]))
    throw Error('Usage: node integrations/review.mjs <xentral|plentyone|akeneo> [products stock] [--csv]');
  const [kind,p,s]=args;
  const sample=name=>new URL('samples/'+name,import.meta.url);
  const a=await read(p||sample(kind+(kind==='akeneo'?'.ndjson':'.csv')));
  const b=await read(s||sample('stock.csv'));
  const r=review(kind,a,b);
  if(csv)return process.stdout.write(reviewCsv(r));
  const result={preview:true,source:r.source,models:r.models.length,passportUnits:r.passportUnits,
    lightModels:r.lightModels,withoutStock:r.withoutStock,
    gaps:r.models.map(v=>({sku:v.sku,route:v.route,missing:v.open})),
    units:r.units,register:r.register,public:r.public,readyForPublication:r.readyForPublication};
  console.log(JSON.stringify(result,null,2));
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
