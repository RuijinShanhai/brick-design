// Isolated, packed-package consumer. Product sources are never aliased or linked.
import {mkdirSync,copyFileSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
mkdirSync('artifacts',{recursive:true});
const packed=spawnSync('npm',['pack','--workspace','@shanhaife/brick-ui','--pack-destination','artifacts','--ignore-scripts','--json'],{encoding:'utf8'});
writeFileSync('artifacts/pack.json',packed.stdout??'');writeFileSync('artifacts/pack.stderr',packed.stderr??'');
console.log(JSON.stringify({argv:['npm','pack','--workspace','@shanhaife/brick-ui','--pack-destination','artifacts','--ignore-scripts','--json'],exit:packed.status}));
if(packed.status!==0) {console.error(packed.stderr);process.exit(packed.status??1);}
const pack=JSON.parse(packed.stdout)[0];
if(pack.filename!=='shanhaife-brick-ui-0.0.0-candidate.0.tgz') throw Error('unexpected package');
const cwd=resolve('artifacts/consumer');
mkdirSync(cwd,{recursive:true});
for(const file of ['consumer.tsx','consumer.test.tsx','tsconfig.json','vitest.config.ts']) copyFileSync(`tests/consumer/${file}`,`${cwd}/${file}`);
const original=JSON.parse(readFileSync('package.json','utf8'));
writeFileSync(`${cwd}/package.json`,JSON.stringify({name:'brick-packed-consumer',private:true,type:'module',scripts:{typecheck:'tsc -p tsconfig.json --noEmit',test:'vitest run'},dependencies:{'@shanhaife/brick-ui':`file:../${pack.filename}`,react:'19.3.1','react-dom':'19.3.1'},devDependencies:original.devDependencies},null,2));
for(const args of [['install','--offline','--ignore-scripts','--no-audit','--no-fund'],['run','typecheck'],['test']]) {
  const r=spawnSync('npm',args,{cwd,encoding:'utf8'});
  writeFileSync(`${cwd}/${args[0]}.stdout`,r.stdout??'');writeFileSync(`${cwd}/${args[0]}.stderr`,r.stderr??'');
  console.log(JSON.stringify({argv:['npm',...args],cwd,exit:r.status}));console.log(r.stdout);console.error(r.stderr);
  if(r.status!==0) process.exit(r.status??1);
}
const installed=JSON.parse(readFileSync(`${cwd}/node_modules/@shanhaife/brick-ui/package.json`,'utf8'));
if(installed.version!=='0.0.0-candidate.0') throw Error('wrong installed package');
console.log('Packed consumer passed (separate node_modules; no source alias).');
