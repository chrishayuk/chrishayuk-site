// "Where is the multiplier?": the bands as Babbage wrote them agree with the
// controller; the multiplier comes back as 201; every theorem named exists at
// the pin; every crop exists, with its manifest entry.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { BANDS, START, MULTIPLICAND, LEAN, FOLIOS, apply, figures } from '../lib/babbage-mill-visual.ts';
import { MCROPS } from '../lib/babbage-mill-crops.ts';
import { multiply } from '../lib/babbage-mill.ts';
import { babbageMillRecord } from '../lib/babbage-mill-record.ts';

test('the six bands as written agree with the controller run on 1028 × 201', () => {
  const run = multiply(MULTIPLICAND, '201', 6);
  assert.deepEqual(BANDS.map(b => b.kind), run.bands.map(b => b.kind));
  assert.deepEqual(BANDS.map(b => b.product), run.bands.map(b => b.product));
  assert.deepEqual(BANDS.map(b => b.product), ['000000', '001028', '002056', '020560', '205600', '206628']);
});

test('each band is the only one of add and step that gives the next product, and the multiplier comes back as 201', () => {
  let p = START;
  for (const b of BANDS) {
    assert.equal(apply(b.kind, p), b.product, `band ${b.n}`);
    assert.notEqual(apply(b.kind === 'add' ? 'step' : 'add', p), b.product, `band ${b.n} is not ambiguous`);
    p = b.product;
  }
  assert.deepEqual(figures(BANDS.map(b => b.kind)), [2, 0, 1]);
  assert.deepEqual(figures(['step', 'add', 'step', 'step', 'add', 'add', 'add']), [1, 0, 3]);
});

test('every theorem the strips name is in Mill.lean at the pin, at its line', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/babbage-mill-lean-names.json', import.meta.url), 'utf8'));
  assert.equal(fx.pin, '1f06d8e');
  for (const [n, line] of Object.entries(LEAN)) assert.equal(fx.theorems[n], line, n);
  for (const f of Object.values(FOLIOS)) for (const s of f.strips) for (const n of s.names ?? []) assert.ok(n in LEAN, n);
});

test('every crop exists, matches its manifest entry, and every folio crop is defined', () => {
  const dir = new URL('../public/media/notebook/babbage-mill/', import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL('manifest.json', dir), 'utf8'));
  for (const c of Object.values(MCROPS)) {
    assert.ok(existsSync(new URL(c.file, dir)), c.file);
    const m = manifest.find((e: any) => e.file === c.file);
    assert.ok(m, `${c.file} in manifest`);
    assert.deepEqual([m.width, m.height], [c.width, c.height], c.file);
    assert.ok(m.zoom_path && m.region.length === 4, c.file);
  }
  for (const b of BANDS) assert.ok(MCROPS[b.crop], b.crop);
  for (const f of Object.values(FOLIOS)) for (const k of f.crops) assert.ok(MCROPS[k], k);
});

test('the note keeps its qualifications and has no review disclaimer', () => {
  const all = JSON.stringify(babbageMillRecord) + JSON.stringify(FOLIOS) + JSON.stringify(MCROPS);
  assert.ok(!/by a person|unchecked/i.test(all));
  for (const q of ['not a blind test', 'argued, not proved', 'not a mechanism', 'AI agent']) assert.ok(all.includes(q), q);
});
