import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { multiply } from '../lib/babbage-mill.ts';

// The repository's own runs (analytical-engine docs/data/f-control.json), copied unedited.
const fixture = JSON.parse(readFileSync(new URL('../public/demos/babbage-mill/f-control.json', import.meta.url), 'utf8'));

function same(py: ReturnType<typeof multiply>, label: string) {
 const ts = multiply(py.multiplicand, py.multiplier, py.cages);
 assert.equal(ts.bands.length, py.bands.length, `${label}: bands`);
 ts.bands.forEach((b, i) => {
  const p = py.bands[i];
  for (const k of ['kind', 'words', 'labels', 'bolted', 'engagements', 'K', 'product', 'wheels'] as const)
   assert.deepEqual(b[k], p[k], `${label} band ${i + 1} ${k}`);
 });
 for (const k of ['product', 'other_product_wheel', 'multiplicand_retained', 'turns', 'longest_chain'] as const)
  assert.equal(ts[k], py[k], `${label} ${k}`);
 assert.equal(ts.overflow.length, py.overflow.length, `${label} overflow`);
}

test('the page runs the repository controller band for band and tooth for tooth: F/018-019', () => {
 same(fixture.f018, '1028 x 201');
});

test('the page runs the repository controller band for band and tooth for tooth: every test pair', () => {
 for (const run of fixture.tests) same(run, `${run.multiplicand} x ${run.multiplier}`);
});
