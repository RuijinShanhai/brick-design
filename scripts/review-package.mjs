// Task-scoped review metadata only: no source copying, mutation, or publication.
import {readFileSync,writeFileSync,lstatSync,readdirSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const tracked=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const added=execFileSync('git',['ls-files','--others','--exclude-standard','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const rows=[];const findings=[];
for(const path of [...new Set([...tracked,...added])].sort()){
 assert(!/(^|\/)(?:node_modules|dist|artifacts|\.git|\.opencode|opg)(\/|$)/.test(path),'excluded source path');
 const stat=lstatSync(path);assert(stat.isFile()&&!stat.isSymbolicLink(),'source must be regular text');
 const bytes=readFileSync(path);assert(!bytes.includes(0),'binary source');const text=bytes.toString('utf8');
 const suspicious=/-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|(?:https?:\/\/)[^\s/:]+:[^\s/@]+@/.test(text);
 if(suspicious)findings.push({path,type:'secret-pattern-review-required'});
 const origin=path.endsWith('package-lock.json')?'npm-generated locked dependency metadata':path.startsWith('packages/site/components/')?'AntD documentation adaptation; original LICENSE.upstream and per-run source review':path.includes('/licenses/')||path.endsWith('LICENSE.upstream')?'retained third-party license original':tracked.includes(path)?'base product source plus explicit task patch; see SOURCE-BUILD report':'task text implementation/adaptation; see SOURCE-BUILD report';
 rows.push({path,operation:added.includes(path)?'A':'retained-or-M',sha256:hash(bytes),bytes:bytes.length,origin,license: path.startsWith('packages/site/')?'packages/site/LICENSE.upstream; THIRD_PARTY_NOTICES.md': 'base license/NOTICE and task provenance; independent review required',secretPatternScan:suspicious?'finding':'no-listed-pattern',decision:'candidate-not-public',independentReview:'pending'});
}
const old=JSON.parse(readFileSync('/workspace/projects/brick-design-ENG-GHA-EVIDENCE-R1/ci/fixed-inputs/ENG-SITE-R1/static-manifest.json','utf8'));
const current=[];function walk(dir,prefix=''){for(const name of readdirSync(dir)){const path=join(dir,name),rel=prefix+name;const stat=lstatSync(path);assert(!stat.isSymbolicLink());if(stat.isDirectory())walk(path,rel+'/');else current.push({path:rel,size:stat.size,sha256:hash(readFileSync(path))});}}
walk('dist/site');
const now=new Map(current.map(x=>[x.path,x]));
const classify=path=>/^~demos\/components-button-demo-(?:en-us|zh-cn)-[012](?:-cn)?\/index.html$/.test(path)?'removed duplicate inline FAQ playground: source explanation preserved in Button FAQ; public sixteen demos and semantic/debug routes retained':path.startsWith('~demos/')?'demo route retained by semantic path; verify if absent':path.endsWith('.html')?'business route must be retained':path==='THIRD_PARTY_NOTICES.txt'?'license output regenerated from actual compilation closure':'content-hashed chunk/runtime rebuilt; map by source/chunk group, not old content hash; no byte-identity claim';
const differences=old.map(item=>({oldPath:item.path,oldSha256:item.sha256,current:now.get(item.path)??null,status:now.has(item.path)?now.get(item.path).sha256===item.sha256?'same-bytes':'changed-bytes':'old-path-absent',reason:classify(item.path)}));
const external=[];for(const file of current){if(!/\.(?:js|css|html)$/.test(file.path))continue;const text=readFileSync(join('dist/site',file.path),'utf8');if(/<audio\b|mdn\.alipayobjects\.com|gw\.alipayobjects\.com|(?:src|poster)\s*=\s*["']https?:\/\/[^"']+\.(?:png|jpe?g|gif|webp|mp3|woff)/i.test(text))external.push({path:file.path,type:'external-media-pattern'});}
mkdirSync('artifacts',{recursive:true});writeFileSync('artifacts/source-public-review.json',JSON.stringify({status:'author-candidate-not-independent-approval',sourcePaths:rows,findings,limitations:['pattern scan does not prove absence of every secret','per-path ownership/rights and independent review remain required']},null,2));
writeFileSync('artifacts/old-new-output-review.json',JSON.stringify({oldCount:old.length,newCount:current.length,oldMembers:differences,newOnly:current.filter(x=>!old.some(y=>y.path===x.path)),externalMediaFindings:external},null,2));
console.log(JSON.stringify({sourcePaths:rows.length,secretPatternFindings:findings,oldFiles:old.length,newFiles:current.length,missingOldHtml:differences.filter(x=>x.status==='old-path-absent'&&x.oldPath.endsWith('.html')).map(x=>x.oldPath),externalMediaFindings:external},null,2));
assert.deepEqual(findings,[],'source secret pattern');assert.deepEqual(external,[],'external media requires review');
