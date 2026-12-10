import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// The study's files are copied from chrishayuk/transformer-series (studies/02-representation/web).
const dir = new URL("../public/demos/representation/", import.meta.url);
const data = JSON.parse(readFileSync(new URL("data.json", dir), "utf8"));

test("every file the representation study loads is present", () => {
  for (const f of ["study.js", "compute.js", "data.json", "fr-embed.f32", "game.json", "fr-readout-word.f32", "bat.json"]) assert.ok(existsSync(new URL(f, dir)), f);
});

test("the word vectors file is the size data.json says", () => {
  const bytes = readFileSync(new URL("fr-embed.f32", dir)).length;
  assert.equal(bytes, data.embed.rows * data.embed.dims * 4);
});

test("the recorded numbers are the measured ones", () => {
  const near = (x: number, y: number) => Math.abs(x - y) < 5e-4;
  const play = data.jobs.find((j: { word: string }) => j.word === "play");
  assert.ok(near(play.role_cos.AB, -0.033) && near(play.role_cos.AC, 0.996));
  assert.equal(data.jobs.filter((j: { role_cos: { AB: number; AC: number } }) => j.role_cos.AB < j.role_cos.AC).length, 6);
  const lily = data.identity.names.find((n: { name: string }) => n.name === "lily");
  assert.equal(lily.top_whole[0][0], "max");
  assert.equal(lily.whole_rank, 26);
  assert.equal(data.identity.summary.whole_top, 0);
  assert.equal(data.identity.summary.own_top, 3);
});

test("the hidden-word game is E7's registered draw 0, and its readout table is the size game.json says", () => {
  const game = JSON.parse(readFileSync(new URL("game.json", dir), "utf8"));
  assert.deepEqual(game.challenges.map((c: { word: string }) => c.word), ["running", "important", "puppy"]);
  const first = (w: string) => game.challenges.find((c: { word: string }) => c.word === w).python.findIndex((s: { top: string[][] }) => s.top[0][0] === w) + 1;
  assert.equal(first("running"), 5);
  assert.equal(first("important"), 3);
  assert.equal(game.uses.taught[0][0], "to");
  assert.equal(readFileSync(new URL(game.uses.file, dir)).length, game.uses.rows * game.uses.unk.length * 4);
});

test("the bat panel's data is the study's twelve sentences, and Python's answers are cave: bird, ball: stick", () => {
  const bat = JSON.parse(readFileSync(new URL("bat.json", dir), "utf8"));
  assert.equal(bat.corpus.length, 12);
  assert.equal(bat.python["the bird flew with the bat"][0], "bird");
  assert.equal(bat.python["lily hit the ball with the bat"][0], "stick");
});
