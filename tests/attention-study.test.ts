import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// The study's files are copied from chrishayuk/transformer-series (studies/01-attention/web).
const dir = new URL("../public/demos/attention/", import.meta.url);
const json = (name: string) => JSON.parse(readFileSync(new URL(name, dir), "utf8"));

test("every file the attention playground loads is present", () => {
  for (const f of ["findread.wasm", "worker.js", "wasi.js", "playground.js", "source.json", "gpt2-recorded.json"]) assert.ok(existsSync(new URL(f, dir)), f);
});

test("the code shown is the code that runs", () => {
  const s = json("source.json");
  assert.match(s.attention.code, /^fn attention\(/);
  assert.match(s.softmax.code, /^fn softmax\(/);
  assert.match(s.qlm_strength.code, /tot \/ \(tot \+ 1\.0\)/);
  assert.match(s.qlm_read.code, /ValueKind::Successor/);
});

test("the replayed GPT-2 runs are the recorded numbers", () => {
  const arms = Object.fromEntries(json("gpt2-recorded.json").arms.map((a: { id: string }) => [a.id, a]));
  const near = (x: number, y: number) => Math.abs(x - y) < 5e-4;
  assert.ok(near(arms.base.p_snake, 0.9667));
  assert.ok(near(arms.five.p_snake, 0.0183) && near(arms.five.p_red, 0.2135));
  assert.ok(near(arms.keys.p_snake, 0.9653));
  assert.ok(near(arms.keys.attention.L5H5[7], 0.8231), "one head looks elsewhere: L5H5 moves to rice");
});
