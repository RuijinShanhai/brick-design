import {spawnSync} from 'node:child_process';
import {readFileSync,readdirSync,existsSync,writeFileSync} from 'node:fs';
const result=spawnSync(process.execPath,['node_modules/vite/bin/vite.js','build','site','--outDir','../dist/site'],{stdio:'inherit'});
if(result.status!==0) process.exit(result.status??1);
// Conservatively retain notices for every installed lock package (including build tools).
// Missing optional platform packages are not installed or bundled on this host.
const lock=JSON.parse(readFileSync('package-lock.json','utf8'));
const notices=['# Brick static preview — third-party notices\nNo upstream component source is vendored. Bundled dependency licenses/notices follow.'];
const inventory=[];
for(const path of Object.keys(lock.packages).sort()) {
  if(!path.startsWith('node_modules/')||!existsSync(`${path}/package.json`)) continue;
  const p=JSON.parse(readFileSync(`${path}/package.json`,'utf8'));
  const files=readdirSync(path).filter(n=>/^(licen[cs]e|copying|notice)(\.|$)/i.test(n));
  inventory.push({name:p.name,version:p.version,license:p.license??'see notices',files});
  notices.push(`\n## ${p.name}@${p.version}\nDeclared license: ${JSON.stringify(p.license??'see package notices')}`);
  for(const file of files) notices.push(`\n### ${file}\n${readFileSync(`${path}/${file}`,'utf8')}`);
}
for(const name of ['react','react-dom','antd']) {
  const p=inventory.find(p=>p.name===name);if(!p||!p.files.length) throw Error(`missing core license ${name}`);
}
writeFileSync('dist/site/THIRD_PARTY_NOTICES.txt',notices.join('\n')+'\n');
writeFileSync('dist/site/dependency-licenses.json',JSON.stringify(inventory,null,2)+'\n');
console.log(`Retained notices for ${inventory.length} installed fixed-lock packages.`);
