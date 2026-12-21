/* BattAPI | Local catalogue review | MIT. CSV text only. No side effects or network I/O. */
export const LIMIT = 8 * 1024 * 1024;
const MAX_ROWS = 50000, MAX_COLUMNS = 400, MAX_CELLS = 1500000;
const names = {de:["Katalog","Bestand","Passdatei"],en:["Catalogue","Stock","Passport file"]};
function message(lang) {
  return (where, row, de, en) => {
    const file = (names[lang] || names.de)[where] || "";
    const pos = row ? " · " + (lang === "en" ? "row " : "Zeile ") + row : "";
    const error = new Error(file + pos + " — " + (lang === "en" ? en : de));
    error.file = where; error.row = row;
    throw error;
  };
}
export function decodeCSV(bytes, where = 0, lang = "de") {
  const fail = message(lang);
  if (!bytes || bytes.byteLength > LIMIT) fail(where,0,"Je Datei sind höchstens 8 MB möglich.","Each file may be up to 8 MB.");
  try { return new TextDecoder("utf-8",{fatal:true}).decode(bytes); }
  catch { fail(where,0,"CSV in UTF-8 speichern.","Save the CSV as UTF-8."); }
}
export function parseCells(raw, where=0, lang="en") {
  const fail = message(lang);
  if (typeof raw !== "string" || raw.length > LIMIT || new TextEncoder().encode(raw).length > LIMIT)
    fail(where,0,"Datei fehlt oder ist größer als 8 MB.","File missing or over 8 MB.");
  const text = raw.replace(/^\uFEFF/,"");
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\uFEFF\uFFFD]/.test(text))
    fail(where,0,"Die Datei enthält unlesbare Zeichen. UTF-8 verwenden.","Unreadable characters. Save as UTF-8.");
  const rows = [];
  let row=[], cell="", state=0, count=0;
  function invalid(){ fail(where,rows.length+1,"Anführungszeichen und Trennzeichen prüfen.","Check quotes and semicolons."); }
  function push() {
    if (++count > MAX_CELLS || row.length >= MAX_COLUMNS || cell.length > 200000)
      fail(where,rows.length+1,"Zu viele Spalten, Zellen oder zu lange Werte.","Too many columns, cells or an excessively long field.");
    row.push(cell); cell=""; state=0;
  }
  function end() {
    push();
    if (rows.length >= MAX_ROWS + 1) fail(where,0,"Maximal 50.000 Zeilen.","Up to 50,000 rows.");
    if (rows.length && row.length !== rows[0].length)
      fail(where,rows.length+1,"Spaltenzahl weicht von der Kopfzeile ab.","Column count differs from the header.");
    rows.push(row); row=[];
  }
  for (let i=0;i<text.length;i++) {
    const c=text[i];
    if (state===1) {
      if (c!=='"') cell+=c;
      else if (text[i+1]==='"') { cell+='"'; i++; }
      else state=2;
    } else if (c===";") push();
    else if (c==="\r" || c==="\n") {
      end();
      if(c==="\r" && text[i+1]==="\n") i++;
    } else if (state===2) invalid();
    else if(c==='"') {
      if(cell) invalid();
      state=1;
    } else cell+=c;
  }
  if(state===1) invalid();
  if(cell || row.length || state===2) end();
  if (rows.length<2 || (rows[0].length<2 && !(where===0 && rows[0][0].toLowerCase()==="ean"))) fail(where,0,"Kopfzeile und Daten mit Semikolon erwartet.","Expected a header and data separated by semicolons.");
  const headers=rows.shift();
  if(headers.some(v=>!v || v.trim()!==v || v.length>150 || /[\t\r\n]/.test(v) || /^[=+@-]/.test(v)))
    fail(where,1,"Leere oder ungültige Spaltennamen.","Empty or invalid header.");
  return {headers,rows};
}
function table(raw,where,lang){
  const fail=message(lang);
  const {headers,rows}=parseCells(raw,where,lang);
  const fields = headers.map(v=>v.toLowerCase());
  // Kaufland permits repeated attributes such as picture. Never flatten them into an object.
  const seen=new Set();
  for (const field of fields) {
    if(seen.has(field) && (where!==0 || ["ean","locale","gtin","serial"].includes(field)))
      fail(where,1,"Spalte ist mehrdeutig. Spaltennamen nur einmal verwenden.","Ambiguous column. Check the header for duplicate keys.");
    seen.add(field);
  }
  for (const key of [["ean"],["gtin","serial"],["gtin","serial","environment","battery_passport_url","battery_info_url"]][where])
    if (!fields.includes(key)) fail(where,1,"Spalte „"+key+"“ fehlt.","Missing column “"+key+"”.");
  const idx=Object.create(null);
  for(const key of seen) idx[key]=fields.indexOf(key);
  return {headers, rows, idx, get:(r,k)=>r[idx[k]]??""};
}
function gtin(raw,i,n,fail) {
  if(!/^(?:\d{8}|\d{12}|\d{13}|\d{14})$/.test(raw))
    fail(i,n,"EAN oder GTIN als Text ohne Leerzeichen führen.","Keep the EAN or GTIN as text without spaces.");
  const g=raw.padStart(14,"0");
  if(g==="00000000000000" || [...g].reduce((sum,c,j)=>sum+Number(c)*(j%2?1:3),0)%10)
    fail(i,n,"Die Prüfziffer der EAN oder GTIN stimmt nicht.","EAN or GTIN check digit failed.");
  return g;
}
function serial(raw,i,n,fail) {
  if(!raw) return "";
  if(!/^[a-zA-Z0-9!%&'()*+,\-.0-9:;<=>?_]{1,20}$/.test(raw) || raw==="." || raw==="..")
    fail(i,n,"Seriennummer als Text mit bis zu 20 GS1-Zeichen führen.","Use 1–20 supported GS1 characters for the serial.");
  return raw;
}
function link(text,env,g,raw,n,fail) {
  const reject=()=>fail(2,n,"BattAPI-Link, Umgebung, GTIN und Seriennummer passen nicht zusammen.","BattAPI URL, environment, GTIN and serial do not match.");
  if(text.length>1000 || !/^https:\/\/[a-z.]+\.eu\//.test(text) || /[\s\\?#]/.test(text)) reject();
  let u;
  try { u=new URL(text); } catch { reject(); }
  if(u.href!==text || u.username || u.password || u.port || u.search || u.hash) reject();
  const match=u.pathname.match(/^(.*?)\/01\/(\d{14})(?:\/21\/([^/]+))?$/);
  if(!match || g!==match[2]) reject();
  const [,prefix,,part]=match;
  const host=u.hostname;
  const trial=host==="battapi.eu" && /^\/(?:demo\/(?:de|en)\/[a-z0-9-]+|muster)$/.test(prefix)
    || ["battapi.eu","app.battapi.eu","portal.battapi.eu","cloud.battapi.eu"].includes(host) && /^\/test\/[A-Za-z0-9_-]{1,80}$/.test(prefix);
  const production=host==="cloud.battapi.eu" && prefix==="";
  if(env==="TEST" ? !trial : !production) reject();
  let unit;
  try { unit=part?decodeURIComponent(part):""; } catch { reject(); }
  if(!unit && part || (unit!==raw && !(/^[=+\-]/.test(unit) && raw==="'"+unit))) reject();
  return {unit:serial(unit,2,n,fail), scope:u.origin+prefix};
}
function safe(v) {
  let s=String(v);
  if(/^\s*[=+@\-＝＋＠－]/u.test(s) || /^[\t\r\n]/.test(s)) s="'"+s;
  return /[";\r\n]/.test(s) ? '"'+s.replaceAll('"','""')+'"' : s;
}
export function csv(rows) {
  return "\uFEFF"+rows.map(row=>row.map(safe).join(";")).join("\r\n")+"\r\n";
}
export function reconcile(catalogue, inventory, source, options={}) {
  const {lang="de",env="TEST"}=options;
  const fail=message(lang);
  if (!["TEST","LIVE"].includes(env)) fail(2,0,"TEST oder LIVE wählen.","Choose TEST or LIVE.");
  const cat=table(catalogue,0,lang), stock=table(inventory,1,lang), exp=table(source,2,lang);
  const products=new Map(), units=new Map(), uidSeen=new Set(), typeByGTIN=new Map();
  let scope="";
  cat.rows.forEach((v,i)=>{
    const g=gtin(cat.get(v,"ean"),0,i+2,fail);
    const locale=cat.get(v,"locale");
    if (locale && !/^[a-z]{2}-[A-Z]{2}$/.test(locale))
      fail(0,i+2,"Sprache prüfen, z. B. de-DE.","Check the locale, for example de-DE.");
    if(!products.has(g))products.set(g,new Map());
    const perLocale=products.get(g);
    if(perLocale.has(locale))fail(0,i+2,"EAN und Sprache kommen doppelt vor.","Duplicate EAN and locale.");
    perLocale.set(locale,{ean:cat.get(v,"ean"), locale, row:i+2, count:0});
  });
  exp.rows.forEach((v,i)=>{
    const n=i+2, f=k=>exp.get(v,k);
    if(f("environment")!==env)fail(2,n,"Erwartet wird eine reine "+env+"-Datei.","Expected a file containing only "+env+" rows.");
    const g=gtin(f("gtin"),2,n,fail),p=f("battery_passport_url"),a=f("battery_info_url");
    if(Boolean(p)===Boolean(a) || Boolean(p)!==Boolean(f("serial")))
      fail(2,n,"Genau ein Link je Zeile. Nur Einzelpässe haben Seriennummern.","Use exactly one link per row. Only individual passports have serial numbers.");
    const item=link(p||a,env,g,f("serial"),n,fail);
    if(scope && scope!==item.scope)fail(2,n,"Nur einen Arbeitsbereich je Prüfung verwenden.","Use a single workspace per review.");
    scope=item.scope;
    const k=g+"|"+item.unit;
    if(units.has(k) || (f("uid") && uidSeen.has(f("uid"))))
      fail(2,n,"Doppelter Pass für dieselbe Einheit oder UID.","Repeated unit or UID.");
    if(typeByGTIN.has(g) && typeByGTIN.get(g)!==Boolean(p))
      fail(2,n,"Einzelpass und QR-Light für dieselbe GTIN.","Mixed passport and QR Light for a single GTIN.");
    typeByGTIN.set(g,Boolean(p));
    if(f("uid"))uidSeen.add(f("uid"));
    units.set(k,{url:p||a, type:p?"passport":"qr-light", n});
  });
  const result=[], used=new Set();
  stock.rows.forEach((v,i)=>{
    const n=i+2, f=k=>stock.get(v,k);
    const g=gtin(f("gtin"),1,n,fail),unit=serial(f("serial"),1,n,fail);
    const map=products.get(g);
    if(!map)fail(1,n,"Keine passende EAN im Katalog.","No matching EAN in the catalogue.");
    if(!f("locale") && map.size!==1)fail(1,n,"Mehrere Sprachen. Im Bestand „locale“ ergänzen.","Multiple locales. Add “locale” to stock.");
    const product=f("locale") ? map.get(f("locale")) : map.values().next().value;
    if(!product)fail(1,n,"Diese Sprache fehlt für die EAN.","Locale missing for this EAN.");
    const k=g+"|"+unit;
    if(used.has(k))fail(1,n,"Diese Einheit steht bereits im Bestand.","Duplicate stock unit.");
    const item=units.get(k);
    if(!item)fail(1,n,"Kein passender Link. Seriennummer prüfen. Bei QR-Light bleibt sie leer.","No matching link. Check serial. Leave it empty for QR Light.");
    const bin=f("bin")||f("sku");
    if(bin.length>160 || /[\u0000-\u001F\u202A-\u202E\u2066-\u2069]/.test(bin))
      fail(1,n,"Lagerplatz oder SKU prüfen.","Check the bin or SKU.");
    used.add(k); product.count++;
    result.push({bin,ean:product.ean,locale:product.locale,gtin:g,serial:unit,url:item.url,type:item.type,productRow:product.row,stockRow:n,exportRow:item.n});
  });
  const references=["status","catalogue_row","stock_row","battapi_row","bin_or_sku","ean","locale","gtin","serial","link_type","battery_passport_url","battery_info_url","environment"];
  const status=env==="TEST"?"TEST - NICHT HOCHLADEN / DO NOT UPLOAD":"REVIEW ONLY - KEIN SHOP-IMPORT";
  const mapped=csv([references,...result.map(r=>[status,r.productRow,r.stockRow,r.exportRow,r.bin,r.ean,r.locale,r.gtin,r.serial,r.type,r.type==="passport"?r.url:"",r.type==="qr-light"?r.url:"",env])]);
  return {mapped,result,environment:env,catalogueRows:cat.rows.length,passports:result.filter(r=>r.serial).length,
    spare:units.size-used.size,unused:[...products.values()].reduce((a,v)=>a+[...v.values()].filter(r=>!r.count).length,0)};
}
