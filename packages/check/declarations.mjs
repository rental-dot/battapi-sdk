import fs from 'node:fs';
for(const f of fs.readdirSync('dist').filter(f=>f.endsWith('.d.ts'))){
 const p='dist/'+f;
 fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/(['"]\.\/[a-z]+)\.ts(['"])/g,'$1.js$2'))
}
