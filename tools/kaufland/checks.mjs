import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, writeFileSync, readdirSync, unlinkSync, rmdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { reconcile, decodeCSV, csv, LIMIT } from "./join.mjs";
const base=fileURLToPath(new URL(".",import.meta.url));
const files=["kaufland.csv","stock.csv","export-test.csv"].map(f=>join(base,"examples",f));
const [a,b,c]=files.map(f=>readFileSync(f,"utf8").replace(/\r\n/g,"\n"));
const t=a.trimEnd(),s=b.trimEnd(),p=c.trimEnd();
let groups=0;
function check(name,run){run();groups++;console.log("OK",name);}
function stop(x=a,y=b,z=c,o={}){assert.throws(()=>reconcile(x,y,z,o),e=>typeof e.file==="number");}
function rows(out){return out.mapped.trim().split("\r\n");}
check("correct units in stock order",()=>{
  const r=reconcile(a,b,c);
  assert.deepEqual(r.result.map(v=>v.exportRow),[4,2,3]);
  assert.equal(r.result[2].bin,"B-08");
  assert(r.result[2].url.endsWith("/VL-DEMO-002"));
  assert.equal(r.result[2].ean,"4012345678901");
  assert.equal(r.passports,3);
  assert.equal(rows(r).length,4);
  assert(!r.mapped.includes("https://example.org"));
  assert(r.mapped.includes("NICHT HOCHLADEN"));
});
check("EAN-only product index, explicit key headers",()=>{
  assert.equal(reconcile("ean\n4012345678901",b,c).passports,3);
  assert.equal(reconcile("EAN\n4012345678901",b,c).passports,3);
  stop("wrong\n4012345678901");
  stop("ean;"+"x".repeat(151)+"\n4012345678901;Y");
  stop("ean;ean\n4012345678901;4012345678901");
});
check("repeated media columns, quotes, semicolon, BOM, mixed CRLF",()=>{
  const input="\ufeff"+a.replace("Muster;",'""Muster""\r\n;');
  assert.equal(reconcile(input,b,c).result.length,3);
  assert.equal(reconcile(t,s,p).mapped,reconcile(a,b,c).mapped);
  assert.equal(reconcile(t.replace("de-DE","fr-FR"),b,c).result[0].locale,"fr-FR");
});
check("GTIN-8/12/13/14, no rounding",()=>{
  for(const x of ["96385074","036000291452","4012345678901","04012345678901"]){
    assert.equal(reconcile(t.replace("4012345678901",x),b.replaceAll("04012345678901",x),c.replaceAll("04012345678901",x.padStart(14,"0"))).result[0].gtin,x.padStart(14,"0"));
  }
  for(const x of ["4012345678902","0000000000000","4.012345E+12"," 4012345678901","1"]){stop(t.replace("4012345678901",x));}
});
check("locale disambiguation",()=>{
  const cat=t+"\n"+t.split("\n")[1].replace("de-DE","fr-FR");
  stop(cat);
  const stock=s.replace("serial","serial;locale").replace(/(VL-DEMO-\d+)/g,"$1;fr-FR");
  const x=reconcile(cat,stock,c);assert.equal(x.unused,1);assert.equal(x.result[0].locale,"fr-FR");
  stop(cat,stock.replace("fr-FR","nl-NL"));stop(t.replace("de-DE","en_US"));
  stop(t+"\n"+t.split("\n")[1]);stop(t.replace("picture;picture","ean;picture"));
});
check("model QR Light stays separate",()=>{
  const src=c.split("\n")[0]+"\n04012345678901;;QR1;;https://battapi.eu/demo/en/bike/01/04012345678901;TEST;";
  const stock="gtin;serial\n04012345678901;";
  const r=reconcile(a,stock,src);
  assert.equal(r.passports,0);assert.equal(r.result[0].type,"qr-light");
  assert.equal(r.result[0].serial,"");
  stop(a,b,src);stop(a,stock,src+"\n"+p.split("\n")[1]);
  stop(a,stock,src.replace("78901;TEST","78901/21/B;TEST"));
});
check("duplicates, missing rows, conflicting IDs",()=>{
  stop(t,s+"\n"+s.split("\n")[1]);stop(t,b,p+"\n"+p.split("\n")[1]);
  stop(t,s,c.replace("DEMO-VL-1","DEMO-VL-2"));stop(t,s,p.slice(0,p.lastIndexOf("\n")));
  stop(t,b.replace("VL-DEMO-002","VL-DEMO-111"));
  stop(t,b.replace("VL-DEMO-002","vl-demo-002"));
  stop(t,b.replace("VL-DEMO-002","VL DEMO 002"));
  stop(t,b.replace("VL-DEMO-002","VL/DEMO"));
  stop(t,b.replace("serial","serial;serial"));
  assert.equal(reconcile(t,s.slice(0,s.lastIndexOf("\n")),p).spare,1);
});
check("mismatched identifiers and links",()=>{
  for(const x of ["http://battapi.eu","https://other.invalid","https://evil@battapi.eu","https://battapi.eu:8888","https://battapi.eu/..","javascript:","https://battapi.eu.invalid","https://battapi.eu?url="])stop(a,b,p.replace("https://battapi.eu",x));
  for (const x of ["VL-DEMO-002","invalid","%ZZ","%2f","VL-DEMO-001?x=1","VL-DEMO-001#id","VL-DEMO-001/.."])stop(a,b,p.replace("21/VL-DEMO-001","21/"+x));
  stop(a,b,p.replace("/01/04012345678901/","/01/04012345678918/"));
  stop(a,b,p.replace(";;TEST;",";https://battapi.eu;TEST;"));
  stop(a,b,p.replace("demo/en/bike","test/B"));
  const app=p.replaceAll("battapi.eu/demo/en/bike","app.battapi.eu/test/w1");
  assert.equal(reconcile(a,b,app).passports,3);
  stop(a,b,app.replace("w1","w2"));stop(a,b,p.replace("environment","trial"));
});
check("environment is explicit",()=>{
  const src=p.replaceAll("battapi.eu/demo/en/bike","cloud.battapi.eu").replaceAll("TEST","LIVE");
  stop(t,b,src);stop(t,b,p,{env:"LIVE"});stop(t,b,src.replace("LIVE","TEST"),{env:"LIVE"});stop(t,b,p,{env:"bogus"});
  assert.equal(reconcile(t,b,src,{env:"LIVE"}).passports,3);
});
check("formula precautions and encoded serials",()=>{
  const r=reconcile(t,b.replace("B-08"," +SAMPLE(1)"),p);
  assert(r.mapped.includes("' +SAMPLE(1)"));
  const positive=reconcile(t,b.replace("VL-DEMO-002","+AB"),p.replace(";VL-DEMO-002;",";'+AB;").replace("21/VL-DEMO-002","21/%2BAB"));
  assert.equal(positive.result[2].serial,"+AB");assert(positive.mapped.includes(";'+AB;"));
  const special=reconcile(t,b.replace("VL-DEMO-002",'"VL;01"'),p.replace(";VL-DEMO-002;",';"VL;01";').replace("21/VL-DEMO-002","21/VL%3B01"));
  assert.equal(special.result[2].serial,"VL;01");
  assert(csv([["\t1","@user","＝a","a\"b"]]).includes("'@user"));
});
check("encoding, malformed quotes and hard limits",()=>{
  for(const z of ["",'"',a.replace("title","t\"itle"),t+';extra',a.replace("picture",""),a.replace("ean","=A1"),t+"\n\n",a.replace('Akku"','Akku"x'),a.replace("Muster","\0")])stop(z);
  stop(t.replace('title','title;'.repeat(410)));stop("a".repeat(LIMIT+1));
  assert.throws(()=>decodeCSV(new Uint8Array([0xC0,0xC0])));
  let e;try{reconcile("empty",s,p,{lang:"en"})}catch(err){e=err}assert(e.message.startsWith("Catalogue"));
});
check("large batch retains the original stock order and checks every serial",()=>{
  const units=Array.from({length:50000},(_,i)=>'S'+String(i).padStart(6,'0'));
  const exports="gtin;serial;environment;battery_passport_url;battery_info_url\n"+
    units.map(x=>"04012345678901;"+x+";TEST;https://app.battapi.eu/test/w1/01/04012345678901/21/"+x+";").join("\n");
  const stock="gtin;serial\n"+units.reverse().map(x=>"4012345678901;"+x).join("\n");
  const batch=reconcile(a,stock,exports);
  assert.equal(batch.passports,50000);
  assert.equal(batch.result[0].exportRow,50001);
  assert.equal(batch.result[49999].exportRow,2);
  assert.equal(batch.spare,0);
  stop(a,stock+"\n4012345678901;TOO-MANY",exports);
});
const dir=mkdtempSync(join(tmpdir(),"battapi-csv-")),out=join(dir,"review.csv");
function cli(script,argv,code=0){
  const res=spawnSync(process.execPath,[join(base,script),...argv],{encoding:"utf8",stdio:["ignore","pipe","pipe"],windowsHide:true,env:{...process.env,NODE_NO_WARNINGS:"1"}});
  assert.equal(res.status,code,res.stderr);
  if(!code)return JSON.parse(res.stdout);
  assert.equal(res.stdout,"");
}
try{
  check("CLI dry run writes nothing",()=>{
    const r=cli("cli.mjs",[...files,"--dry-run","--en"]);
    assert(r.dry_run && !r.new_file && r.rows===3 && r.transmitted===0);
    assert.deepEqual(readdirSync(dir),[]);
    if(Number(process.versions.node.split(".")[0])>=24)assert.equal(cli("marketplace-csv-export.ts",[...files,"--dry-run"]).rows,3);
  });
  check("CLI refuses mixed modes and output collisions",()=>{
    for (const flags of [["--out",out,"--dry-run"],["--unknown"],["--live","--out",out],["--out",files[0]],["--out","https://example.org/in.csv"]])cli("cli.mjs",[...files,...flags],2);
    assert.deepEqual(readdirSync(dir),[]);
    assert(cli("cli.mjs",[...files,"--out",out]).new_file);
    cli("cli.mjs",[...files,"--out",out],2);
    assert.equal(readFileSync(out,"utf8"),reconcile(a,b,c).mapped);
  });
}finally{
  if(readdirSync(dir).includes("review.csv"))unlinkSync(out);
  if(!readdirSync(dir).length)rmdirSync(dir);
}
console.log("Passed",groups,"groups.");
