import React from 'react';
import summary from '../../../src/data/summary.json';

// summary.json is deliberately not fabricated: complete reviewed data is required.
export default function Coverage() {
  return <section>
    <h1>Stage A ≠ Full site / 阶段A不等全站完成</h1>
    <p>Fixed documentation source: abffdbe42a6d713fe1374bccdb5e75eb32f6ee96 · Ant Design 6.7.2</p>
    <p>Adopted slice only: {summary.files} document files; {summary.routeInputs} document inputs; {summary.demoReferences} code references (not unique runnable demos); {summary.apiSections} API sections; {summary.externalAssetReferences} embedded external asset references in these adopted documents.</p>
    <p>The historical 5073-file / 358-candidate inventory is not this adopted list. Remaining upstream content is pending, not counted as migrated. Token tables, complete API/reference content and full catalog remain pending; this smaller candidate requires scope review before publication.</p>
    <p>Stage A adaptations are not pixel-identical acceptance. Full theme migration, search parity, theme editor, remaining content and browser visual verification remain pending.</p>
    <ul>{summary.pending.map(row => <li key={row.source}>{row.candidateRoute} — {row.source} — {row.language} — {row.status === 'implemented' ? 'A source imported; execution verification separate' : 'pending'}</li>)}</ul>
  </section>;
}
