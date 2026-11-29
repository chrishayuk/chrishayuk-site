import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { run, setup, check, alignChart } from '../lib/babbage-arithmetic.ts';

// The repository's own runs (analytical-engine docs/data/f-compare.json), copied unedited.
const fixture = JSON.parse(readFileSync(new URL('../public/demos/babbage-arithmetic/f-compare.json', import.meta.url), 'utf8'));

test('the page runs the repository comparison state for state and count for count', () => {
 assert.ok(fixture.runs.length >= 290);
 for (const py of fixture.runs) {
  const label = `${py.op} ${py.a} ${py.d ?? ''} ${py.way}/${py.ties}`;
  const ts = run(py.op, py.a, py.d, { figures: py.figures, offset: py.offset, cages: py.cages }, py.way, py.ties);
  assert.deepEqual(ts.result, py.result, `${label}: result`);
  assert.equal(ts.remainder, py.remainder, `${label}: remainder`);
  assert.deepEqual(ts.states, py.states, `${label}: states`);
  assert.deepEqual(ts.counts, py.counts, `${label}: counts`);
 }
});

test('setup gives the repository alignment, and every way but the strict reading checks out', () => {
 for (const py of fixture.runs.filter((r: { a: string }) => r.a !== '9889' && r.a !== '40601')) {
  const s = setup(py.op, py.a, py.d);
  assert.deepEqual(s, { figures: py.figures, offset: py.offset, cages: py.cages }, `${py.op} ${py.a}`);
  const c = check(py.op, py.a, py.d, py, s.figures);
  if (!(py.way === 'feel' && py.ties === 'advance')) assert.ok(c.ok, `${py.op} ${py.a} ${py.d} ${py.way}`);
 }
});

test('the chart score is the repository\'s own metric (ordered, a miss consuming nothing)', () => {
 const scored = fixture.runs.filter((r: { chart?: string[] }) => r.chart);
 assert.equal(scored.length, 8);
 for (const py of scored) assert.equal(alignChart(py.states, py.chart).hits, py.chart_hits, `${py.op} ${py.way}/${py.ties}`);
});
