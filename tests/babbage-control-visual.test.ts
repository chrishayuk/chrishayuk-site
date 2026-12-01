import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { FOLIOS, LEAN, axisSteps, towerPasses, traceCards } from '../lib/babbage-control-visual.ts';
import { CCROPS } from '../lib/babbage-control-crops.ts';

// Theorem names and lines read from formal/Babbage at the pinned commit (a9093f5).
const B = (x: number) => BigInt(x);
const lean = JSON.parse(readFileSync(new URL('./fixtures/babbage-control-lean-names.json', import.meta.url), 'utf8'));

test('the axis of 7 March: n on the axis gives n operations, then a running up to 999', () => {
 for (let n = 0; n <= 6; n++) {
  const s = axisSteps(n);
  assert.equal(s.filter(x => x.event === 'operate').length, n);
  assert.deepEqual(s.at(-1), { axis: '999', event: 'run-up' });
  assert.equal(s[0].axis, String(n).padStart(3, '0'));
 }
});

test('the tower deck: from the store 2, 4, 16, 65536, then 2^65536; from a card 2^c every pass', () => {
 const b = towerPasses(5, 'store', 0);
 assert.deepEqual(b.slice(0, 4).map(p => p.value), [B(2), B(4), B(16), B(65536)]);
 assert.equal(b[4].value, null); assert.equal(b[4].figures, 19729);
 const a = towerPasses(5, 'card', 4);
 assert.ok(a.every(p => p.value === B(16)));
});

test('December 1837: the counted group passes n times (n + 1 under the other reading), then the deck halts', () => {
 for (let w = 1; w <= 5; w++) {
  const z = traceCards({ arrangement: '1837', w, target: 2, runUp: 'zero', withB: false });
  assert.equal(z.end, 'halts'); assert.deepEqual(z.passes, [w]);
  // In December 1837 every backing goes to the first card, whatever target is asked for.
  assert.ok(z.steps.filter(s => s.note.startsWith('unity subtracted')).every(s => s.note.endsWith('card A')));
  const m = traceCards({ arrangement: '1837', w, target: 0, runUp: 'minus-one', withB: false });
  assert.equal(m.end, 'halts'); assert.deepEqual(m.passes, [w + 1]);
 }
});

test('card (b): the deck never halts by passing its last card; S puts one more on the wheels each round', () => {
 const t = traceCards({ arrangement: '1837', w: 2, target: 0, runUp: 'zero', withB: true, limit: 60 });
 assert.equal(t.end, 'runs on');
 assert.deepEqual(t.passes.slice(0, 3), [2, 3, 4]);
});

test('30 May 1838: backing to B repeats B and C only', () => {
 const t = traceCards({ arrangement: '1838', w: 3, target: 1, runUp: 'zero', withB: false });
 assert.equal(t.end, 'halts');
 assert.equal(t.steps.filter(s => s.card === 0).length, 1);
 assert.equal(t.steps.filter(s => s.card === 1).length, 3);
});

test('every theorem named on the page is at its module and line at the pinned commit', () => {
 assert.equal(lean.commit, 'a9093f5');
 for (const [name, where] of Object.entries(LEAN)) assert.deepEqual(where, lean.theorems[name], name);
 for (const f of Object.values(FOLIOS)) for (const s of f.strips) for (const n of s.names ?? []) assert.ok(LEAN[n], `${n} is linked`);
});

test('every crop a folio names exists, with its file', () => {
 for (const [key, f] of Object.entries(FOLIOS)) for (const k of f.crops) {
  assert.ok(CCROPS[k], `${key}: crop ${k}`);
  assert.ok(existsSync(new URL(`../public${CCROPS[k].src}`, import.meta.url)), CCROPS[k].src);
 }
});
