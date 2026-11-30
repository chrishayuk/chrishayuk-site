import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runDrum, deckStore, sameStore, assumptions, changesBetween, changesWhenFlipped, INPUTS, LEAN_FILE, NAME_FILE, PENDING, type Fixture, type Switches } from '../lib/babbage-drums.ts';
import { babbageDrumsRecord } from '../lib/babbage-drums-record.ts';
import { notebookConclusions } from '../lib/notebook-conclusions.ts';

// The repository's own runs (analytical-engine examples/before_punched_card.rs), copied unedited.
const F: Fixture = JSON.parse(readFileSync(new URL('../public/demos/babbage-punched-card/before-punched-card.json', import.meta.url), 'utf8'));

test('the data is from the commit the note cites', () => {
 assert.equal(F.commit, 'aec7f6c');
 assert.ok(JSON.stringify(babbageDrumsRecord).includes('/blob/aec7f6c'));
});

test('a separate interpreter re-runs the drum traces of the two-media panel step for step', () => {
 assert.equal(F.media.length, 2);
 for (const m of F.media) {
  const steps = m.drum.slice(0, m.length).map(d => d.text);
  const ts = runDrum(steps, deckStore(m.text), m.drum.length);
  assert.equal(ts.length, m.drum.length, m.name);
  m.drum.forEach((d, i) => {
   assert.ok(sameStore(d.store, ts[i].store), `${m.name} step ${i + 1}`);
   assert.equal(d.results, ts[i].results.length);
   assert.equal(d.failed, null);
  });
  assert.deepEqual(ts.at(-1)!.results, m.cardsMedium.results, m.name);
 }
});

test('drum and first cards agree after n steps and n + ⌊n / L⌋ cards, as trace_equiv states', () => {
 for (const m of F.media) {
  const L = m.length;
  assert.equal(m.cards.length, m.drum.length + Math.floor(m.drum.length / L));
  for (let n = 1; n <= m.drum.length; n++) assert.ok(sameStore(m.drum[n - 1].store, m.cards[n + Math.floor(n / L) - 1].store), `${m.name} n = ${n}`);
  const drumOut = m.drum.map(d => d.result).filter(Boolean), cardOut = m.cards.map(c => c.result).filter(Boolean);
  assert.deepEqual(drumOut, cardOut);
  assert.ok(m.cards.filter(c => c.card === L + 1).every(c => c.text.startsWith('back to the first card')));
 }
});

/** The counter machine of the panel, run directly: 0: dec c1 → 1 else 2; 1: inc c0 → 0; 2: halt. */
function machine([c0, c1]: number[]): number[] {
 let q = 0;
 for (;;) {
  if (q === 0) { if (c1 > 0) { c1--; q = 1; } else q = 2; }
  else if (q === 1) { c0++; q = 0; }
  else return [c0, c1];
 }
}

test('the counter machine as drum steps: no conditional instruction, re-run step for step, trap only under Model D', () => {
 assert.ok(F.counter.length >= 3);
 for (const c of F.counter) {
  const label = c.input.join(',');
  for (const s of c.steps) assert.match(s, /^(repeat [+−×÷] v\d+ \S+ times v\d+|[+−×÷] \S+ \S+ > v\d+)$/, `${label}: ${s}`);
  assert.ok(c.steps.some(s => /^repeat .* times v\d+$/.test(s)), 'a count read from the store');
  assert.ok(!c.deck.split('\n').some(l => /^(set|ahead)\b|\bif\b/.test(l)), 'the compiled deck has no combinatorial card and no conditional card');
  const ts = runDrum(c.steps, deckStore(c.deck), c.trace.length + 50);
  assert.equal(ts.length, c.trace.length, `${label}: the run fails exactly where the repository's does`);
  c.trace.forEach((d, i) => assert.ok(sameStore(d.store, ts[i].store), `${label} step ${i + 1}`));
  assert.equal(ts.at(-1)!.failed, c.trace.at(-1)!.failed);
  assert.equal(c.off.ending.kind, 'failed');
  assert.equal(c.on.ending.kind, 'trap');
  assert.equal(c.off.steps, c.trace.length);
  assert.equal(c.on.steps, c.off.steps);
  assert.ok(sameStore(c.on.store, c.off.store), 'Model D reads the same state; it changes only what the ending means');
  const counters = c.layout.counters.map(v => Number(c.on.store[v] ?? '0'));
  assert.deepEqual(counters, c.machine, label);
  assert.deepEqual(counters, machine(c.input), label);
  assert.deepEqual(c.earlier.map(e => e.config), ['drum-1835', 'drums-1836-02']);
 }
});

test('the lever: the same nine cards at every pass, card 2 addressing the column of the pass', () => {
 const L = F.lever;
 assert.equal(L.first.length, 9);
 assert.equal(L.first[1], '+ @g 0 > v2');
 assert.equal(L.trace.length, 90);
 for (const t of L.trace.filter(t => t.card === 2)) assert.equal(t.acted, `+ v${10 + 2 * (t.pass - 1)} 0 > v2`);
 assert.deepEqual(L.results.slice(0, 4), ['Aa', 'Aa^2 + Ab', '2Aab + Aa^3 + Ac', '2Aac + 3Aa^2b + Aa^4 + Ab^2 + Ad']);
 assert.equal(L.ending.kind, 'stopped');
});

test('the matrix: refusals, endings and results as the repository gives them', () => {
 const keys = F.configs.map(c => c.key);
 assert.deepEqual(keys, ['drum-1835', 'drums-1836-02', 'drums-1836-03', 'cards-1836', '1836-07', '1836-07-L', '1837-12']);
 const deck = (n: string) => F.matrix.find(d => d.name === n)!;
 const ok = (n: string) => deck(n).runs.filter(r => r.accepted).map(r => r.config);
 assert.deepEqual(ok('no5-1836-07'), ['1836-07']);
 assert.deepEqual(ok('no5-lever'), ['1836-07-L']);
 assert.deepEqual(ok('window-lever'), ['1836-07-L']);
 assert.deepEqual(ok('drum-multiply-table-1836'), keys.slice(2));
 assert.deepEqual(ok('sum-1837'), ['1837-12']);
 assert.deepEqual(ok('no5-recurrence-1835'), keys);
 assert.deepEqual(ok('no5-1836-07-unrolled'), keys);
 for (const d of F.matrix) for (const r of d.runs) {
  if (!r.accepted) { assert.ok(r.refusal); continue; }
  if (['drum-1835', 'drums-1836-02', 'drums-1836-03', 'cards-1836'].includes(r.config)) assert.ok(['stopped', 'failed'].includes(r.ending!.kind), `${d.name} ${r.config}: a drum never halts`);
 }
 // the drums of March 1836 and the first cards: the same results and endings on every deck
 for (const d of F.matrix) {
  const a = d.runs.find(r => r.config === 'drums-1836-03')!, b = d.runs.find(r => r.config === 'cards-1836')!;
  assert.equal(a.accepted, b.accepted, d.name);
  if (a.accepted) { assert.deepEqual(a.results, b.results); assert.deepEqual(a.ending, b.ending); assert.equal(a.steps, b.steps); }
 }
 const no5 = deck('no5-1836-07').runs.find(r => r.config === '1836-07')!;
 assert.deepEqual([no5.cardTimes, no5.passes, no5.calcs, deck('no5-1836-07').cards, deck('no5-1836-07-unrolled').cards], [90, 10, 4, 19, 74]);
 assert.equal(deck('no5-recurrence-1835').cards, 12);
});

// The declarations of each Lean file at the pinned commit, generated from the sources by
// `git -C analytical-engine show aec7f6c:formal/Babbage/X.lean` (see the fixture's `generator`).
const DECLS: { commit: string; files: Record<string, string[]> } = JSON.parse(readFileSync(new URL('./fixtures/babbage-drums-lean-names.json', import.meta.url), 'utf8'));
const declared = (n: string) => Object.entries(DECLS.files).filter(([, ns]) => ns.includes(n)).map(([f]) => f);

test('every Lean name cited is declared, at the pinned commit, in the file it links to', () => {
 assert.equal(DECLS.commit, F.commit);
 assert.deepEqual([...PENDING], [], 'no name is cited ahead of its proof');
 for (const [n, f] of Object.entries(NAME_FILE)) {
  assert.ok(LEAN_FILE[f].endsWith(`/formal/Babbage/${f}.lean`), n);
  assert.ok(DECLS.files[f]?.includes(n), `${n} is not declared in ${f}.lean at ${DECLS.commit}`);
 }
 // every snake_case name in the note's text is a declared name, or one of the pending ones
 const text = JSON.stringify(babbageDrumsRecord).replace(/https?:\/\/\S+?(?=["\s])/g, '');
 for (const n of new Set(text.match(/\b[a-z][a-z0-9]*(?:_[A-Za-z0-9]+)+\b/g) ?? [])) {
  if (PENDING.has(n)) continue;
  assert.ok(declared(n).length, `${n}, cited in the note, is not declared in a Lean file at ${DECLS.commit}`);
  if (n in NAME_FILE) assert.ok(declared(n).includes(NAME_FILE[n]), n);
 }
});

const settings: Switches[] = [true, false].flatMap(store => [true, false].flatMap(modelD => INPUTS.map(i => ({ store, modelD, input: i.key }))));

test('the assumptions panel: universality proved only with both assumptions, every name a theorem of the repository', () => {
 for (const s of settings) {
  const { store, modelD, input } = s;
  const lines = assumptions(s);
  const general = lines.find(l => l.topic === 'The March 1836 drums, general?')!;
  assert.equal(general.status, store && modelD ? 'PROVED' : modelD ? 'OPEN' : 'DOES NOT HOLD');
  assert.equal(general.names.includes('drum_trap_iff'), store && modelD);
  const lever = lines.find(l => l.topic === 'The lever, inputs in fixed columns')!;
  assert.equal(lever.status, store && modelD ? 'ARGUED' : !store && !modelD ? 'OPEN' : 'NOT EXAMINED');
  const dec = lines.find(l => l.topic === 'December 1837 against July 1836')!;
  assert.equal(dec.status, input === 'store' ? 'DOES NOT HOLD' : input === 'both' || store ? 'PROVED' : 'NOT EXAMINED');
  if (input === 'wheels' && store) assert.ok(dec.names.includes('sep_wheels_only') && /never sees n/.test(dec.text));
  if (input === 'both' && store) assert.ok(dec.names.includes('sep_store') && /n in v0 and on the combinatorial wheels, for both sides/.test(dec.text) && /lever is not covered/.test(dec.text));
  assert.doesNotMatch(lines.map(l => l.text).join(' '), /whether or not a trap ends the run/);
  for (const l of lines) for (const n of l.names) assert.ok(n in NAME_FILE, n);
  for (const key of ['store', 'modelD'] as const) for (const c of changesWhenFlipped(s, key)) assert.notEqual(c.from, c.to);
  for (const i of INPUTS) for (const c of changesBetween(s, { ...s, input: i.key })) assert.notEqual(c.from, c.to);
 }
 assert.deepEqual(changesWhenFlipped({ store: true, modelD: true, input: 'both' }, 'modelD').map(c => c.topic), ['The March 1836 drums, general?', 'The lever, inputs in fixed columns']);
});

test('wherever the conditional theorem is summarised, its assumptions go with it', () => {
 const r = babbageDrumsRecord;
 for (const text of [r.dek, r.abstract, r.share!.x!, notebookConclusions['N-BABBAGE-DRUMS'].takeaway]) {
  assert.match(text, /store/, text);
  assert.match(text, /Model D/, text);
  assert.match(text, /unbounded/, text);
  assert.match(text, /Minsky/, text);
  assert.match(text, /idealised/, text);
 }
 for (const text of [r.dek, r.abstract, r.share!.x!]) assert.match(text, /not a claim/i);
 assert.match(r.share!.x!, /was to be ordered by drums/);
 assert.ok([...r.share!.x!].length <= 280, `${[...r.share!.x!].length} characters`);
 assert.match(r.abstract, /AI agent/);
 assert.match(r.abstract, /low-legibility/);
 assert.doesNotMatch(JSON.stringify(r), /Babbage (had|built) a universal computer/i);
});

test('the re-edited folios: every crop exists with its source, and every name links to its Lean file', async () => {
 const { FOLIOS } = await import('../lib/babbage-drums-visual.ts');
 const { DCROPS } = await import('../lib/babbage-drums-crops.ts');
 const { existsSync } = await import('node:fs');
 for (const [key, f] of Object.entries(FOLIOS)) {
  assert.ok(f.question.endsWith('?'), key);
  for (const c of f.crops) {
   assert.ok(DCROPS[c], `${key}: no crop ${c}`);
   assert.ok(existsSync(new URL(`../public${DCROPS[c].src}`, import.meta.url)), DCROPS[c].src);
   assert.ok(DCROPS[c].shelfmark && DCROPS[c].shows && DCROPS[c].url, c);
  }
  for (const s of f.strips) for (const n of s.names ?? []) assert.ok(n in NAME_FILE, `${key}: ${n} has no Lean file`);
 }
 // the conditional result keeps its conditions wherever it is stated
 const general = JSON.stringify(FOLIOS.general);
 for (const w of ['Model D', 'store', 'unbounded', 'Minsky', 'not a claim that Babbage designed']) assert.ok(general.includes(w), w);
 assert.match(JSON.stringify(FOLIOS.studs), /interpretation/);
 assert.match(JSON.stringify(FOLIOS.july), /whole unbounded store/);
});
