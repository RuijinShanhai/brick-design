import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(`../${path}`,import.meta.url),'utf8');
test('restored catalog retains 74 unique entries and pending status',()=>{const rows=JSON.parse(read('packages/site/src/data/catalog.json'));assert.equal(rows.length,74);assert.equal(new Set(rows.map(x=>x.slug)).size,74);assert.equal(rows.filter(x=>x.status==='implemented').length,2);assert(rows.some(x=>x.slug==='modal'&&x.group==='Other'));});
test('both Button documents retain all 21 upstream API fields and token consumer',()=>{const fields=['autoInsertSpace','block','classNames','color','danger','disabled','ghost','href','htmlType','icon','iconPlacement','iconPosition','loading','loadingIcon','onClick','shape','size','styles','target','type','variant'];for(const language of ['en-US','zh-CN']){const value=read(`packages/site/components/button/index.${language}.md`);for(const field of fields)assert(value.includes(field),`missing ${field}`);assert(value.includes('<ComponentTokenTable component="Button" />'));}});
