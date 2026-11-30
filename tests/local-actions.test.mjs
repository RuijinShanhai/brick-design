import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const text=readFileSync(new URL('../packages/site/.dumi/theme/slots/PreviewerActions/index.tsx',import.meta.url),'utf8');
test('local source editing and local demo survive without online export imports',()=>{assert(text.includes('<textarea'));assert(text.includes('props.onSourceChange'));assert(text.includes('props.onSourceTranspile'));assert(text.includes('href={props.demoUrl}'));assert(!/openCodeSandbox|openStackBlitz|getSketchJSON|codesandbox-import-utils/.test(text));});
test('built closure rejects sandbox library and resolves nested Babel versions separately',()=>{const report=JSON.parse(readFileSync(new URL('../artifacts/bundle-evidence.json',import.meta.url),'utf8'));assert(!report.moduleNames.some(name=>name.includes('/codesandbox-import-utils/')));const runtime=report.packages.filter(pkg=>pkg.name==='@babel/runtime');assert(runtime.some(pkg=>pkg.version==='7.23.6'&&pkg.path.includes('/node_modules/@babel/runtime')));assert(runtime.some(pkg=>pkg.version==='7.29.15'));assert.equal(new Set(runtime.map(pkg=>pkg.path)).size,runtime.length);});
