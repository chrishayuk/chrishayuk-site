// Every published notebook's working manuscript must match its latest
// publication snapshot. Changes to a published note go in a new version cut in
// the same commit; a mismatch means either an uncut edit or, as once happened,
// a stale copy of the file put back over a published edition.
import test from 'node:test';
import assert from 'node:assert/strict';
import { getManuscript, publicationSnapshots } from '../lib/records.ts';

const FIELDS = ['title', 'dek', 'abstract', 'related', 'share', 'body', 'sources', 'concepts', 'lineage'] as const;
const latest = new Map<string, any>();
for (const { record } of publicationSnapshots) {
  if (record.kind !== 'notebook') continue;
  const seen = latest.get(record.id);
  if (!seen || parseFloat(record.version) > parseFloat(seen.version)) latest.set(record.id, record);
}

test('every published notebook manuscript matches its latest snapshot', () => {
  assert.ok(latest.size > 30);
  for (const [id, snap] of latest) {
    const m: any = getManuscript(id);
    assert.ok(m, `${id}: no manuscript`);
    for (const k of FIELDS) assert.deepEqual(m[k], snap[k], `${id} ${snap.version}: ${k} differs from the published snapshot; cut a new version or restore the manuscript`);
  }
});
