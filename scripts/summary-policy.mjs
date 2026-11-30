import assert from 'node:assert/strict';
const counters = ['files', 'routeInputs', 'demoReferences', 'apiSections', 'externalAssetReferences'];
export function validateSummary(summary) {
  assert.deepEqual(Object.keys(summary).sort(), [...counters, 'pending'].sort(), 'summary field whitelist');
  for (const key of counters) assert(Number.isSafeInteger(summary[key]) && summary[key] >= 0, `invalid ${key}`);
  assert(Array.isArray(summary.pending), 'pending routes missing');
  assert.equal(summary.pending.length, summary.routeInputs, 'incomplete candidate route list');
  const seen = new Set();
  for (const row of summary.pending) {
    assert.deepEqual(Object.keys(row).sort(), ['source', 'candidateRoute', 'language', 'status'].sort(), 'route field whitelist');
    assert(typeof row.source === 'string' && /^(?:components|docs)\/[A-Za-z0-9_./-]+\.md$/.test(row.source), 'unsafe source');
    assert(!row.source.split('/').some(p => p === '..' || p === '.' || !p), 'source traversal');
    assert(typeof row.candidateRoute === 'string' && /^\/[A-Za-z0-9_/-]*$/.test(row.candidateRoute) && !row.candidateRoute.includes('//'), 'unsafe route');
    assert(!row.candidateRoute.split('/').includes('..'), 'route traversal');
    assert(['en-US', 'zh-CN'].includes(row.language), 'unknown language');
    assert(['pending', 'implemented'].includes(row.status), 'unknown route status');
    assert(!seen.has(row.source), 'duplicate source');
    seen.add(row.source);
  }
  return summary;
}
