import {createServer} from 'node:http';
import {readFileSync,readdirSync,statSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,relative,extname} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve('dist/site');const walk=p=>readdirSync(p).flatMap(n=>{const q=resolve(p,n);return statSync(q).isDirectory()?walk(q):[q]});
const files=walk(root);const server=createServer((req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));assert(p===root||p.startsWith(root+'/'));if(statSync(p).isDirectory())p=resolve(p,'index.html');const b=readFileSync(p);res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain'})[extname(p)]??'application/octet-stream'}).end(b);}catch{res.writeHead(404,{'Content-Type':'text/html'}).end(readFileSync(resolve(root,'404.html')))}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;const results=[];
try{for(const p of files){const path='/'+relative(root,p);const r=await fetch(base+path,{signal:AbortSignal.timeout(5000)});const actual=Buffer.from(await r.arrayBuffer());assert.equal(r.status,200);assert(actual.equals(readFileSync(p)));const mime=r.headers.get('content-type');if(p.endsWith('.js'))assert.equal(mime,'text/javascript');if(p.endsWith('.css'))assert.equal(mime,'text/css');results.push({path,status:r.status,mime,sha256:createHash('sha256').update(actual).digest('hex')});}
for(const route of ['/','/index-cn/','/components/button/','/components/button-cn/','/docs/react/introduce/','/docs/react/introduce-cn/','/~demos/components-button-demo-basic/'])assert.equal((await fetch(base+route,{signal:AbortSignal.timeout(5000)})).status,200);
assert.equal((await fetch(base+'/nonexistent-check',{signal:AbortSignal.timeout(5000)})).status,404);
mkdirSync('artifacts',{recursive:true});writeFileSync('artifacts/http-smoke.json',JSON.stringify({base,files:results,refreshRoutes:7,unknownRoute404:true,browser:false},null,2));console.log(JSON.stringify({files:results.length,hashes:'all match',refreshRoutes:7,unknownRoute404:true,browser:false}));}finally{await new Promise(r=>server.close(r))}
