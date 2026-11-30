import { readFileSync } from 'node:fs';
import { validateSummary } from './summary-policy.mjs';
// Missing complete data fails; do not substitute a sample to obtain a green build.
const summary = validateSummary(JSON.parse(readFileSync('packages/site/src/data/summary.json', 'utf8')));
console.log(`Reviewed field schema: ${summary.routeInputs} candidate inputs (not accepted pages).`);
