/** "Two readings of Ada Lovelace's Note G", folio by folio: what the plate and
 * the text print (the crops), the question it raises, and what can be
 * established, kept apart as RECORD, MODEL, PROOF and OPEN. The strips carry
 * every condition the 1.0 text carried; the acts in
 * lib/babbage-note-g-record.ts are the short account.
 *
 * The table below is the plate's six left-hand columns as transcribed in
 * sources/notes/note-g-table.md of the analytical-engine repository at PIN,
 * and `runTable` is that table run on exact fractions, card for card as the
 * decks control/note-g-printed.txt, note-g-corrected.txt and
 * note-g-reading-b.txt run it. tests/babbage-note-g-visual.test.ts runs those
 * decks on the repository's own machine (public/demos/babbage-1843) and checks
 * that every column agrees. Theorem names are checked against formal/Babbage
 * at PIN (tests/fixtures/babbage-note-g-lean-names.json). Readings of the
 * plate and the text are an AI agent's, unchecked by a person. */
import type { Folio } from "./babbage-drums-visual.ts";

export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "a9a0b50";
export const BLOB = `${REPO}/blob/${PIN}`;

/** Each theorem named on the page, with its module and line at PIN. */
export const LEAN: Record<string, [string, number]> = {
  step43_lift: ["Note43", 94],
  run43_lift: ["Note43", 105],
  halts43: ["Note43", 489],
  machine_halts_of_43: ["Note43", 514],
  deck43_plain: ["Note43", 606],
  deck43_accepted: ["Note43", 624],
  deck43_refused: ["Note43", 639],
  haltsB: ["Note43", 873],
  machine_halts_of_B: ["Note43", 881],
  deckB_plain: ["Note43", 958],
  deckB_accepted: ["Note43", 980],
  deckB_refused: ["Note43", 1000],
  run_expand: ["Multi", 70],
};

export const leanHref = (name: string) => {
  const [m, line] = LEAN[name];
  return `${BLOB}/formal/Babbage/${m}.lean#L${line}`;
};

export const LEAN_HREFS: Record<string, string> = Object.fromEntries(Object.keys(LEAN).map(n => [n, leanHref(n)]));

/* ── Exact fractions ──────────────────────────────────────────────────────── */

export type Fr = { n: bigint; d: bigint };
const abs = (x: bigint) => (x < BigInt(0) ? -x : x);
const gcd = (a: bigint, b: bigint): bigint => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a || BigInt(1); };
export const fr = (n: bigint | number, d: bigint | number = BigInt(1)): Fr => {
  let N = BigInt(n), D = BigInt(d);
  if (D === BigInt(0)) throw new Error("division by zero");
  if (D < BigInt(0)) { N = -N; D = -D; }
  const g = gcd(N, D);
  return { n: N / g, d: D / g };
};
const ZERO = fr(0);
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
/** As the machine prints a number: "-95/126", "0", "3". */
export const plain = (x: Fr) => (x.d === BigInt(1) ? `${x.n}` : `${x.n}/${x.d}`);
/** As the page prints it, with a true minus sign. */
export const show = (x: Fr) => plain(x).replace("-", "−");

/* ── The plate, as printed (six left-hand columns) ────────────────────────── */

export type Row = { op: number; sign: string; acted: string; receiving: string; statement: string };

/** sources/notes/note-g-table.md §3, as printed, "(sic)" where the plate prints so. */
export const ROWS: Row[] = [
  { op: 1, sign: "×", acted: "¹V₂ × ¹V₃", receiving: "¹V₄, ¹V₅, ¹V₆", statement: "= 2n" },
  { op: 2, sign: "−", acted: "¹V₄ − ¹V₁", receiving: "²V₄", statement: "= 2n − 1" },
  { op: 3, sign: "+", acted: "¹V₅ + ¹V₁", receiving: "²V₅", statement: "= 2n + 1" },
  { op: 4, sign: "÷", acted: "²V₅ ÷ ²V₄", receiving: "¹V₁₁", statement: "= (2n − 1)/(2n + 1)" },
  { op: 5, sign: "÷", acted: "¹V₁₁ ÷ ¹V₂", receiving: "²V₁₁", statement: "= ½ · (2n − 1)/(2n + 1)" },
  { op: 6, sign: "−", acted: "⁰V₁₃ − ²V₁₁", receiving: "¹V₁₃", statement: "= −½ · (2n − 1)/(2n + 1) = A₀" },
  { op: 7, sign: "−", acted: "¹V₃ − ¹V₁", receiving: "¹V₁₀", statement: "= n − 1 (= 3)" },
  { op: 8, sign: "+", acted: "¹V₂ + ⁰V₇", receiving: "¹V₇", statement: "= 2 + 0 = 2" },
  { op: 9, sign: "÷", acted: "¹V₆ ÷ ¹V₇", receiving: "³V₁₁", statement: "= 2n/2 = A₁" },
  { op: 10, sign: "×", acted: "¹V₂₁ × ³V₁₁", receiving: "¹V₁₂", statement: "= B₁ · 2n/2 = B₁A₁" },
  { op: 11, sign: "+", acted: "¹V₁₂ + ¹V₁₃", receiving: "²V₁₃", statement: "= −½ · (2n − 1)/(2n + 1) + B₁ · 2n/2" },
  { op: 12, sign: "−", acted: "¹V₁₀ − ¹V₁", receiving: "²V₁₀", statement: "= n − 2 (= 2)" },
  { op: 13, sign: "−", acted: "¹V₆ − ¹V₁", receiving: "²V₆", statement: "= 2n − 1" },
  { op: 14, sign: "+", acted: "¹V₁ + ¹V₇", receiving: "²V₇", statement: "= 2 + 1 = 3" },
  { op: 15, sign: "÷", acted: "²V₆ ÷ ²V₇", receiving: "¹V₈", statement: "= (2n − 1)/3" },
  { op: 16, sign: "×", acted: "¹V₈ × ³V₁₁", receiving: "⁴V₁₁", statement: "= 2n/2 · (2n − 1)/3" },
  { op: 17, sign: "−", acted: "²V₆ − ¹V₁", receiving: "³V₆", statement: "= 2n − 2" },
  { op: 18, sign: "+", acted: "¹V₁ + ²V₇", receiving: "³V₇", statement: "= 3 + 1 = 4" },
  { op: 19, sign: "÷", acted: "³V₆ ÷ ³V₇", receiving: "¹V₉", statement: "= (2n − 2)/4" },
  { op: 20, sign: "×", acted: "¹V₉ × ⁴V₁₁", receiving: "⁵V₁₁", statement: "= 2n/2 · (2n − 1)/3 · (2n − 2)/4 = A₃" },
  { op: 21, sign: "×", acted: "¹V₂₂ × ⁵V₁₁", receiving: "⁰V₁₂ (sic)", statement: "= B₃ · 2n/2 · (2n − 1)/3 · (2n − 2)/3 (sic) = B₃A₃" },
  { op: 22, sign: "+", acted: "²V₁₂ + ²V₁₃", receiving: "³V₁₃", statement: "= A₀ + B₁A₁ + B₃A₃" },
  { op: 23, sign: "−", acted: "²V₁₀ − ¹V₁", receiving: "³V₁₀", statement: "= n − 3 (= 1)" },
  { op: 24, sign: "+", acted: "⁴V₁₃ + ⁰V₂₄", receiving: "¹V₂₄", statement: "= B₇" },
  { op: 25, sign: "+", acted: "¹V₁ + ¹V₃", receiving: "¹V₃", statement: "= n + 1 = 4 + 1 = 5" },
];

/* ── The table run ────────────────────────────────────────────────────────── */

/** Which of the three changes of note-g-table.md §6 are made. */
export type Changes = { op4: boolean; op21: boolean; op24: boolean };
export const PRINTED: Changes = { op4: false, op21: false, op24: false };
export const ALL: Changes = { op4: true, op21: true, op24: true };

/** The five versions the repository ran at n = 4 (note-g-table.md §7), in its order. */
export const STAGES: { key: string; label: string; changes: Changes; result: string }[] = [
  { key: "printed", label: "AS PRINTED", changes: PRINTED, result: "-95/126" },
  { key: "4", label: "OPERATION 4", changes: { op4: true, op21: false, op24: false }, result: "-1/2" },
  { key: "4-24", label: "OPERATIONS 4 AND 24", changes: { op4: true, op21: false, op24: true }, result: "1/2" },
  { key: "4-21", label: "OPERATIONS 4 AND 21", changes: { op4: true, op21: true, op24: false }, result: "1/30" },
  { key: "all", label: "ALL THREE", changes: ALL, result: "-1/30" },
];

export type Reading = "A" | "B";
export type Step =
  | { kind: "op"; op: number; pass: number; wrote: number[]; zeroed: number[]; store: Record<number, Fr> }
  | { kind: "course"; after: number; text: string; store: Record<number, Fr> };
export type Run = { steps: Step[]; store: Record<number, Fr>; result: number; passes: number; ops: number };

/** B₁, B₃, B₅, B₇ with the signs of the text's equation (4), given as data for the earlier Numbers. */
const B = [fr(1, 6), fr(-1, 30), fr(1, 42), fr(-1, 30)];
/** Lovelace's B(2n − 1) for n = 1 to 5. */
export const EXPECTED = ["1/6", "-1/30", "1/42", "-1/30", "5/66"];
/** The table as printed (Reading A), n = 1 to 5 (the 1.0 note). */
export const PRINTED_RESULTS = ["-3/2", "-1/2", "-11/30", "-95/126", "-241/90"];

/** Run Lovelace's table for the Number n (1 to 5) under a reading, with the
 * given changes, as the repository's decks do. Under Reading B every change is
 * made (control/note-g-reading-b.txt); the table as printed is run only under
 * Reading A. Operation 24 puts its result on V(20 + n). */
export function runTable(n: number, reading: Reading, changes: Changes = ALL, limit = 400): Run {
  if (reading === "B" && !(changes.op4 && changes.op21 && changes.op24)) throw new Error("Reading B is run only with the three changes");
  const R = 20 + n;
  const V: Record<number, Fr> = { 1: fr(1), 2: fr(2), 3: fr(n) };
  for (let k = 1; k < n; k++) V[20 + k] = B[k - 1];
  const get = (c: number) => V[c] ?? ZERO;
  const steps: Step[] = [];
  let pass = 0, ops = 0;
  const snap = () => ({ ...V });
  const op = (o: number, f: () => Fr, to: number[], zero: number[] = []) => {
    const r = f();
    for (const c of to) V[c] = r;
    for (const c of zero) V[c] = ZERO;
    ops++;
    steps.push({ kind: "op", op: o, pass: o >= 13 && o <= 23 ? pass : 0, wrote: to, zeroed: zero, store: snap() });
  };
  const course = (after: number, text: string) => steps.push({ kind: "course", after, text, store: snap() });
  const ending = () => {
    op(24, () => (changes.op24 ? sub(get(R), get(13)) : add(get(13), get(R))), [R], [13]);
    op(25, () => add(get(1), get(3)), [3], [6, 7]);
  };
  op(1, () => mul(get(2), get(3)), [4, 5, 6]);
  op(2, () => sub(get(4), get(1)), [4]);
  op(3, () => add(get(5), get(1)), [5]);
  op(4, () => (changes.op4 ? div(get(4), get(5)) : div(get(5), get(4))), [11], [5, 4]);
  op(5, () => div(get(11), get(2)), [11]);
  op(6, () => sub(get(13), get(11)), [13], [11]);
  op(7, () => sub(get(3), get(1)), [10]);
  if (reading === "B" && get(10).n === BigInt(0)) { course(7, "V₁₀ is zero: the forward course, on from Operation 24"); ending(); return done(); }
  if (reading === "A" && get(10).n === BigInt(0)) course(7, "V₁₀ is zero, but this arrangement has no forward course: the cards go on");
  op(8, () => add(get(2), get(7)), [7]);
  op(9, () => div(get(6), get(7)), [11]);
  op(10, () => mul(get(21), get(11)), [12]);
  op(11, () => add(get(12), get(13)), [13], [12]);
  op(12, () => sub(get(10), get(1)), [10]);
  let count = 0;
  if (reading === "B") {
    if (get(10).n === BigInt(0)) { course(12, "V₁₀ is zero: the forward course, on from Operation 24"); ending(); return done(); }
    count = Number(get(10).n);
    course(12, `the combinatorial card puts V₁₀ = ${count} on the wheels`);
  } else if (get(10).n === BigInt(0)) course(12, "V₁₀ is zero, but this arrangement has no forward course: the cards go on");
  for (;;) {
    pass++;
    op(13, () => sub(get(6), get(1)), [6]);
    op(14, () => add(get(1), get(7)), [7]);
    op(15, () => div(get(6), get(7)), [8]);
    op(16, () => mul(get(8), get(11)), [11], [8]);
    op(17, () => sub(get(6), get(1)), [6]);
    op(18, () => add(get(1), get(7)), [7]);
    op(19, () => div(get(6), get(7)), [9]);
    op(20, () => mul(get(9), get(11)), [11], [9]);
    op(21, () => mul(get(changes.op21 ? 21 + pass : 22), get(11)), [12]);
    op(22, () => add(get(12), get(13)), [13], [12]);
    op(23, () => sub(get(10), get(1)), [10]);
    if (reading === "A") {
      const v = get(10);
      if (v.n > BigInt(0)) { course(23, `V₁₀ = ${show(v)}, greater than zero: back to Operation 13`); }
      else { course(23, `V₁₀ = ${show(v)}: no backing; on to Operation 24`); break; }
    } else {
      count--;
      if (count > 0) course(23, `unity from the wheels, ${count} left: back to Operation 13`);
      else { course(23, "the wheels run up: on to Operation 24"); break; }
    }
    if (ops > limit) throw new Error("too many operations");
  }
  ending();
  return done();
  function done(): Run { return { steps, store: snap(), result: R, passes: pass, ops }; }
}

/** Which groups of operations a run passes, in order, as Lovelace writes them on p 730. */
export function groups(run: Run): string[] {
  const out: string[] = [];
  let last = "";
  for (const s of run.steps) {
    if (s.kind !== "op") continue;
    const g = s.op <= 7 ? "(1…7)" : s.op <= 12 ? "(8…12)" : s.op <= 23 ? "(13…23)" : "(24, 25)";
    if (g !== last || (g === "(13…23)" && s.op === 13)) out.push(g);
    last = g;
  }
  // "2(13…23)" for two passes running together.
  const merged: string[] = [];
  for (const g of out) {
    const prev = merged.at(-1);
    if (g === "(13…23)" && prev && /^\d*\(13…23\)$/.test(prev)) merged[merged.length - 1] = `${(parseInt(prev) || 1) + 1}(13…23)`;
    else merged.push(g);
  }
  return merged;
}

/** Lovelace's own lists of operations, p 730, for B₁, B₃, B₅, B₇, and Σ(+1)ⁿ⁻² for the fifth. */
export const LOVELACE_P730 = [
  ["(1…7)", "(24, 25)"],
  ["(1…7)", "(8…12)", "(24, 25)"],
  ["(1…7)", "(8…12)", "(13…23)", "(24, 25)"],
  ["(1…7)", "(8…12)", "2(13…23)", "(24, 25)"],
  ["(1…7)", "(8…12)", "3(13…23)", "(24, 25)"],
];

/* ── The folios ───────────────────────────────────────────────────────────── */

export const FOLIOS: Record<string, Folio> = {
  courses: {
    question: "Lovelace says a result chooses between two courses. Which result, and what are the courses?",
    crops: ["p728-courses", "p730-v10"],
    strips: [
      { kind: "record", text: "In the pages of Babbage’s Sketch Books and drawings read for these notes, up to April 1842, no result of the mill chooses which cards act next: a loop runs a number of times fixed before it starts. Menabrea’s account of 1842 states it as a principle: if a remainder is nothing, “the mill will order other cards” (p 687)." },
      { kind: "record", text: "Note G works a case. Operation 7 “must either bring out a result equal to zero (if n = 1); or a result greater than zero … and the engine follows the one or the other of the two courses just explained, contingently on the one or the other result of Operation 7” (p 728). For n = 1 the engine “would have to put B₁ on V₂₁; and then either to stop altogether, or to begin Operations 1, 2 … 7 all over again”. “V₁₀ always decides which of two courses the succeeding processes are to follow, by feeling for the value of n through means of a subtraction” (pp 730–731)." },
      { kind: "record", text: "How the engine would do it is not described until Babbage’s Passages from the Life of a Philosopher (1864)." },
    ],
  },
  readings: {
    question: "The repetition of 13 to 23: does the test end it, or is it counted?",
    crops: ["plate-ops-21-23", "p730-cycles", "p728-card-23"],
    strips: [
      { kind: "record", text: "Explicit: a test that chooses between two courses. Under Operation 23 the plate prints “Here follows a repetition of Operations thirteen to twenty-three.” P 730 writes the operations for B₇ as “(1…7), (8…12), 2(13…23), (24, 25)” and, for any Number, “Σ(+1)ⁿ⁻²(13…23)”; Note E says the limits “regulate how often this backward rotation is to be repeated”. P 728: “Card 23 has the office of Cards 11 and 7 to perform”, as printed." },
      { kind: "model", text: "A reading: the tests are Operations 7, 12 and 23, so “11” looks like a slip for “12” (the repository’s transcription says so). Version 1.0 gave the sentence with the slip already corrected; 1.1 quotes the page as printed." },
      { kind: "model", text: "Reading A: the repetition of 13 to 23 goes on until V₁₀ comes to zero, a cycle a result ends: a backing that a result makes effective. Reading B: the repetition is counted, as Lovelace’s Σ(+1)ⁿ⁻² suggests, and the test only chooses a step forward, the course that finishes a Number. Each is built as its own arrangement of the engine’s cards (1843 and 1843-B), beside the dated arrangements of the Sketch Books, which are left as they were." },
      { kind: "open", text: "Which is right. The text supports both. The archive reading judges Reading A the closer fit, since Note G describes no counter and the test is repeated at every pass." },
    ],
  },
  printed: {
    question: "Run Lovelace’s table exactly as printed. Does it give B₇?",
    crops: ["plate-head", "plate-ops-1-7", "plate-ops-8-12", "plate-ops-13-25"],
    strips: [
      { kind: "record", text: "A table of 25 operations that computes B₇, a Bernoulli number in her numbering: −1/30 (B₈ in modern numbering). Transcribed from the original camera image of the plate in the Natural History Museum’s copy (archive.org scientificmemoir03memo, leaf 754), 4,368 pixels across with the plate about 2,200 of them, twice the width of the plate in the processed scans. The Wikisource transcription is wrong in several cells. Two cells of the six left-hand columns could not be read with certainty, the working columns were read only where cited, and only one printed copy of the plate has been read." },
      { kind: "model", text: "One card for each operation, with its columns as printed. A card of its own restores a column to zero where the table says it becomes ⁰V; none of these changes the result in a run. The data are V₁ = 1, V₂ = 2, V₃ = n, and the earlier Numbers given on V₂₁ to V₂₃, as the table assumes, with the signs of the text’s equation (4); the text says the table itself considers only magnitudes (p 727). The repetition is done as Reading A, and Operations 7 and 12 have no forward course: the subtractions are made and the cards go on." },
      { kind: "record", text: "Run as printed, n = 4, it gives −95/126 on V₂₄. For n = 1 to 5 as printed: −3/2, −1/2, −11/30, −95/126 and −241/90. Wikipedia (secondary) gives −25621/630 for the uncorrected program; no combination of the three changes reproduced it." },
    ],
  },
  changes: {
    question: "What does each change do, and what kind of change is it?",
    crops: ["plate-op-4", "p728-b5", "plate-ops-24-25"],
    strips: [
      { kind: "record", text: "Operation 4 is printed ²V₅ ÷ ²V₄, where the plate’s own statement of results and its V₁₁ column give (2n − 1)/(2n + 1), that is V₄ ÷ V₅; so it is read as an error in the printed table, already reported (Wikipedia, a secondary source; Wikisource silently corrects it)." },
      { kind: "record", text: "P 728: the repetition needs “the one exception of Operation 21, which will of course need B₅ (from V₂₃) instead of B₃ (from V₂₂)”; pp 729–730, Operation 21 always takes “its factor from a column one in advance of that which it used the previous time”, provided for “in arranging the recurring group (or cycle) of Variable-cards”. The plate shows only the first pass. P 727: “we are not considering the signs of any of the B’s”. (Pp 727 and 729 are quoted from the Wikisource transcription, not checked against the scan.)" },
      { kind: "model", text: "Operation 4: V₄ ÷ V₅, an error corrected. Operation 21: an adaptation to this machine, which cannot advance a variable card: six cards not in the table copy V₂₂, V₂₃, V₂₄ to working columns V₁₄ to V₁₆ before the cycle and shift them down one after each Operation 21. It works up to n = 5. Operation 24: B₇ is minus the sum (equation 9), so ⁰V₂₄ − ⁴V₁₃ for the printed +: a convention the text owns to. Not three errors by Lovelace." },
      { kind: "record", text: "At n = 4: Operation 4 alone gives −1/2; with Operation 24 as well, 1/2; with Operation 21 instead, 1/30; all three, −1/30. With all three the program gives 1/42, −1/30 and 5/66 for n = 3, 4 and 5, repeating the cycle n − 2 times, as her Σ(+1)ⁿ⁻² says." },
    ],
  },
  smallest: {
    question: "For n = 1 and n = 2 Lovelace says the engine does not go on past Operation 7, or 12. Which reading does that?",
    crops: ["p728-courses", "p730-cycles"],
    strips: [
      { kind: "record", text: "Both readings give the right Number for n = 1 to 5: 1/6, −1/30, 1/42, −1/30 and 5/66. They differ inside." },
      { kind: "model", text: "Reading B: the tests at Operations 7 and 12 are the forward courses the text describes for n = 1 and n = 2; the repetition is counted, here from the n − 2 that Operation 12 has just put on V₁₀. Where the count comes from is not in the text; it is a choice of the encoding (a combinatorial card puts Operation 12’s result on the wheels). V₁₀ ends at zero every time." },
      { kind: "model", text: "Reading A: there is no way to step forward, so for n = 1 and n = 2 the deck runs operations the engine would skip, and V₁₀ ends at −2 and −1; those runs stop only because a negative number lets the cards go on (an idealisation: in the intended run the tested number is never negative)." },
      { kind: "open", text: "That makes Reading B the more faithful for the two smallest cases. It does not settle which reading is right; the archive reading judges Reading A the closer fit overall: Note G describes no counter, and the test is repeated at every pass." },
    ],
  },
  readingA: {
    question: "Under Reading A, is that one card enough to make the engine general?",
    crops: ["plate-ops-21-23"],
    strips: [
      { kind: "model", text: "Add one card to the arrangement of 30 May 1838: a backing made effective while a column holds a number greater than zero (configuration 1843). The card is a reconstruction of the primitive Note G describes, not a mechanism Babbage drew. As in the earlier notes, numbers and the store are of unbounded size, a modern idealisation; the general theorems are over whole numbers." },
      { kind: "proof", text: "Every deck of the older arrangements runs as before.", names: ["step43_lift", "run43_lift"] },
      { kind: "proof", text: "Every counter machine translates into a deck that halts, by passing its last card, exactly when the machine halts, and gives off its counters.", names: ["halts43", "machine_halts_of_43"] },
      { kind: "proof", text: "The deck uses nothing else: only operation cards, result cards and the new backing, so no counted loop, no combinatorial card, no repetition card. 1843 accepts it and no arrangement without the new card does (near-definitional: the deck contains the card).", names: ["deck43_plain", "deck43_accepted", "deck43_refused"] },
      { kind: "model", text: "So no count is set inside its own loop, and the deck halts by passing its last card, not by a stop at 1 ÷ 0." },
      { kind: "record", text: "Two counters compute every partial computable function, with inputs and outputs coded as powers of primes (Minsky, 1967; cited, not formalised)." },
      { kind: "model", text: "So, given Minsky’s theorem, under Reading A this machine is general with only the test Note G describes." },
    ],
  },
  readingB: {
    question: "Under Reading B the test only steps forward. What else does it need?",
    crops: ["p162-card-b"],
    strips: [
      { kind: "record", text: "Sketch Book Vol. III p 162 (December 1837, dated by the history sheet N/004): at the end of the second group “another card must be inserted (b) which always orders the backing of operation cards”." },
      { kind: "open", text: "A step forward changes no number and only moves on, so with every backing counted the bounds of the counted arrangements still hold. That is argued, not proved." },
      { kind: "model", text: "Configuration 1843-B: the forward course added as one card, ahead if a column is zero, a reconstruction like Reading A’s card; numbers and the store unbounded, as there." },
      { kind: "proof", text: "A step forward past the card that always backs is a loop a result ends: every counter machine runs again, halting exactly when the machine halts.", names: ["haltsB", "machine_halts_of_B"] },
      { kind: "proof", text: "Its deck has only operation cards, result cards, the forward course and one unconditional backing; every arrangement with backing cards accepts it with the new card, the arrangement of December 1837 included, and none without the card does (definitional: the deck contains the card).", names: ["deckB_plain", "deckB_accepted", "deckB_refused"] },
      { kind: "model", text: "So, given Minsky’s theorem, the conclusion holds under either reading. What differs is the older card it needs: none under Reading A, the unconditional backing of 1837 under Reading B. Once that card is admitted the result is close to immediate." },
    ],
  },
  rojas: {
    question: "Is a general Analytical Engine new?",
    crops: [],
    strips: [
      { kind: "record", text: "No. Rojas argued it in 2024, assuming, after Bromley (2000), a test for zero that backs both strings of cards by amounts punched on cards, and building indirect addressing and a Turing machine with a finite tape on it, in prose. That result is his. Bromley’s paper could not be read (paywalled; known only through Rojas and Wikipedia)." },
      { kind: "record", text: "What this note adds is narrower: the primitive taken from one passage of Note G and read two ways, a backward test only under one reading and a forward one with the 1837 backing under the other; no counted mechanism or indirect addressing; both translations proved in Lean; and Lovelace’s program run on the same machine." },
    ],
  },
};
