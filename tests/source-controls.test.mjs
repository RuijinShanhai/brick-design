import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
test('project slots do not reference default slot modules or embedded assets', () => {
  for (const slot of ['Logo', 'HeroTitle']) {
    const text = read(`packages/site/.dumi/theme/slots/${slot}/index.tsx`);
    assert(!/from\s+['"][^'"]*(?:theme-default|slots\/)/.test(text));
    assert(!/data:|\.woff|\.png|index\.less/.test(text));
  }
});
test('project custom CSS references system fonts, no downloaded font or image', () => {
  const text = read('packages/site/.dumi/custom.less');
  assert(text.includes('system-ui'));
  assert(!/@font-face|url\s*\(/i.test(text));
});
test('custom-icon demo keeps size and class examples without Feather imports', () => {
  const text = read('packages/site/components/button/demo/debug-icon.tsx');
  assert(!/from\s*['"]react-icons/.test(text));
  assert(text.includes('<ColumnsText className="my-class-name" />'));
  assert(text.includes('paddingInlineSM'));
  assert(text.includes('IconIrregularSize'));
});
test('coverage and source check consume the same minimal summary', () => {
  assert(read('packages/site/.dumi/theme/builtins/Coverage.tsx').includes('src/data/summary.json'));
  const text = read('scripts/check-site.mjs');
  assert(text.includes("'src/data/summary.json'"));
  assert(text.includes('validateSummary'));
  assert(!text.includes('inventory/upstream.json'));
  assert(text.includes('assert.equal(publicExamples.length,16)'));
});
