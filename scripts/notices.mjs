import { readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { collectNotices } from './notice-policy.mjs';

// Intentionally no default approved closure. Missing review blocks publication.
const closure = JSON.parse(readFileSync('artifacts/distribution-closure.reviewed.json', 'utf8'));
const text = collectNotices(closure, path => {
  const parts = path.split('/');
  for (let i = 1; i <= parts.length; i++) {
    if (lstatSync(parts.slice(0, i).join('/')).isSymbolicLink()) throw Error('symlink license input');
  }
  if (!lstatSync(path).isFile()) throw Error('non-file license input');
  return readFileSync(path, 'utf8');
});
const upstream = readFileSync('packages/site/LICENSE.upstream', 'utf8');
if (!upstream.includes('Copyright (c) 2015-present Ant UED') || !upstream.includes('THE SOFTWARE IS PROVIDED')) {
  throw Error('missing Ant UED copyright/MIT disclaimer');
}
const site = readFileSync('packages/site/THIRD_PARTY_NOTICES.md', 'utf8');
writeFileSync('dist/site/THIRD_PARTY_NOTICES.txt', `${site}\n\n${upstream}\n\n${text}\n`);
console.log('Reviewed distribution notices retained; build-only inventory is not a bundle proof.');
