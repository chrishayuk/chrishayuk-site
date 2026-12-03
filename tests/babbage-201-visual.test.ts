import test from "node:test";
import assert from "node:assert/strict";
import { multiply, divide, root, chance, rate, HITS, counts, allThree, FOLIOS, EXAMPLES } from "../lib/babbage-201-visual.ts";
import { TCROPS } from "../lib/babbage-201-crops.ts";
import { existsSync } from "node:fs";

const figs = (t: { figures: { figure: number }[] }) => t.figures.map(f => f.figure).join("");

test("the three January calculations come out as Babbage's charts give them", () => {
  const m = multiply(BigInt(1028), BigInt(201));
  assert.equal(String(m.result), "206628");
  assert.equal(figs(m), "201");
  const d = divide(BigInt(9889), BigInt(49));
  assert.equal(String(d.result), "201"); assert.equal(String(d.remainder), "40");
  assert.deepEqual(d.figures.map(f => String(f.overshoot)), ["4900", "490", "49"]);
  const r = root(BigInt(40601));
  assert.equal(String(r.result), "201"); assert.equal(String(r.remainder), "200");
  // F/026–029: subtract 1 and 3, 5 overshoots; 41 overshoots; 401, then 403 overshoots.
  assert.deepEqual(r.figures.map(f => [f.done.map(String), String(f.overshoot)]), [[["1", "3"], "5"], [[], "41"], [["401"], "403"]]);
});

test("the F/007 working: nine odd numbers at every figure, 19981 … 19997 then 19999", () => {
  const r = root(BigInt("999998000001"));
  assert.equal(String(r.result), "999999"); assert.equal(String(r.remainder), "0");
  assert.ok(r.figures.every(f => f.figure === 9));
  assert.deepEqual(r.figures[3].done.map(String), ["19981", "19983", "19985", "19987", "19989", "19991", "19993", "19995", "19997"]);
  assert.equal(String(r.figures[3].overshoot), "19999");
});

test("traces agree with ordinary arithmetic", () => {
  for (let i = 0; i < 300; i++) {
    const a = BigInt(Math.floor(Math.random() * 1e7)), b = BigInt(1 + Math.floor(Math.random() * 1e4));
    assert.equal(multiply(a, b).result, a * b);
    const d = divide(a, b);
    if (a >= b) { assert.equal(d.result, a / b); assert.equal(d.remainder, a % b); }
    const r = root(a);
    assert.ok(r.result * r.result <= a && (r.result + BigInt(1)) ** BigInt(2) > a);
    assert.equal(r.remainder, a - r.result * r.result);
  }
});

test("the survey's chance rates (§3.3) and the precomputed counts", () => {
  assert.deepEqual([3, 4, 5, 6].map(n => chance(n).toFixed(3)), ["0.036", "0.077", "0.125", "0.176"]);
  for (const n of [3, 4, 5]) assert.equal(rate(n), chance(n));
  assert.equal(HITS[3], 32);
});

test("the sensitivity table (§3.8) is reproduced", () => {
  const row = (a: "hand" | "mechanical" | "dropped", w: boolean) => { const c = counts(a, w); return `${c.a}/${c.m} ${c.c}/${c.h} ${c.p.toFixed(2)}`; };
  assert.equal(row("hand", false), "2/2 1/6 0.11");
  assert.equal(row("hand", true), "2/2 0/6 0.04");
  assert.equal(row("mechanical", false), "2/3 1/5 0.29");
  assert.equal(row("mechanical", true), "2/3 0/5 0.11");
  assert.equal(row("dropped", false), "2/2 1/5 0.14");
  assert.equal(counts("hand", false).expected.toFixed(2), "0.11");
  assert.equal(counts("mechanical", false).expected.toFixed(2), "0.29");
  assert.deepEqual(EXAMPLES.filter(e => allThree(e.n)).map(e => e.n), ["1021", "201", "10225"]);
});

test("every folio's crops exist", () => {
  for (const f of Object.values(FOLIOS)) for (const k of f.crops) assert.ok(TCROPS[k], k);
  for (const c of Object.values(TCROPS)) assert.ok(existsSync(`public${c.src}`), c.src);
});
