import assert from 'node:assert/strict';

// The closure must come from separately reviewed build evidence, not lock inventory.
export function collectNotices(closure, readText) {
  assert.equal(closure?.schemaVersion, 1, 'unsupported closure schema');
  assert.equal(closure.reviewStatus, 'approved', 'distribution closure not reviewed');
  assert.match(closure.sourceCommit, /^[0-9a-f]{40}$/, 'missing actual source commit');
  assert.match(closure.lockSha256, /^[0-9a-f]{64}$/, 'missing lock digest');
  assert(Array.isArray(closure.distributed) && closure.distributed.length > 0, 'empty distributed closure');
  assert(Array.isArray(closure.buildOnly), 'build-only classification missing');
  const sections = [];
  const names = new Set();
  for (const item of [...closure.distributed, ...closure.buildOnly]) {
    assert(typeof item.name === 'string' && item.name.trim(), 'missing object name');
    assert(!names.has(item.name), 'duplicate object classification');
    names.add(item.name);
    for (const key of ['version', 'source', 'copyright', 'license', 'modifications', 'evidence']) {
      assert(typeof item[key] === 'string' && item[key].trim(), `missing ${key} for ${item.name}`);
    }
    if (closure.buildOnly.includes(item)) continue;
    assert(Array.isArray(item.licenseFiles) && item.licenseFiles.length, `missing license files for ${item.name}`);
    assert.equal(item.retainedAt, 'THIRD_PARTY_NOTICES.txt', 'unmapped retention');
    const texts = item.licenseFiles.map(path => {
      assert(typeof path === 'string' && /^(?:packages\/|node_modules\/)[A-Za-z0-9_@./+-]+$/.test(path), 'unsafe license path');
      assert(!path.split('/').some(p => p === '..' || p === '.' || !p), 'unsafe license path');
      const text = readText(path); // Missing/unreadable files deliberately propagate.
      assert(typeof text === 'string' && text.trim(), `empty license for ${item.name}`);
      assert(text.includes(item.copyright), `copyright missing for ${item.name}`);
      return text;
    });
    sections.push(`## ${item.name}@${item.version}\nSource: ${item.source}\nLicense: ${item.license}\nModifications: ${item.modifications}\n${texts.join('\n')}`);
  }
  return sections.join('\n\n');
}
