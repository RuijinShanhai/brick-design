import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('Button callback generic stays inline code, never a JSX DOM constructor',()=>{
  for(const locale of ['en-US','zh-CN']){
    const text=readFileSync(`packages/site/components/button/index.${locale}.md`,'utf8');
    const row=text.split('\n').find(line=>line.startsWith('| onClick |'));
    assert(row?.includes('`(event: React.MouseEvent<HTMLElement>) => void`'));
    assert.equal((text.match(/<code src="\.\/demo\/[^"\n]+">/g)??[]).length,16);
    assert(text.includes('<ComponentTokenTable component="Button" />'));
  }
});
