import fs from 'node:fs';
import { build } from 'esbuild';
const read=f=>JSON.parse(fs.readFileSync('src/'+f+'.json','utf8')),types=read('shape'),meta=read('fields');
fs.mkdirSync('dist',{recursive:true});
const save=(f,x)=>fs.writeFileSync('dist/'+f+'.json',JSON.stringify(x,null,2)+'\n');
const points=Array.from({length:72},(_,idx)=>({id:idx+1,fields:[],voluntary:idx===71}));
const props={};
const members=['/** Partial evidence only. No completeness or compliance assertion. */','export interface BatteryDraft {'];
const canZero=new Set([17,20,21,22,23,24,33,34,36,37,52,54,56,57,58,61,62,63,64,65,68]);
for (const [k,[type,unit,values]] of Object.entries({...types,serial:['text','',[]],cyclic:['select','',['yes','no']],used:['select','',['yes','no']],endProduct:['select','',['yes','no']]})){
 const [n,de,en,role]=meta[k]??(k==='voluntaryData'?[72,'Freiwillige Zusatzangaben','Voluntary information','internal']:k==='serial'?[7,'Seriennummer','Serial number','public']:[null,k,k,'scope']);
 if(n)points[n-1].fields.push({key:k,en,de,role,unit});
 let p={title:en,description:de,'x-battapi-position':n,'x-battapi-access':role,'x-unit':unit};
 let decl='string';
 switch(type){
 case 'number':
  p.type=['Monate','Zyklen'].includes(unit)?'integer':'number';
  if(unit==='°C'){p.minimum=-90;p.maximum=500}else if(canZero.has(n))p.minimum=0;else p.exclusiveMinimum=0;
  if(unit==='%'&&k!=='internalResistanceIncrease')p.maximum=100;
  decl='number';break;
 case 'select':
  p.type='string';p.enum=k==='category'?[...values,'CELL']:values;decl=p.enum.map(v=>JSON.stringify(v)).join(' | ');break;
 case 'tags':
  p.type='array';p.uniqueItems=true;p.minItems=1;p.maxItems=values.length;p.items={type:'string',enum:values};decl='Array<'+values.map(v=>JSON.stringify(v)).join(' | ')+'>';break;
 case 'json':
  p.anyOf=[{type:'object',minProperties:1,maxProperties:100},{type:'array',minItems:1,maxItems:512}];decl='Record<string, unknown> | unknown[]';break;
 default:
  p.type='string';p.minLength=1;p.maxLength=145;p.pattern='^(?!\\s*$)[^=+@<>\\u0000-\\u001f\\u007f][^<>\\u0000-\\u001f\\u007f]*$';
  if(type==='country')p.pattern='^[A-Z]{2}$';
  if(type==='email'){p.pattern='^[^\\s<>@]+@[^\\s<>@]+\\.[^\\s<>@]+$';p.maxLength=254}
  if(type==='month')p.pattern='^(19|20)[0-9]{2}-(0[1-9]|1[0-2])$';
  if(type==='url'||type==='document'){p.pattern='^https://[^/@\\s]+\\.[^/@\\s]+(?:/[^\\s]*)?$';p.maxLength=350}
  if(type==='gtin')p.pattern='^[0-9]{14}$';
  if(k==='serial'){p.pattern='^[A-Za-z0-9][A-Za-z0-9_.-]{0,19}$';p.maxLength=20}
 }
 members.push('  /** '+(n?'#'+n+' · ':'')+en+(unit?' · '+unit:'')+' */', '  '+k+'?: '+decl+';');
 props[k]=p;
}
if(points.some(p=>!p.fields.length))throw Error('Missing position');
const schema={$schema:'https://json-schema.org/draft/2020-12/schema',$id:'urn:battapi:eu:working-profile:5:draft',title:'BattAPI battery evidence draft · working profile 5',description:'Partial screening inputs. Joining this schema does not establish a legal passport. Normalise units first and check applicability separately.',type:'object',properties:props,additionalProperties:false,minProperties:1};
save('battery-passport.schema',schema);save('datapoints',points);
fs.writeFileSync('src/draft.ts',members.join('\n')+'\n}\n');
await build({entryPoints:['src/index.ts'],bundle:true,format:'esm',target:'es2022',platform:'neutral',outfile:'dist/index.mjs',legalComments:'inline',charset:'utf8'});
console.log(points.length+' positions including voluntary #72, '+Object.keys(props).length+' typed keys.');
