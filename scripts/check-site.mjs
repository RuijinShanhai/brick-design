import {readFileSync,readdirSync,statSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {parse} from '@babel/parser';
import {validateSummary} from './summary-policy.mjs';
const root=resolve('packages/site');const errors=[];let checked=0;
const walk=p=>readdirSync(p).flatMap(n=>{if(['node_modules','tmp','tmp-production','inventory','provenance'].includes(n))return [];const q=resolve(p,n);return statSync(q).isDirectory()?walk(q):[q]});
function check(code,file){const ast=parse(code,{sourceType:'unambiguous',errorRecovery:true,plugins:['typescript','jsx']});function visit(n){if(!n||typeof n!=='object')return;let s;
 if(['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(n.type))s=n.source;
 if(n.type==='CallExpression'&&(n.callee?.type==='Import'||n.callee?.name==='require'))s=n.arguments[0];
 if(n.type==='ImportExpression')s=n.source;
 if(s?.type==='StringLiteral'&&/^(?:antd(?:\/|$)|react-icons(?:\/|$))/.test(s.value))errors.push(`${file}:${s.value}`);
 for(const [k,v] of Object.entries(n))if(!['loc','tokens','comments'].includes(k)){if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v)}}visit(ast);checked++}
for(const p of walk(root)){const text=readFileSync(p,'utf8');if(/\.[cm]?[jt]sx?$/.test(p))check(text,p);if(p.endsWith('.md')){for(const m of text.matchAll(/```(?:tsx?|jsx?)\s*\n([\s\S]*?)```/g))check(m[1],p);}}
assert.deepEqual(errors,[],'site must use explicit Brick API and no react-icons imports');
const summary=validateSummary(JSON.parse(readFileSync(resolve(root,'src/data/summary.json'),'utf8')));
const cn=readFileSync(resolve(root,'components/button/index.zh-CN.md'),'utf8');
const publicExamples=[...cn.matchAll(/<code\s+([^>]+)>/g)].filter(x=>!x[1].includes('debug')&&!x[1].includes('simplify')).map(x=>/src="([^"]+)"/.exec(x[1])?.[1]);
assert.equal(publicExamples.length,16);
for(const p of publicExamples)assert(existsSync(resolve(root,'components/button',p)));
const html=walk(resolve('dist/site')).filter(p=>p.endsWith('.html')).map(p=>relative(resolve('dist/site'),p));
const expected=['index.html','index-cn/index.html','components/button/index.html','components/button-cn/index.html','components/overview/index.html','components/overview-cn/index.html','docs/react/introduce/index.html','docs/react/introduce-cn/index.html','docs/coverage/index.html','docs/coverage-cn/index.html','probes/index.html'];
for(const p of expected)assert(html.includes(p),`missing generated route ${p}`);
const pkgReq=createRequire(resolve('packages/brick-ui/package.json'));const siteReq=createRequire(resolve('packages/site/package.json'));
assert.equal(pkgReq.resolve('react'),siteReq.resolve('react'));assert.equal(pkgReq.resolve('antd'),siteReq.resolve('antd'));
const generated=readFileSync(resolve(root,'.dumi/tmp-production/core/plugin.ts'),'utf8');assert(generated.includes('app.tsx'),'runtime Provider app must actually load');
const result={checkedASTUnits:checked,forbiddenImports:errors,buttonPublicExamples:publicExamples,generatedHtml:html,sourceDocumentInputs:summary.routeInputs,pendingRoutes:summary.pending.filter(x=>x.status==='pending').map(x=>x.candidateRoute),runtimeProviderLoaded:true,limitations:['candidate routes are not accepted pages','HTML build does not prove browser hydration, asset closure or visuals']};
mkdirSync('artifacts',{recursive:true});writeFileSync('artifacts/site-coverage.json',JSON.stringify(result,null,2));console.log(JSON.stringify({...result,generatedHtml:html.length,pendingRoutes:result.pendingRoutes.length},null,2));
