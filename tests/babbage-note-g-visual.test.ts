import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { ALL, EXPECTED, FOLIOS, LEAN, LOVELACE_P730, PRINTED, PRINTED_RESULTS, ROWS, STAGES, groups, plain, runTable, type Changes, type Reading } from '../lib/babbage-note-g-visual.ts';
import { NCROPS } from '../lib/babbage-note-g-crops.ts';
import { NOTE_G_CORRECTED, noteGDeck } from '../lib/babbage-note-g-decks.ts';
import { babbageNoteGRecord } from '../lib/babbage-note-g-record.ts';
// The repository's machine, as the page runs it (public/demos/babbage-1843, copied from its web/ folder).
import { babbage } from '../public/demos/babbage-1843/worker.js';

const wasm = await WebAssembly.compile(readFileSync(new URL('../public/demos/babbage-1843/babbage.wasm', import.meta.url)));
const lean = JSON.parse(readFileSync(new URL('./fixtures/babbage-note-g-lean-names.json', import.meta.url), 'utf8'));

/** The machine's run of a deck under one configuration. */
function machine(deck: string, config: string) {
  const { out } = babbage(wasm, ['control', 'run', '-'], deck);
  const run = JSON.parse(out).runs.find((r: { config: string }) => r.config === config);
  assert.ok(run?.accepted, `${config} accepts the deck`);
  assert.equal(run.status, 'halts');
  return run as { store: Record<string, string>; cards: number };
}

/** The corrected deck with some of its three changes taken back out, as the repository ran them (note-g-table.md §7). */
function deckWith(c: Changes, n = 4): string {
  let d = n === 4 ? NOTE_G_CORRECTED : noteGDeck('A', n);
  if (!c.op4) d = d.replace('÷ v4 v5 > v11', '÷ v5 v4 > v11');
  if (!c.op24) d = d.replace(`- v${20 + n} v13 > v${20 + n}`, `+ v13 v${20 + n} > v${20 + n}`);
  if (!c.op21) {
    d = d.split('\n').filter(l => !['+ v22 0 > v14', '+ v23 0 > v15', '+ v24 0 > v16', '+ v15 0 > v14', '+ v16 0 > v15', '× v16 0 > v16'].includes(l)).join('\n');
    d = d.replace('× v14 v11 > v12', '× v22 v11 > v12');
  }
  return d.split('\n').filter(l => !l.startsWith('Expect')).join('\n');
}

const COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 21, 22, 23, 24, 25];
function sameStore(ours: ReturnType<typeof runTable>, theirs: Record<string, string>, what: string) {
  for (const c of COLUMNS) assert.equal(plain(ours.store[c] ?? { n: BigInt(0), d: BigInt(1) }), theirs[`v${c}`] ?? '0', `${what}: V${c}`);
}

test('the table run agrees with the repository’s machine, column for column: as printed, Reading A and Reading B, n = 1 to 5', () => {
  for (let n = 1; n <= 5; n++) {
    sameStore(runTable(n, 'A', PRINTED), machine(noteGDeck('printed', n), '1843').store, `printed n=${n}`);
    sameStore(runTable(n, 'A', ALL), machine(noteGDeck('A', n), '1843').store, `A n=${n}`);
    sameStore(runTable(n, 'B', ALL), machine(noteGDeck('B', n), '1843-B').store, `B n=${n}`);
  }
});

test('the five versions the repository ran at n = 4 agree with the machine and with its record', () => {
  for (const s of STAGES) {
    const ours = runTable(4, 'A', s.changes);
    sameStore(ours, machine(deckWith(s.changes), '1843').store, s.key);
    assert.equal(plain(ours.store[24]), s.result, s.key);
  }
  assert.deepEqual(STAGES.map(s => s.result), ['-95/126', '-1/2', '1/2', '1/30', '-1/30']);
});

test('the Numbers: as printed −3/2 … −241/90; corrected, under either reading, 1/6, −1/30, 1/42, −1/30, 5/66', () => {
  for (let n = 1; n <= 5; n++) {
    assert.equal(plain(runTable(n, 'A', PRINTED).store[20 + n]), PRINTED_RESULTS[n - 1]);
    for (const r of ['A', 'B'] as Reading[]) assert.equal(plain(runTable(n, r).store[20 + n]), EXPECTED[n - 1]);
  }
});

test('V₁₀ at the end: Reading A −2, −1, 0, 0, 0; Reading B 0 every time; the cycle passes n − 2 times', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(n => plain(runTable(n, 'A').store[10])), ['-2', '-1', '0', '0', '0']);
  assert.deepEqual([1, 2, 3, 4, 5].map(n => plain(runTable(n, 'B').store[10])), ['0', '0', '0', '0', '0']);
  assert.deepEqual([3, 4, 5].map(n => runTable(n, 'A').passes), [1, 2, 3]);
  assert.deepEqual([3, 4, 5].map(n => runTable(n, 'B').passes), [1, 2, 3]);
});

test('Reading B passes exactly the groups Lovelace lists on p 730; Reading A adds groups for n = 1 and 2', () => {
  for (let n = 1; n <= 5; n++) assert.deepEqual(groups(runTable(n, 'B')), LOVELACE_P730[n - 1], `B n=${n}`);
  for (let n = 3; n <= 5; n++) assert.deepEqual(groups(runTable(n, 'A')), LOVELACE_P730[n - 1], `A n=${n}`);
  assert.deepEqual(groups(runTable(1, 'A')), ['(1…7)', '(8…12)', '(13…23)', '(24, 25)']);
  assert.deepEqual(groups(runTable(2, 'A')), ['(1…7)', '(8…12)', '(13…23)', '(24, 25)']);
});

test('the plate’s rows are the transcription’s, 25 of them, Operation 4 as printed', () => {
  assert.equal(ROWS[3].statement, '= (2n − 1)/(2n + 1)');
  assert.ok(!/BigInt/.test(JSON.stringify(ROWS) + JSON.stringify(FOLIOS) + JSON.stringify(NCROPS) + readFileSync(new URL('../components/BabbageNoteGVisual.tsx', import.meta.url), 'utf8').replace(/BigInt\((0|1)\)/g, '')), 'no BigInt in any text');
  assert.deepEqual(ROWS.map(r => r.op), Array.from({ length: 25 }, (_, i) => i + 1));
  assert.equal(ROWS[3].acted, '²V₅ ÷ ²V₄');
  assert.equal(ROWS[23].acted, '⁴V₁₃ + ⁰V₂₄');
  assert.equal(ROWS[20].acted, '¹V₂₂ × ⁵V₁₁');
});

test('every theorem named is in formal/Babbage at a9a0b50, at the line linked', () => {
  assert.equal(lean.commit, 'a9a0b50');
  const named = Object.values(FOLIOS).flatMap(f => f.strips.flatMap(s => s.names ?? []));
  assert.ok(named.length >= 12);
  for (const n of named) assert.deepEqual(LEAN[n], lean.theorems[n], n);
});

test('every crop named exists, with its file on disk and a manifest entry', () => {
  const manifest = JSON.parse(readFileSync(new URL('../public/media/notebook/babbage-note-g/manifest.json', import.meta.url), 'utf8'));
  for (const f of Object.values(FOLIOS)) for (const k of f.crops) {
    const c = NCROPS[k];
    assert.ok(c, k);
    assert.ok(existsSync(new URL(`../public${c.src}`, import.meta.url)), c.src);
    if (c.src.includes('babbage-note-g/')) assert.ok(manifest.some((m: { file: string }) => m.file === c.file), c.file);
  }
});

test('the record keeps every figure, and quotes Card 23 as printed', () => {
  const text = JSON.stringify(babbageNoteGRecord) + JSON.stringify(FOLIOS);
  for (const s of ['−95/126', '−1/30', '1/42', '5/66', '−3/2', '−241/90', '3,720', '15d045d', '5cba933', 'Rojas', 'Bromley', 'Minsky', '−25621/630', 'Cards 11 and 7'])
    assert.ok(text.includes(s), s);
  assert.ok(!text.includes('Cards 7 and 12'));
});
