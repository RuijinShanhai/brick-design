import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const json = path => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
test('retained base lock matches the component-library dependency declarations', () => {
  const lock = json('package-lock.json');
  const root = json('package.json');
  const library = json('packages/brick-ui/package.json');
  assert.equal(lock.lockfileVersion, 3);
  assert.deepEqual(lock.packages[''].devDependencies, root.devDependencies);
  assert.deepEqual(lock.packages['packages/brick-ui'].dependencies, library.dependencies);
  assert.deepEqual(lock.packages['packages/brick-ui'].peerDependencies, library.peerDependencies);
  for (const [name, version] of Object.entries(root.devDependencies)) assert.equal(lock.packages[`node_modules/${name}`].version, version);
  assert.equal(lock.packages['node_modules/antd'].version, '6.7.2');
});
test('retained lock network entries use exact registry paths and integrity', () => {
  const lock = json('package-lock.json');
  for (const [path, item] of Object.entries(lock.packages)) {
    if (!path.startsWith('node_modules/')) continue;
    if (item.link) {
      const expected = {'node_modules/@shanhaife/brick-ui':'packages/brick-ui','node_modules/brick-site-local':'packages/site'};
      assert.equal(item.resolved, expected[path], `unknown workspace link ${path}`);
      assert(expected[path], `unreviewed workspace ${path}`);
      continue;
    }
    assert(typeof item.resolved === 'string', `missing source ${path}`);
    const url = new URL(item.resolved);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.hostname, 'registry.npmjs.org');
    assert(!url.username && !url.password && !url.search && !url.hash, `unsafe URL ${path}`);
    assert.match(item.integrity, /^sha512-[A-Za-z0-9+/]+={0,2}$/, `missing integrity ${path}`);
  }
});
