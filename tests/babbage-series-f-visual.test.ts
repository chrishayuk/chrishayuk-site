import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { F021, FOLIOS, PERSISTENCE, PLATFORMS, boltedTo, figure, parseLabel, predict, tally, verdict } from '../lib/babbage-series-f-visual.ts';
import { FCROPS } from '../lib/babbage-series-f-crops.ts';
import { babbageSeriesFRecord } from '../lib/babbage-series-f-record.ts';

// The simulator's trace, copied unedited from the analytical-engine repository (docs/data/f-sim.json).
const sim = JSON.parse(readFileSync(new URL('../public/demos/babbage-series-f/f-sim.json', import.meta.url), 'utf8'));

test("F/013's twelve platforms, as the simulator reads them", () => {
 assert.deepEqual(Object.keys(PLATFORMS).map(Number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
 assert.equal(PLATFORMS[3], 1.1); assert.equal(PLATFORMS[7], -0.2);
 // Every supported motion of the trace moves its part by the platform's figure.
 for (const s of sim) for (const e of s.events) if (e.kind === 'motion' && e.status === 'supported') {
  const k = +e.detail.match(/with P(\d+)/)[1];
  assert.equal(e.height, PLATFORMS[k], `${s.sheet} ${e.band} ${e.component}`);
 }
});

test('labels parse as written: stacked, pointed and bare', () => {
 assert.deepEqual(parseLabel('U 5 B 6'), { bolt: 6, unbolt: true });
 assert.deepEqual(parseLabel('B.4'), { bolt: 4, unbolt: false });
 assert.deepEqual(parseLabel('B'), { bolt: 'bare', unbolt: false });
 assert.deepEqual(parseLabel('U 3'), { bolt: null, unbolt: true });
 assert.deepEqual(parseLabel(''), { bolt: null, unbolt: false });
});

test("F/021's columns agree with the simulator's trace wherever it records the reader's mark", () => {
 const s = sim.find((x: any) => x.sheet === 'F/021');
 let checked = 0;
 for (const c of F021) c.bands.forEach((b, i) => {
  const e = s.events.find((e: any) => e.band === String(i + 1) && e.component === c.name && e.observed && e.row === '1');
  if (!e) return;
  const moved = /arrow/.test(e.observed.row1);
  assert.equal(!!b.seen, moved, `${c.name} band ${i + 1}`);
  if (b.seen) assert.ok(e.observed.figure.replace(/\*/g, '').startsWith(b.seen.figure), `${c.name} band ${i + 1}: ${e.observed.figure}`);
  checked++;
 });
 assert.ok(checked >= 25, `only ${checked} cells cross-checked`);
});

test('the frozen predictions on F/021: M1 misses only the bare B of band 1; M0 misses every later motion with no label', () => {
 assert.deepEqual(tally(F021, 'persistent'), { hit: 42, miss: 2 });
 assert.deepEqual(tally(F021, 'stateless'), { hit: 28, miss: 16 });
 const missed = (r: 'persistent' | 'stateless') => F021.flatMap(c => predict(c, r).map((p, i) => verdict(p, c.bands[i].seen) === 'miss' ? `${c.name} ${i + 1}` : null)).filter(Boolean);
 assert.deepEqual(missed('persistent'), ['T2 1', 'T3 1']);
 assert.deepEqual(missed('stateless'), ['ap 2', 'ap 3', 'ap 4', '′P 2', '′P 3', '′g 2', '′g 3', '′g 4', 'T2 1', 'T2 2', 'T2 3', 'T2 4', 'T3 1', 'T3 2', 'T3 3', 'T3 4']);
 // Every arrow a known-platform prediction gets right carries F/013's lift (one figure, g band 3, written without its point).
 for (const c of F021) predict(c, 'persistent').forEach((p, i) => {
  const seen = c.bands[i].seen;
  if (p.kind !== 'moves' || !seen) return;
  const f = figure(seen.figure);
  if (f === null) assert.equal(`${c.name} ${i + 1} ${seen.figure}`, 'g 3 6'); else assert.equal(f, p.lift);
 });
});

test('platform 3 is bolted on F/021 by ″P, g1, ′P and ′p′p', () => {
 assert.deepEqual(boltedTo(3).map(x => x.part).sort(), ['g1', 'g1', '′P', '′p′p', '″P', '″P'].sort());
 assert.deepEqual(boltedTo(12), []);
});

test('the scores carry the result as written: 37 of 43 or 37 of 47, released 198 or 251', () => {
 assert.equal(PERSISTENCE.cropped.moved + PERSISTENCE.cropped.still, PERSISTENCE.cropped.cases);
 assert.equal(PERSISTENCE.empty.moved + PERSISTENCE.empty.still, PERSISTENCE.empty.cases);
 for (const k of ['cropped', 'empty'] as const) {
  const d = PERSISTENCE[k].byDesign;
  assert.equal(d.reduce((a, x) => a + x[1], 0), 37);
  assert.equal(d.reduce((a, x) => a + x[2], 0), PERSISTENCE[k].cases);
 }
 const text = JSON.stringify(babbageSeriesFRecord) + JSON.stringify(FOLIOS);
 for (const n of ['173 times out of 173', '168 times', '145 of the 150', '123 times out of 124', '37 times out of 43', '37 of 47', '28 by that table', '75 cases', '198 cases', '251 counting', '37 of 37', '102 times', '5 of 5', '42 of 42', '18 of 30', 'mostly by lifts', 'F/013’s table gives the platform bolted earlier', 'right on 6 of these cases (or 10)']) assert.ok(text.includes(n), n);
});

test('every crop exists, is in the manifest, and says what it shows; every folio names its crops', () => {
 const man = JSON.parse(readFileSync(new URL('../public/media/notebook/babbage-series-f/manifest.json', import.meta.url), 'utf8'));
 for (const [k, c] of Object.entries(FCROPS)) {
  assert.ok(existsSync(new URL(`../public${c.src}`, import.meta.url)), k);
  assert.ok(c.shows.length > 40 && c.shelfmark.length > 10, k);
  if (c.src.includes('babbage-series-f/')) assert.ok(man.some((m: any) => m.file === c.file && m.width === c.width && m.height === c.height), k);
 }
 for (const [k, f] of Object.entries(FOLIOS)) {
  for (const c of f.crops) assert.ok(FCROPS[c], `${k}: ${c}`);
  assert.ok(f.strips.length > 0 && f.question.endsWith('?'), k);
 }
});
