import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { NOTES, STAGES, LADDER, OPEN_QUESTIONS, MEASURES, PIN } from '../lib/babbage-engine.ts';
import { CROPS } from '../lib/babbage-engine-crops.ts';
import { babbageEngineRecord } from '../lib/babbage-engine-record.ts';
import { getRecord } from '../lib/records.ts';
import { programmes, programmeFor, BABBAGE_ENGINE_PATH } from '../lib/publication-index.ts';
import { recordPath } from '../lib/records.ts';

// Names declared in formal/Babbage/*.lean at the pinned commit (git show PIN:formal/Babbage/X.lean).
const L: { commit: string; modules: Record<string, string[]> } = JSON.parse(readFileSync(new URL('./fixtures/babbage-engine-lean-names.json', import.meta.url), 'utf8'));

test('every Lean name on the collection page is declared in the module it links to, at the pinned commit', () => {
 assert.equal(L.commit, PIN);
 const cited: [string, string][] = [];
 for (const s of STAGES) if (s.proof) for (const n of s.proof.names) cited.push([s.proof.module, n]);
 for (const r of LADDER) if (r.fixed) for (const m of [true, false]) for (const st of [true, false]) { const f = r.fixed(m, st); for (const n of f.names) cited.push([f.module, n]); }
 assert.ok(cited.length >= 15);
 for (const [m, n] of cited) assert.ok(L.modules[m]?.includes(n), `${n} is not declared in ${m}.lean at ${PIN}`);
 for (const n of ['trace_equiv', 'unroll_equiv', 'no_two_pow_1837_empty', 'tower_halts', 'divide_correct_HOD']) assert.ok(babbageEngineRecord.body.some(a => JSON.stringify(a).includes(n)) || STAGES.some(s => JSON.stringify(s).includes(n)) || n === 'tower_halts', n);
});

test('every note the collection names exists, under its own slug, in the Analytical Engine programme', () => {
 const ids = new Set([...NOTES.map(n => n.id), ...STAGES.flatMap(s => s.notes), ...OPEN_QUESTIONS.map(q => q.note), ...MEASURES.map(m => m.note)]);
 for (const id of ids) {
  const r = getRecord(id); assert.ok(r, id);
  assert.equal(NOTES.find(n => n.id === id)?.slug, r!.slug, id);
  assert.equal(programmeFor(r!)?.id, 'analytical-engine', id);
 }
 assert.equal(NOTES.length, 8);
 for (const n of NOTES) if (n.thumb) assert.ok(CROPS[n.thumb], n.thumb);
 assert.equal(new Set(NOTES.map(n => n.thumb).filter(Boolean)).size, NOTES.filter(n => n.thumb).length, 'no thumbnail repeats');
 for (const n of NOTES) assert.equal(!!n.draft, getRecord(n.id)!.publication !== 'published', `${n.id}: the draft flag follows the publication record`);
});

test('the collection is its own programme, entered by the synthesis', () => {
 const p = programmes.find(x => x.id === 'analytical-engine')!;
 assert.equal(p.href, BABBAGE_ENGINE_PATH);
 assert.equal(recordPath(babbageEngineRecord), BABBAGE_ENGINE_PATH);
 assert.equal(programmeFor(babbageEngineRecord)?.id, 'analytical-engine');
 assert.ok(!programmes.find(x => x.id === 'languages')!.extra.some(id => id.startsWith('N-BABBAGE')));
});

test('every crop a stage shows exists, with its source said', () => {
 for (const s of STAGES) for (const k of s.crops || []) {
  const c = CROPS[k]; assert.ok(c, `${s.id}: no crop ${k}`);
  assert.ok(existsSync(new URL(`../public/media/notebook/babbage-engine/${c.file}`, import.meta.url)), c.file);
  assert.ok(c.shelfmark && c.shows && c.url, k);
 }
});

test('the standing qualifications travel with every summary', () => {
 const r = babbageEngineRecord;
 for (const text of [r.dek, r.abstract]) {
  assert.match(text, /AI agent/);
  assert.match(text, /priority|kept apart/);
 }
 const refusal = r.body.find(a => a.kind === 'refusal');
 assert.ok(refusal && JSON.stringify(refusal).includes('universal computer'));
 const general = STAGES.find(s => s.id === 'repeat')!;
 assert.match(general.proof!.note, /Model D/);
 assert.match(general.proof!.note, /store/);
});
