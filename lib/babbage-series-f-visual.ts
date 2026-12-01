/** "Babbage's 1836 Mechanical Notation", re-edited: the data behind the figures
 * beside Babbage's sheets, and what can be established on each folio, kind by
 * kind (RECORD, MODEL, OPEN; this note proves no theorem, and its evidence is a
 * frozen test, not a proof). Every figure is from the analytical-engine
 * repository at fa29a6a: F/013's platform heads (sources/notes/F013.md §2,
 * scripts/f_sim.py), F/021's labels (sources/notes/F021-F033-inputs.md §2) and
 * the row-1 marks of a reader shown neither rules nor predictions (sources/notes/F021-F033-arrows.md, F021).
 * The readings of the sheets are an AI agent's, unchecked by a person. */
import type { Folio } from "./babbage-drums-visual.ts";

export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "fa29a6a";
export const BLOB = `${REPO}/blob/${PIN}`;

/** F/013, 5 January 1836: the twelve platform heads, as signed figures. */
export const PLATFORMS: Record<number, number> = { 1: 1.1, 2: 0.6, 3: 1.1, 4: 0.6, 5: 0.4, 6: 0.2, 7: -0.2, 8: -0.4, 9: -0.6, 10: -1.1, 11: -0.6, 12: -1.1 };

/** A row-1 mark as the reader transcribed it: an up arrow with its figure as written, or nothing. */
export type Mark = { up: true; figure: string } | null;
export type Cell = { label: string; seen: Mark };
export type Column = { name: string; bands: Cell[] };

const up = (figure: string): Mark => ({ up: true, figure });

/** F/021, "Division without table", sheet 1 of 4, 13 January 1836: the eleven
 * columns that carry a B or U label, four bands (the sheet's never-labelled part
 * columns are left out). Labels as the inputs note gives them; marks as that reader gave them (a figure "6" or "45" was read with no point). Band 4 is cut
 * by the paper after row 1. */
export const F021: Column[] = [
  { name: "Axis A Ver", bands: [{ label: "B 5", seen: up(".4") }, { label: "U 5 B 6", seen: up(".2") }, { label: "U 6 B 5", seen: up(".4") }, { label: "U 5 B 6", seen: up(".2") }] },
  { name: "″P", bands: [{ label: "B 3", seen: up("1.1") }, { label: "U 3", seen: null }, { label: "B 3", seen: up("1.1") }, { label: "U 3", seen: null }] },
  { name: "pp", bands: [{ label: "", seen: null }, { label: "B 4", seen: up(".6") }, { label: "U 4", seen: null }, { label: "B 4", seen: up(".6") }] },
  { name: "ap", bands: [{ label: "B.4", seen: up(".6") }, { label: "", seen: up(".6") }, { label: "", seen: up(".6") }, { label: "", seen: up(".6") }] },
  { name: "g", bands: [{ label: "B 4", seen: up(".6") }, { label: "U 4", seen: null }, { label: "B 4", seen: up("6") }, { label: "U 4", seen: null }] },
  { name: "g1", bands: [{ label: "", seen: null }, { label: "B 3", seen: up("1.1") }, { label: "U 3", seen: null }, { label: "B 3", seen: up("1.1") }] },
  { name: "′P", bands: [{ label: "B 3", seen: up("1.1") }, { label: "", seen: up("1.1") }, { label: "", seen: up("1.1") }, { label: "U 3", seen: null }] },
  { name: "′p′p", bands: [{ label: "", seen: null }, { label: "", seen: null }, { label: "", seen: null }, { label: "B 3", seen: up("1.1") }] },
  { name: "′g", bands: [{ label: "B 1", seen: up("1.1") }, { label: "", seen: up("1.1") }, { label: "", seen: up("1.1") }, { label: "", seen: up("1.1") }] },
  { name: "T2", bands: [{ label: "B", seen: up(".45") }, { label: "", seen: up(".45") }, { label: "", seen: up("45") }, { label: "", seen: up(".45") }] },
  { name: "T3", bands: [{ label: "B", seen: up(".45") }, { label: "", seen: up(".45") }, { label: "", seen: up(".45") }, { label: "", seen: up(".45") }] },
];

export type Reading = "stateless" | "persistent";
/** What a reading predicts for one band, as the second test froze it (v2): a
 * motion by a platform's lift; a motion with a platform the sheet does not
 * number (a part bolted earlier by a bare B), the way not known; or no motion. */
export type Prediction =
  | { kind: "moves"; platform: number; lift: number }
  | { kind: "moves-unknown"; why: string }
  | { kind: "still"; why: string };

/** The labels of a band: a fresh "B k", a bare "B", a "U". */
export function parseLabel(label: string): { bolt: number | "bare" | null; unbolt: boolean } {
  const u = /\bU\b/.test(label);
  const m = label.match(/B\s*\.?\s*(\d+)/);
  return { bolt: m ? +m[1] : /\bB\b/.test(label) ? "bare" : null, unbolt: u };
}

/** Run one column, band by band, under a reading, as the frozen predictions
 * (v2) have it. M0, a label is one order: a part moves only in a band where a
 * fresh "B k" is written. M1, a bolt persists: a "B k" bolts the part to
 * platform k until a U, and while bolted it moves with k. Under both, v2
 * predicted no motion for a bare "B" in its own band, and no motion for a part
 * with no attachment, including a column with no label yet on the sheet. M1
 * predicts motion for a part bolted earlier by a bare B, its way unknown. */
export function predict(col: Column, reading: Reading): Prediction[] {
  let state: number | "bare" | "free" = "free";
  return col.bands.map(({ label }) => {
    const { bolt, unbolt } = parseLabel(label);
    if (unbolt) state = "free";
    if (bolt !== null) state = bolt;
    if (bolt === "bare") return { kind: "still", why: "a bare B: v2 predicted no motion" };
    if (reading === "stateless") {
      if (typeof bolt === "number") return { kind: "moves", platform: bolt, lift: PLATFORMS[bolt] };
      return { kind: "still", why: "no fresh B in this band" };
    }
    if (typeof state === "number") return { kind: "moves", platform: state, lift: PLATFORMS[state] };
    if (state === "bare") return { kind: "moves-unknown", why: "bolted earlier by a bare B: the platform, and so the way, unknown" };
    return { kind: "still", why: unbolt ? "a U in this band" : "not bolted" };
  });
}

/** The figure as a number, if it has its point (".6" → 0.6; "6" read with no point → null). */
export const figure = (f: string): number | null => f.includes(".") ? parseFloat(f) : null;

export type Verdict = "hit" | "miss";
/** A prediction against the row-1 mark: right if it said motion and an arrow is there (going the platform's way, where that is known), or no motion and nothing is. */
export function verdict(p: Prediction, seen: Mark): Verdict {
  if (p.kind === "still") return seen ? "miss" : "hit";
  if (p.kind === "moves-unknown") return seen ? "hit" : "miss";
  return seen && (p.lift > 0) === seen.up ? "hit" : "miss";
}

export function tally(cols: Column[], reading: Reading) {
  let hit = 0, miss = 0;
  for (const c of cols) predict(c, reading).forEach((p, i) => { if (verdict(p, c.bands[i].seen) === "hit") hit++; else miss++; });
  return { hit, miss };
}

/** The parts F/021 bolts to platform k, band by band, by a fresh "B k". */
export function boltedTo(k: number): { band: number; part: string }[] {
  const out: { band: number; part: string }[] = [];
  F021.forEach(c => c.bands.forEach((b, i) => { if (parseLabel(b.label).bolt === k) out.push({ band: i + 1, part: c.name }); }));
  return out;
}

/** The second held-out test, as scored (docs/predictions/held-out-2-result.md §2–3). */
export const PERSISTENCE = {
  cropped: { cases: 43, moved: 37, still: 6, byDesign: [["Division", 14, 16], ["Square root", 21, 24], ["Carriage", 2, 3]] as [string, number, number][] },
  empty: { cases: 47, moved: 37, still: 10, byDesign: [["Division", 14, 16], ["Square root", 21, 28], ["Carriage", 2, 3]] as [string, number, number][] },
  direction: [37, 37], lift: [28, 29],
  released: { cropped: [198, 198], empty: [251, 251] },
};

export const FOLIOS: Record<string, Folio> = {
  chart: {
    question: "Babbage heads band after band with “B 5”, “U 3”, “U 7 B 4”, and never says on these sheets what B and U mean. What do the labels do?",
    crops: ["f021-band1"],
    strips: [
      { kind: "record", text: "January 1836: a chart of the engine’s motions for one operation after another (multiplication with and without a table, division, square root, the ordinary cycle, carriage). Each column is a part: an axis, a pinion, a figure wheel. Many columns carry a label at the head of a band." },
      { kind: "model", text: "The rows are read as moments of the cycle: a short arrow in a row as the part moving up or down then, with a figure for how far; a double-headed arrow later in the band as its return." },
      { kind: "open", text: "What B and U stand for. Babbage does not say on these sheets." },
    ],
  },
  platforms: {
    question: "Babbage’s notebooks lock parts to numbered travelling platforms. Is “B k” the same act, written in a part’s column?",
    crops: ["v2p42", "a029", "f013"],
    strips: [
      { kind: "record", text: "Scribbling Book Vol. II p 42, December 1835 (between 21 and 23 Dec), for multiplication from a table: “Lock — centre pinion ⟨to N.o 3⟩ — carr. pin.s — on platform N.o 1”, “Lock — Step. Ax. [?S] to Pl. 4 — A2 to Pl. 6”, “Unlock — the 2 cent. pinion from P[?l]. 2”." },
      { kind: "record", text: "The history of the engine, written in 1836, says that in 1835 barrels “bolted the necessary axes to travelling platforms which being raised” gave their vertical motion, and records “a plan for locking axes to travelling platforms” (5 March 1835). A drawing of 4 February 1836 is headed “Method of bolting to platforms for vertical motion of Axes”." },
      { kind: "record", text: "The multiplication sheet of 5 January 1836 (F/013) heads twelve platform columns with signed figures: platform 3 +1.1, platform 7 −.2." },
      { kind: "model", text: "Read so, p 42 gives each step of the multiplication as parts locked to, or unlocked from, platforms named by number. The reading tested here: “B k” bolts the part to travelling platform k, and “U k” unbolts it; while bolted, the part moves as its platform moves, by the platform’s lift. Where a sheet has no platform heads, F/013’s are used." },
      { kind: "open", text: "The expansion of B and U is not written anywhere read here; the reading is of what the labels do. The notebook’s word is “lock”, and F/013 uses “L” for its lock columns: the letter B points to a later change of word or of mechanism (“bolt”), not to this page." },
    ],
  },
  tests: {
    question: "A reading built from the multiplication sheets will fit them. Does it predict sheets it has not seen?",
    crops: [],
    strips: [
      { kind: "model", text: "Rules of the second test: R1, a fresh “B k” moves its part in the band’s first row, the way and by the lift of platform k; R2, it returns when its platform returns; R3, a lone U does not move; R4, a part bolted by an earlier “B k” and not since unbolted moves again in any later band in which platform k moves, and a part with no attachment and no B stays still." },
      { kind: "model", text: "No held-out sheet numbers its platform columns, so v2 wrote R4’s condition as no motion: on these sheets R4 as written predicts exactly what M0 does. The persistence result is the comparison of two readings frozen in the protocol: M1, a bolt persists until a U, against M0, a label is one order." },
      { kind: "record", text: "The first test, on table division, got every direction right (42 of 42) and the lift 38 times, but its fixed rule for when a part returns failed (18 of 30), and was dropped. The second added persistence and replaced the fixed return row with the platform’s own return." },
      { kind: "record", text: "The second test’s program was revised once in its implementation (bare labels, conflicts, the carriage sheet’s mid-band labels, among others) before any part’s arrow was read; both versions were scored." },
    ],
  },
  fresh: {
    question: "If “B k” bolts a part to platform k, it should rise or fall in the band’s first row by k’s lift. Does it?",
    crops: ["f021-b1-left", "f021-b2-left"],
    strips: [
      { kind: "record", text: "Ten held-out sheets: division without a table (4), square root (4), the ordinary cycle, the notation of carriage. A part with a fresh “B k” moved in the band’s first row 173 times out of 173." },
      { kind: "record", text: "No held-out sheet heads its platforms, so direction and lift come from F/013’s table: it moved the way that table gives platform k 168 times, and by that table’s lift in 145 of the 150 cases where a figure is written. Its return, later in the band, went the other way 123 times out of 124." },
      { kind: "record", text: "A part carrying a U and no B did not move: 123 out of 123 (151 of 151 if the 28 such cells where the paper ends inside the first row are counted as not moving)." },
      { kind: "open", text: "For a fresh “B k” the label is in effect the prediction of motion, and the reader had the list of labels to find the columns: that part of the test is not blind to the label." },
    ],
  },
  persists: {
    question: "A part with no label in a band, bolted by a B in an earlier band and not unbolted since. Should it stay still, or move with its platform again?",
    crops: ["f021-b1-right", "f021-b2-right"],
    strips: [
      { kind: "record", text: "It moved 37 times out of 43: in division 14 of 16, in square root 21 of 24, in carriage 2 of 3. All 37 went the way F/013’s table gives the platform bolted earlier; of the 29 with a figure, 28 by that table’s lift. A part unbolted earlier and not bolted again never moved: 75 cases." },
      { kind: "record", text: "Where the paper ends inside the first row of a band, four more such parts show no arrow in what is visible; counted as not moving, it is 37 of 47. No part moved in a band where it had been released: 198 cases (251 counting those cells, which add 53)." },
      { kind: "record", text: "Three of the six that did not move are on one square-root sheet (F/029), where the reader found U labels over exactly those columns that the list of labels had missed; they are scored as failures, as frozen." },
      { kind: "record", text: "M0, in which only a fresh label moves a part, is right on 6 of these cases (or 10)." },
    ],
  },
  failed: {
    question: "What does the reading not explain?",
    crops: [],
    strips: [
      { kind: "record", text: "Every part with a bare “B”, no number, moved (37 of 37), mostly by 0.45 or 0.3, lifts that are not among the twelve platforms of 5 January; the revised program had predicted they would not, and that fails." },
      { kind: "record", text: "Parts with no label in the band and no earlier B move 102 times: 70 in columns never labelled on their sheet, among them the same three columns in every band of three division sheets, and 32 in columns labelled only later on it. A rule that an unlabelled part stays still fails, and the sheets are not self-contained." },
      { kind: "record", text: "On the carriage sheet, three “B 7”s in the middle of its bands go up, where F/013’s platform 7 goes down (its first-row “B 7” goes down, as the table says)." },
      { kind: "record", text: "In an exploratory check frozen with the predictions, F/032’s “L k” behaved as “B k” would (5 of 5), as December 1835’s “Lock … to Pl. 4” would suggest." },
      { kind: "open", text: "The rule that a part returns when its platform returns could not be tested: no held-out sheet numbers its platform columns." },
    ],
  },
  sim: {
    question: "Executed as state, band by band, what do the labels say each part does, and where do they stop saying?",
    crops: [],
    strips: [
      { kind: "model", text: "The simulator holds parts; numbered platforms, each with a displacement from a configuration; unknown resources, one for each bare B; bolts that persist until a U; and timed events, band by band, with the mid-band changes of the carriage sheet where they are written. It was written after the scoring." },
      { kind: "model", text: "Its choices for a bare B (it moves, to an unknown resource) and for carriage (no table adopted) follow the failures above. Returns are placed at the end of the band and marked unverified." },
      { kind: "open", text: "Left unknown rather than filled in: where a bare B goes, how far a carriage part moves, a part whose state at the start of a sheet is not known, and what the Lock columns do." },
    ],
  },
};
