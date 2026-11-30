// Isolated, packed-package consumer. Product sources are never aliased or linked.
// Locked replacement entry. Legacy dynamic installation below is unreachable.
// Keep historical assertions/implementation visible; never fall through to install.
const fixtureLock = JSON.parse(readFileSync('tests/consumer/package-lock.json','utf8'));
if (!fixtureLock.packages['node_modules/@shanhaife/brick-ui']?.integrity) throw Error('consumer tar integrity missing');
for (const [entry, metadata] of Object.entries(fixtureLock.packages)) {
  if (!entry.startsWith('node_modules/')) continue;
  if (entry === 'node_modules/@shanhaife/brick-ui') {
    if (metadata.resolved !== 'file:shanhaife-brick-ui-0.0.0-candidate.0.tgz') throw Error('consumer tar source drift');
  } else if (!metadata.resolved?.startsWith('https://registry.npmjs.org/') || !metadata.integrity) throw Error('consumer dependency source drift');
}
for (const [directory, args] of [
  ['.', ['pack','--workspace','@shanhaife/brick-ui','--pack-destination','tests/consumer','--ignore-scripts','--json']],
  ['tests/consumer', ['ci','--ignore-scripts','--no-audit','--no-fund']],
  ['tests/consumer', ['run','typecheck']],
  ['tests/consumer', ['test']],
]) {
  const packing = args[0] === 'pack';
  const execution = spawnSync('npm',args,{cwd:resolve(directory),...(packing?{encoding:'utf8'}:{stdio:'inherit'})});
  if (execution.status !== 0) process.exit(execution.status ?? 1);
  if (packing) {
    const modes = spawnSync('python3',['-I','-B','-S','tests/pack-modes.test.py'],{stdio:'inherit'});
    if (modes.status !== 0) process.exit(modes.status ?? 1);
    const actual = JSON.parse(execution.stdout)[0];
    console.log(JSON.stringify(actual));
    const normalized = spawnSync('python3',['-I','-B','-S','scripts/normalize-pack.py'],{stdio:'inherit'});
    if (normalized.status !== 0) process.exit(normalized.status ?? 1);
    const integrity = 'sha512-' + createHash('sha512').update(readFileSync('tests/consumer/shanhaife-brick-ui-0.0.0-candidate.0.tgz')).digest('base64');
    console.log(JSON.stringify({canonicalPackIntegrity:integrity,policy:'ordinary members 0644, fixed metadata; generated npm tar only'}));
    if (integrity !== fixtureLock.packages['node_modules/@shanhaife/brick-ui'].integrity) throw Error('packed source SRI differs from consumer lock; do not test cached old tar');
  }
}
console.log('Locked packed consumer typecheck and original interaction assertion passed.');
process.exit(0);
import {mkdirSync,mkdtempSync,copyFileSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
mkdirSync('artifacts',{recursive:true});
const packed=spawnSync('npm',['pack','--workspace','@shanhaife/brick-ui','--pack-destination','artifacts','--ignore-scripts','--json'],{encoding:'utf8'});
writeFileSync('artifacts/pack.json',packed.stdout??'');writeFileSync('artifacts/pack.stderr',packed.stderr??'');
console.log(JSON.stringify({argv:['npm','pack','--workspace','@shanhaife/brick-ui','--pack-destination','artifacts','--ignore-scripts','--json'],exit:packed.status}));
if(packed.status!==0) {console.error(packed.stderr);process.exit(packed.status??1);}
const pack=JSON.parse(packed.stdout)[0];
if(pack.filename!=='shanhaife-brick-ui-0.0.0-candidate.0.tgz') throw Error('unexpected package');
// Each execution is fresh: never reuse an installed tar or delete previous evidence.
const cwd=mkdtempSync(resolve('artifacts/consumer-'));
for(const file of ['consumer.tsx','consumer.test.tsx','tsconfig.json','vitest.config.ts']) copyFileSync(`tests/consumer/${file}`,`${cwd}/${file}`);
const original=JSON.parse(readFileSync('package.json','utf8'));
writeFileSync(`${cwd}/package.json`,JSON.stringify({name:'brick-packed-consumer',private:true,type:'module',scripts:{typecheck:'tsc -p tsconfig.json --noEmit',test:'vitest run'},dependencies:{'@shanhaife/brick-ui':`file:../${pack.filename}`,react:'19.3.1','react-dom':'19.3.1'},devDependencies:original.devDependencies},null,2));
// Root npm ci populates tarballs, not necessarily the packuments needed by a new
// consumer dependency solve. Resolve exact direct versions through the registry;
// do not claim cold-cache offline support or bypass peer dependency checks.
for(const args of [['install','--registry=https://registry.npmjs.org/','--ignore-scripts','--no-audit','--no-fund'],['run','typecheck'],['test']]) {
  const r=spawnSync('npm',args,{cwd,encoding:'utf8'});
  writeFileSync(`${cwd}/${args[0]}.stdout`,r.stdout??'');writeFileSync(`${cwd}/${args[0]}.stderr`,r.stderr??'');
  console.log(JSON.stringify({argv:['npm',...args],cwd,exit:r.status}));console.log(r.stdout);console.error(r.stderr);
  if(r.status!==0) process.exit(r.status??1);
}
const installed=JSON.parse(readFileSync(`${cwd}/node_modules/@shanhaife/brick-ui/package.json`,'utf8'));
if(installed.version!=='0.0.0-candidate.0') throw Error('wrong installed package');
const lock=JSON.parse(readFileSync(`${cwd}/package-lock.json`,'utf8'));
for(const [path,p] of Object.entries(lock.packages)) {
  if(path==='node_modules/@shanhaife/brick-ui') {
    if(p.resolved!==`file:../${pack.filename}`||!p.integrity) throw Error('tar source/integrity drift');
  } else if(path.startsWith('node_modules/')&&(!p.resolved?.startsWith('https://registry.npmjs.org/')||!p.integrity)) throw Error(`unexpected dependency source ${path}`);
}
for(const [name,version] of Object.entries({...original.devDependencies,antd:'6.7.2'})) {
  if(lock.packages[`node_modules/${name}`]?.version!==version) throw Error(`fixed version drift ${name}`);
}
writeFileSync('artifacts/consumer-latest.json',JSON.stringify({cwd,tar:pack.filename,registry:'https://registry.npmjs.org/',fixedVersionsVerified:true},null,2)+'\n');
console.log('Packed consumer passed (separate node_modules; no source alias).');
