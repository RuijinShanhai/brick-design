// Validate this build's module/asset closure. Never copies source trees or packages.
import {readFileSync,readdirSync,lstatSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,relative,dirname,join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve('.');
const stats=JSON.parse(readFileSync('artifacts/webpack-modules.json','utf8'));
assert(!stats.errors?.length,'webpack errors');
const names=new Set();
function visit(node){const resource=node.nameForCondition??node.name;if(resource)names.add(resource.split('!').at(-1));for(const child of node.modules??[])visit(child);for(const child of node.children??[])visit(child)}
for(const module of stats.modules??[])visit(module);
for(const chunk of stats.chunks??[])for(const module of chunk.modules??[])visit(module);
const installed=new Map();
for(const name of names){
 const clean=name.split('?')[0];
 if(!clean.includes('node_modules/'))continue;
 let resource=clean.startsWith(root)?clean:resolve('packages/site',clean);
 if(!existsSync(resource))continue;
 let path=lstatSync(resource).isDirectory()?resource:dirname(resource);
 while(path.startsWith(root)&&path!==root&&!existsSync(join(path,'package.json')))path=dirname(path);
 if(!path.includes('/node_modules/')||!existsSync(join(path,'package.json')))continue;
 let pkg=JSON.parse(readFileSync(join(path,'package.json'),'utf8'));
 // Tool-shipped metadata-only package.json (e.g. {type:module}) is not a package identity.
 while(!pkg.name&&path.startsWith(root)&&path!==root){path=dirname(path);if(existsSync(join(path,'package.json')))pkg=JSON.parse(readFileSync(join(path,'package.json'),'utf8'));}
 let version=pkg.version;
 if(!version){let parent=dirname(path);while(parent.startsWith(root)&&parent!==root){if(existsSync(join(parent,'package.json'))){const owner=JSON.parse(readFileSync(join(parent,'package.json'),'utf8'));if(owner.version){version=`vendored-in:${owner.name}@${owner.version}`;break;}}parent=dirname(parent);}}
 assert(pkg.name&&version,`unmapped resource identity ${name}`);
 const key=relative(root,path);
 installed.set(key,{name:pkg.name,version,license:pkg.license,path:key,resourceExamples:[...(installed.get(key)?.resourceExamples??[]),relative(root,resource)].slice(0,5)});
}
const forbiddenModules=[...names].filter(name=>/dumi\/theme-default\/slots\/(?:Logo|HeroTitle)\/|react-icons\/|@stagewise\/toolbar\/|caniuse-lite\/|codesandbox-import-utils\//.test(name));
const sourceSlots=['Logo','HeroTitle'].map(slot=>({slot,present:[...names].some(name=>name.includes(`.dumi/theme/slots/${slot}/index.tsx`))}));
const files=[];const assetFindings=[];
const defaultLogo=readFileSync('node_modules/dumi/theme-default/slots/Logo/index.js','utf8');
const defaultHero=readFileSync('node_modules/dumi/theme-default/slots/HeroTitle/index.less','utf8');
const defaultAssetStrings=[...defaultLogo.matchAll(/data:image\/png;base64,[A-Za-z0-9+/=]+/g),...defaultHero.matchAll(/data:[^\s'"),]+;base64,[A-Za-z0-9+/=]+/g)].map(x=>x[0]);
assert(defaultAssetStrings.length>=2,'upstream default asset signatures unavailable');
function walk(directory){for(const name of readdirSync(directory)){const path=join(directory,name);const stat=lstatSync(path);assert(!stat.isSymbolicLink(),'artifact symlink');if(stat.isDirectory()){walk(path);continue}assert(stat.isFile(),'non-file artifact');const bytes=readFileSync(path);files.push({path:relative(resolve('dist/site'),path),size:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});if(/\.(?:js|css|html)$/.test(path)){const text=bytes.toString('utf8');if(/Alibaba-PuHuiTi|data:(?:font\/|application\/(?:font|x-font))/i.test(text))assetFindings.push({path:relative(root,path),type:'embedded-font'});}}
}
walk(resolve('dist/site'));
for(const file of files){if(!/\.(?:js|css|html)$/.test(file.path))continue;const text=readFileSync(join('dist/site',file.path),'utf8');if(defaultAssetStrings.some(asset=>text.includes(asset)))assetFindings.push({path:file.path,type:'exact-default-asset'});}
const licenseInputs=[];const missing=[];
for(const pkg of installed.values()){
 const licenses=readdirSync(pkg.path).filter(name=>(/^(?:licen[sc]e|copying|notice)(?:\.|$)/i.test(name)||(['is-mobile','isarray'].includes(pkg.name)&&name==='README.md'))&&lstatSync(join(pkg.path,name)).isFile());
 const overrides={'@ant-design/icons-svg':'packages/site/licenses/Ant-Icons-MIT.txt','toggle-selection':'packages/site/licenses/Toggle-Selection-MIT.txt'};
 const paths=licenses.map(file=>join(pkg.path,file));
 if(!paths.length&&pkg.path.startsWith('node_modules/prism-react-renderer/'))paths.push('node_modules/prism-react-renderer/LICENSE');
 if(!paths.length&&overrides[pkg.name])paths.push(overrides[pkg.name]);
 const texts=paths.map(path=>{const text=readFileSync(path,'utf8');return {path,sha256:createHash('sha256').update(text).digest('hex'),nonempty:!!text.trim(),copyright:/copyright/i.test(text)}});
 if(!texts.length||texts.some(x=>!x.nonempty))missing.push(pkg.name);
 licenseInputs.push({...pkg,files:texts});
}
const report={schemaVersion:1,status:'author-build-evidence-not-independent-approval',moduleNames:[...names].sort(),packages:licenseInputs.sort((a,b)=>a.name.localeCompare(b.name)),forbiddenModules,sourceSlots,assetFindings,missingLicensePackages:missing,files,lockSha256:createHash('sha256').update(readFileSync('package-lock.json')).digest('hex')};
mkdirSync('artifacts',{recursive:true});writeFileSync('artifacts/bundle-evidence.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({modules:names.size,packages:installed.size,forbiddenModules,sourceSlots,assetFindings,missingLicensePackages:missing,files:files.length,lockSha256:report.lockSha256},null,2));
assert.deepEqual(forbiddenModules,[],'forbidden default slot/icon/build-only module in compiled graph');
assert(sourceSlots.every(x=>x.present),'project slots absent from module graph');
assert.deepEqual(assetFindings,[],'embedded font finding');
assert.deepEqual(missing,[],'missing distribution license text');
