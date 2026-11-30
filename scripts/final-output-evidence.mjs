import {readFileSync,readdirSync,lstatSync,writeFileSync} from 'node:fs';
import {join,relative,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve('dist/site'),files=[];
function walk(path){for(const name of readdirSync(path)){const entry=join(path,name),stat=lstatSync(entry);assert(!stat.isSymbolicLink());if(stat.isDirectory())walk(entry);else{assert(stat.isFile());files.push({path:relative(root,entry),size:stat.size,sha256:createHash('sha256').update(readFileSync(entry)).digest('hex')});}}}
walk(root);files.sort((a,b)=>a.path.localeCompare(b.path));const notice=files.find(x=>x.path==='THIRD_PARTY_NOTICES.txt');assert(notice,'final notice absent');
const digest=createHash('sha256').update(JSON.stringify(files)).digest('hex');
writeFileSync('artifacts/final-output-manifest.json',JSON.stringify({status:'author-final-output-evidence-not-independent-approval',files,manifestSha256:digest,notice,limitations:['manifest digest is not tar SHA256','no source commit yet']},null,2));
console.log(JSON.stringify({files:files.length,notice,manifestSha256:digest}));
