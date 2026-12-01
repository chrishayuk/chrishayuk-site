import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { run, alignChart, subNoCarry, overshoots } from '../lib/babbage-arithmetic.ts';
import { CHARTS, FOLIOS, LEAN, PREVENTED_ON_CHART, WEEK, toWheel, showWheel, rows, giverAfter, carriage, hodCage } from '../lib/babbage-arithmetic-visual.ts';
import { ACROPS } from '../lib/babbage-arithmetic-crops.ts';

// Theorem names and lines read from formal/Babbage/{Mill,Overshoot,SRT}.lean at the pinned commit.
const lean = JSON.parse(readFileSync(new URL('./fixtures/babbage-arithmetic-lean-names.json', import.meta.url), 'utf8'));

let seed = 1836;
const rnd = (n: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
const num = (k: number) => Array.from({ length: k }, () => rnd(10)).join('');

test('nine rows of subtraction are the repository port’s subtraction without carriage', () => {
 for (let t = 0; t < 500; t++) {
  const a = toWheel(num(6), 6), b = toWheel(num(6), 6);
  const w = rows(b, a, 9, 'sub');
  const [fig, warn] = subNoCarry(a, b);
  assert.deepEqual(w.fig, fig); assert.deepEqual(w.warn, warn);
  assert.deepEqual(giverAfter(b, 9), [0, 0, 0, 0, 0, 0]);
  assert.equal(hodCage(w) >= 0, overshoots(fig, warn));
 }
});

test('carriage after the rows gives the sum or difference, checked afterwards with ordinary arithmetic', () => {
 for (let t = 0; t < 500; t++) {
  const A = num(5), B = num(5);
  const a = toWheel(A, 6), b = toWheel(B, 6);
  const s = carriage(rows(b, a, 9, 'add'), 'add');
  assert.equal(Number(showWheel(s.rounds.at(-1) ?? rows(b, a, 9, 'add').fig)), Number(A) + Number(B));
  const d = carriage(rows(b, a, 9, 'sub'), 'sub');
  const after = Number(showWheel(d.rounds.at(-1) ?? rows(b, a, 9, 'sub').fig));
  assert.equal(d.out, Number(A) < Number(B));
  assert.equal(after, d.out ? 1e6 + Number(A) - Number(B) : Number(A) - Number(B));
 }
});

test('the primitives figure: give off and retain keeps 1028; the third division band leaves 06189 with H-OD prevented', () => {
 const g = rows(toWheel('1028', 5), toWheel('0', 5), 9, 'add');
 assert.equal(showWheel(g.fig), '01028');
 const w = rows(toWheel('4900', 5), toWheel('89', 5), 9, 'sub');
 assert.equal(showWheel(w.fig), '06189');
 assert.ok(hodCage(w) >= 0);
});

test('H-OD agrees with “Carriage prevented” on all twelve subtractions of the two charts', () => {
 let n = 0, agree = 0;
 for (const op of ['div', 'sqrt'] as const) {
  const c = CHARTS[op], r = run(op, c.a, c.d, c.setup, 'prevent');
  assert.equal(alignChart(r.states, [...c.states]).hits, 11);
  r.states.forEach(([what], k) => {
   const m = /^subtract (\d+)/.exec(what);
   if (!m) return;
   const prev = k === 0 ? toWheel(c.a, c.setup.cages) : toWheel(r.states[k - 1][1], c.setup.cages);
   const [fig, warn] = subNoCarry(prev, toWheel(m[1], c.setup.cages));
   n++; if ((hodCage({ fig, warn }) >= 0) === (PREVENTED_ON_CHART[op] as readonly number[]).includes(k + 1)) agree++;
  });
 }
 assert.deepEqual([n, agree], [12, 12]);
});

test('the three ways score 11, 8 and 5 on both charts', () => {
 for (const op of ['div', 'sqrt'] as const) {
  const c = CHARTS[op];
  assert.deepEqual((['prevent', 'restore', 'feel'] as const).map(w => alignChart(run(op, c.a, c.d, c.setup, w).states, [...c.states]).hits), [11, 8, 5]);
 }
});

test('the week’s afterwards checks hold', () => {
 for (const w of WEEK) assert.ok(w.check().ok, w.op);
});

test('every theorem named on the page is at its module and line at the pinned commit', () => {
 assert.equal(lean.commit, '7d8e681');
 for (const [name, where] of Object.entries(LEAN)) assert.deepEqual(where, lean.theorems[name], name);
 for (const f of Object.values(FOLIOS)) for (const s of f.strips) for (const n of s.names ?? []) assert.ok(LEAN[n], `${n} is linked`);
});

test('every crop a folio names exists, with its file', () => {
 for (const [key, f] of Object.entries(FOLIOS)) for (const k of f.crops) {
  assert.ok(ACROPS[k], `${key}: crop ${k}`);
  assert.ok(existsSync(new URL(`../public${ACROPS[k].src}`, import.meta.url)), ACROPS[k].src);
 }
});
