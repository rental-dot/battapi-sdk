#!/usr/bin/env node
import { readFile, lstat, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { reconcile, decodeCSV, LIMIT } from "./join.mjs";
const args=process.argv.slice(2);
const lang=args.includes("--en")?"en":"de", t=(a,b)=>lang==="en"?b:a;
const usage="node cli.mjs catalog.csv stock.csv export.csv (--dry-run | --out result.csv) [--live] [--en]";
function enforce(condition,a,b){ if(!condition) throw new Error(t(a,b)); }
function local(file) {
  enforce(typeof file==="string" && !/^(?:[/\\]{2}|.*:\/\/|[.-]{2}[/\\]{2})/.test(file)
    && !/^[/\\]{2}/.test(resolve(file)) && extname(file).toLowerCase()===".csv",
    "Nur lokale CSV-Dateien auswählen.","Select local CSV files only.");
  return resolve(file);
}
async function main(){
  if(!args.length || args[0]==="--help"){ console.log(usage); return; }
  const inputs=args.slice(0,3), flags=args.slice(3);
  const known=["--dry-run","--live","--en","--out"];
  let out;
  if(flags.includes("--out")){
    const at=flags.indexOf("--out");
    out=local(flags[at+1]);
    flags.splice(at,2);
  }
  enforce(inputs.length===3 && new Set(flags).size===flags.length && !flags.includes("--out")
    && flags.every(key=>known.includes(key)) && (Boolean(out)!==flags.includes("--dry-run")),usage,usage);
  const paths=inputs.map(local);
  enforce(new Set(paths).size===3 && !paths.includes(out),"Getrennte Dateien verwenden.","Use separate files.");
  const texts=[];
  for(const [i,p]of paths.entries()){
    const s=await lstat(p);
    enforce(s.isFile() && !s.isSymbolicLink() && s.size<=LIMIT,"Lokale Datei bis 8 MB erwartet.","Expected a local file up to 8 MB.");
    texts.push(decodeCSV(await readFile(p),i,lang));
  }
  const r=reconcile(...texts,{env:flags.includes("--live")?"LIVE":"TEST",lang});
  if(out)await writeFile(out,r.mapped,{flag:"wx",mode:0o600});
  console.log(JSON.stringify({environment:r.environment,rows:r.result.length,passport:r.passports,qr_light:r.result.length-r.passports,
      other_links:r.spare,other_catalogue_rows:r.unused,dry_run:!out,new_file:!!out,transmitted:0}));
}
main().catch(e=>{
  const errors={EEXIST:t("Ausgabedatei existiert bereits.","Output file already exists."),ENOENT:t("Datei oder Ordner fehlt.","File or folder missing.")};
  console.error(e.code ? errors[e.code]||t("Datei konnte nicht verarbeitet werden.","Could not process file.") : e.message);
  process.exitCode=2;
});
