/** "Where Babbage's 1836 count comes from decides what his engine could
 * compute", folio by folio: what Babbage wrote (the crops), the question it
 * raises, and what can be established, kept apart as RECORD, MODEL, PROOF and
 * OPEN. The strips carry every condition the 1.0 text carried; the acts in
 * lib/babbage-control-record.ts are the short account. Theorem names are
 * checked against formal/Babbage at the pinned commit
 * (tests/fixtures/babbage-control-lean-names.json). Readings are an AI
 * agent's, unchecked by a person. */
import type { Folio } from "./babbage-drums-visual.ts";

export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "a9093f5";
export const BLOB = `${REPO}/blob/${PIN}`;

/** Each theorem named on the page, with its module and line at PIN. */
export const LEAN: Record<string, [string, number]> = {
  out_le_tower: ["Separation", 179],
  no_tetration_eventually: ["Separation", 250],
  tower_halts: ["Tower", 114],
  no_pentation: ["GrowthStore", 348],
  no_tetration_rat: ["RatSize", 131],
  no_pentation_rat: ["RatSize", 140],
  no_tetration_reach: ["Trap", 176],
  no_pentation_reach: ["Trap", 203],
  compile_halts: ["Minsky", 940],
  machine_halts_of_compile: ["Minsky", 950],
  compile_refused: ["Minsky", 1038],
  compile_accepted: ["Minsky", 1027],
  trap_halts: ["Trap", 407],
  machine_halts_of_trap: ["Trap", 414],
  trapDeck_accepted: ["Trap", 590],
  trapDeck_constReps: ["Trap", 599],
  trapDeck_refused_1837: ["Trap", 612],
  trapDeck37_accepted: ["Trap", 658],
  trap37_halts: ["Trap", 501],
  machine_halts_of_trap37: ["Trap", 508],
  trapDeck37_not_constReps: ["Trap", 673],
  halt_within_1837: ["Classes", 216],
  out_le_dexp_1837: ["Classes", 279],
  no_triple_exp_1837: ["Classes", 343],
  tripleDeck_constReps: ["Classes", 436],
  triple_halts_1838: ["Classes", 446],
  tripleDeck_accepted: ["Classes", 414],
  tripleDeck_refused_1837: ["Classes", 431],
  no_tet_exp_1837: ["Classes", 484],
  tet_exp_halts_1838: ["Classes", 559],
  tetDeck_accepted: ["Classes", 512],
};

export const leanHref = (name: string) => {
  const [m, line] = LEAN[name];
  return `${BLOB}/formal/Babbage/${m}.lean#L${line}`;
};

/** The same links as a plain map, for client components. */
export const LEAN_HREFS: Record<string, string> = Object.fromEntries(Object.keys(LEAN).map(n => [n, leanHref(n)]));

export const FOLIOS: Record<string, Folio> = {
  axis: {
    question: "The number of repetitions is “given” and “variable”. Where does it come from?",
    crops: ["p84"],
    strips: [
      { kind: "record", text: "Scribbling Book Vol. II p 84, 7 March 1836: “When any operation is to be terminated ~~or at~~ after a given ⟨variable⟩ number of repetitions, let the number of rep.ns be put on an axis having a carriage connected with it. Then … ⟨by a register axis⟩ subtr.g unity ⟨previous⟩ each operation a running up will take place at end and thus the op.n be suspended.” “variable” is written above the line, in the same ink; “by” in the interlineation is uncertain." },
      { kind: "model", text: "Rule 3, from the page: one operation is repeated the number of times put on an axis; unity is subtracted before each operation, and the running up ends the repetition, so n on the axis gives n operations. Whether the axis runs up on coming to 0 or on passing it, the page does not say; the three-figure axis that runs up to 999 in the figure is an illustration of the model’s rule. That a count of 0 performs no operation is an idealisation: the page does not say." },
      { kind: "open", text: "The page says the number varies from one use to the next. It does not say where it comes from: from a card punched in advance, or from a number the engine has itself computed and holds in its store. The study reads it both ways: repetition counts from number cards (Model A) or from the store (Model B)." },
    ],
  },
  control: {
    question: "What could a card make the engine do, at each date the pages give?",
    crops: ["p161", "p162", "p164"],
    strips: [
      { kind: "record", text: "Sketch Book Vol. III pp 161–162, undated; 11 December 1837 from the history sheet N/004. Combinatorial figure wheels on the counting carriage axis; when they “have run up by coming to 0” they throw out the tooth that backs the operation cards “to 0”. “Any numbers may be transferred from the combinatorial cards to the combinatorial wheels.” The cards fall in two groups: a card between them orders the backing, but “this order becomes ineffective if the combinatorial wheels have run up”; a card (b) at the end of the second group “always orders the backing”." },
      { kind: "record", text: "Vol. III p 162: the numbers on the wheels “may be computed by the constant part of formula cards”; p 164: the combinatorial cards “give off to the combinatorial wheels the number of repetitions of operations to be made”. Reverse p 74, under “30 May” (no year; an earlier reverse page, p 60, has “13 Jan” and “13 March 1838”, so the year is inferred as 1838): “3 wanting tooth wheels each of which can be set to back any No of cards”." },
      { kind: "record", text: "Every arrangement found sets a count before the group of cards it counts (December 1837, 30 May 1838, L/023); no page forbids the other arrangement either. Up to April 1842 no page read lets a result of the mill choose between cards, or decide whether a backing happens, except a variant of 25 June 1839 (Vol. IV p 12), not adopted, within one long addition. In every arrangement found, a computed number is put on the wheels before the group it counts." },
      { kind: "model", text: "A machine with only these rules, each fixed in writing as what a page says, a reading of a page that allows more than one, or a modern idealisation such as numbers and a store of unbounded size (docs/semantics.md). A reading: with n on the wheels, a counted group passes n times. On 8 June 1838 Babbage wrote “reduced to zero or to −1 (runs up)”, so he had not settled it; the other reading gives n + 1, and no theorem depends on the choice. A reading: no combinatorial card among the cards a counted backing sends back over. A reading: “computed” (p 162) is read as computed in the store, so a combinatorial card puts a number on the wheels from the card itself or from the store." },
    ],
  },
  conjecture: {
    question: "Can a deck of these dates that halts compute 2↑↑n, 2 raised to itself n times?",
    crops: [],
    strips: [
      { kind: "model", text: "The first conjecture said no. A deck of six cards, accepted by the arrangement of December 1837, refutes it: each pass makes 2^x by one multiplication repeated x times, the count x read from the store, so each pass raises 2 to the number the last pass made. With 4 on the wheels it gives 65,536; with 5 the number is too large for the machine in the page, though not for the proof." },
      { kind: "proof", text: "December 1837 accepts the deck, and for every n ≥ 1 put on the wheels it halts with the single result 2↑↑n (whole numbers).", names: ["tower_halts"] },
      { kind: "model", text: "It works only because the machine, as first built, read a repetition count from the store. The conjecture was withdrawn in the repository, with the date, rather than quietly replaced (docs/expressiveness.md)." },
      { kind: "open", text: "The page of 7 March 1836 allows that reading and does not require it." },
    ],
  },
  readings: {
    question: "If the count comes from a card, how far can the machine go? And if it comes from the store?",
    crops: [],
    strips: [
      { kind: "proof", text: "Model A, repetition counts from number cards only (the wheels may still take computed numbers): everything a halting deck gives off is below a tower of 2s whose height is fixed by the deck, so for every n from some point on it does not give 2↑↑n.", names: ["out_le_tower", "no_tetration_eventually"] },
      { kind: "proof", text: "Model B, repetition counts from the store: 2↑↑n is reached (a theorem for whole numbers), but everything given off is below a fixed number of tetrations: for some n it does not give 2↑↑↑n.", names: ["tower_halts", "no_pentation"] },
      { kind: "proof", text: "Both bounds hold for whole numbers and for exact fractions.", names: ["no_tetration_rat", "no_pentation_rat"] },
      { kind: "open", text: "In the language of the subrecursive hierarchies, Model A sits within the elementary functions and Model B, from December 1837 on, within the next class up. Those memberships are argued, not proved (docs/growth-classes.md)." },
    ],
  },
  inloop: {
    question: "What if a count could be set inside the loop it counts?",
    crops: ["p162-computed", "rev75"],
    strips: [
      { kind: "record", text: "No page read sets a count inside the group it counts. On p 162 the numbers for the wheels are computed by “the constant part” of the formula cards, outside the repeated group. On reverse p 75 (30 May) the cards “to make the combinatorial numbers” are group 2 and the cards “subject to the combinatorial process” group 3; on reverse p 74, of group 3: “Last card is combin.l and orders backing but if running up in Combin.l Axis occur this order is destroyed”." },
      { kind: "proof", text: "Add to 30 May 1838 that one step. Then a deck can test a counter for zero with arithmetic alone, and every counter machine translates into a deck that halts exactly when the machine does and gives off its counters. Every dated arrangement refuses those decks.", names: ["compile_accepted", "compile_halts", "machine_halts_of_compile", "compile_refused"] },
      { kind: "model", text: "Read here as the counted backing card that ends the group it counts, governed by the wheel its combinatorial card set before the group." },
      { kind: "open", text: "On reverse p 74 the last card of group 6 also “orders backing to end of prep.n Cards”, and “the Combin.l Card on 6 governs the 3rd wheel”. If that backing is counted, it spans groups 2 and 4, which make the combinatorial numbers for the first two wheels. The model holds one count and does not represent this nesting of wheels; how it bears on the reading that no combinatorial card stands among the cards a counted backing sends back over is not analysed here." },
      { kind: "model", text: "Two counters compute every partial computable function, with inputs and outputs coded as powers of primes (Minsky, 1967; cited, not formalised, and not read for this note). Given that theorem, this machine is general." },
    ],
  },
  trap: {
    question: "What if a stop at 1 ÷ 0 were read as the end of the run?",
    crops: ["p162-b"],
    strips: [
      { kind: "record", text: "Vol. III p 162: a card (b) at the end of the second group “always orders the backing of operation cards”. No text read treats a failed operation as the end of a computation: in Menabrea’s account of 1842 the engine rings a bell at “the passage through zero or infinity” and stops until the attendant sets it going again." },
      { kind: "proof", text: "In the theorems above a run ends by passing its last card, and an operation that fails, such as 1 ÷ 0, is an error. Read such a stop as the end, with the store as its result: while every backing card is counted nothing changes, because the bounds of the two readings hold at every point a run reaches.", names: ["no_tetration_reach", "no_pentation_reach"] },
      { kind: "proof", text: "With the unconditional backing card, each pass does one step of a counter machine and ends by dividing 1 by a number that is 0 only once the machine has halted. 30 May 1838 accepts that deck as it stands, and it has no repetition card, so this holds under either reading.", names: ["trap_halts", "machine_halts_of_trap", "trapDeck_accepted", "trapDeck_constReps"] },
      { kind: "proof", text: "December 1837 refuses that deck: its flag groups back to the fourth card. If a repetition count can come from the store, a second deck, whose flags are each one repeated multiplication, works there; it needs the store reading.", names: ["trapDeck_refused_1837", "trapDeck37_accepted", "trap37_halts", "machine_halts_of_trap37", "trapDeck37_not_constReps"] },
      { kind: "model", text: "Replacing a branch with arithmetic, with a trap to stop, is Rojas’s technique: he made Zuse’s Z3 general the same way in 1998. Both machines are general given Minsky’s theorem (cited)." },
      { kind: "open", text: "With repetition counts from number cards only, whether December 1837 becomes general this way is open." },
    ],
  },
  backing: {
    question: "How much does backing to any card add to backing to the first?",
    crops: ["dec1837", "rev74"],
    strips: [
      { kind: "record", text: "December 1837: the tooth “backs the operation cards to 0”, “to 0 or their commencing point”. 30 May [1838]: wheels “set to back any No of cards”; the formula cards in six groups, the last card ordering “backing to end of prep.n Cards”." },
      { kind: "proof", text: "In December 1837 every card backs to the first, so a halting run is one loop: at most (w + 1)(L + 1) cards, with w on the wheels and L cards.", names: ["halt_within_1837"] },
      { kind: "proof", text: "Repetition counts from number cards: December 1837 gives off nothing beyond 2 to the 2 to a linear function of the input, so from some n on everything is below 2^2^2ⁿ; a deck of 30 May 1838, its repetition counts from number cards, puts a computed 2ⁿ on the wheels and gives 2^2^2ⁿ, and December 1837 refuses it.", names: ["out_le_dexp_1837", "no_triple_exp_1837", "triple_halts_1838", "tripleDeck_accepted", "tripleDeck_constReps", "tripleDeck_refused_1837"] },
      { kind: "proof", text: "Repetition counts from the store: from some n on, December 1837 stops short of 2↑↑2ⁿ, which a deck of 30 May 1838 reaches.", names: ["no_tet_exp_1837", "tet_exp_halts_1838", "tetDeck_accepted"] },
      { kind: "model", text: "So, with a halt as passing the last card, December 1837 is strictly weaker under both readings; with a trap read as the end and counts from the store, both are general." },
      { kind: "open", text: "A deck of 30 May 1838 gives the larger of two numbers with every count set before its group (the deck runner above): tested for numbers up to 4, argued in general, not proved. The first version of this study said no deck had been found to do that." },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* The axis of 7 March 1836: unity subtracted before each operation.   */

export type AxisStep = { axis: string; event: "set" | "subtract" | "operate" | "run-up" };

/** The axis, three figures, through n repetitions: set, then before each
 * operation subtract unity; subtracting from 000 runs up to 999 and the
 * operation is suspended. The model's rule 3: n repetitions for n on the axis. */
export function axisSteps(n: number): AxisStep[] {
  const fig = (v: number) => String((v + 1000) % 1000).padStart(3, "0");
  const out: AxisStep[] = [{ axis: fig(n), event: "set" }];
  for (let v = n; ; v--) {
    if (v === 0) { out.push({ axis: fig(-1), event: "run-up" }); return out; }
    out.push({ axis: fig(v - 1), event: "subtract" });
    out.push({ axis: fig(v - 1), event: "operate" });
  }
}

/* ------------------------------------------------------------------ */
/* The tower deck, pass by pass, under the two readings.               */

/** The tower deck's v1 after each pass. Its one repetition card multiplies by
 * 2, count times; with the count from the store (Model B) the count is v1, so
 * v1 ← 2^v1; Model A does not admit the deck as written (its count
 * is not on a number card); "card" gives the nearest Model A deck, the same
 * cards with the count c from a number card, so v1 ← 2^c every pass. Values past 60 figures are given by length only. */
const B = (x: number) => BigInt(x);

export function towerPasses(passes: number, reading: "store" | "card", c: number): { value: bigint | null; figures: number }[] {
  const out: { value: bigint | null; figures: number }[] = [];
  let v = B(1), figures = 1;
  for (let k = 0; k < passes; k++) {
    if (reading === "card") { v = B(2) ** BigInt(c); figures = v.toString().length; }
    else {
      if (v > B(70000)) { out.push({ value: null, figures: -1 }); continue; }
      v = B(2) ** v; figures = v.toString().length;
    }
    out.push({ value: figures > 60 ? null : v, figures });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* The cards of December 1837 and 30 May 1838, traced.                 */

export type Arrangement = "1837" | "1838";
export type RunUp = "zero" | "minus-one";
export type CardKind = "op" | "counted" | "set" | "always";
export type Card = { name: string; kind: CardKind; group: string };

/** The deck of pp 161–162: a group subject to repetition, the counted backing
 * card, the constant group (whose combinatorial card puts the next count on the
 * wheels, one more each time: “usually having their first difference
 * constant”), and card (b). */
export const TRACE_DECK: Card[] = [
  { name: "A", kind: "op", group: "1" },
  { name: "B", kind: "op", group: "1" },
  { name: "C", kind: "op", group: "1" },
  { name: "K", kind: "counted", group: "1" },
  { name: "S", kind: "set", group: "2" },
  { name: "D", kind: "op", group: "2" },
  { name: "b", kind: "always", group: "2" },
];

export type TraceStep = { card: number; wheels: number | "run up"; note: string };
export type Trace = { steps: TraceStep[]; end: "halts" | "runs on" | "error"; passes: number[] };

/** Trace the deck from its first card with w on the wheels. In December 1837
 * every backing goes to the first card; on 30 May 1838 the counted card backs
 * to `target`. Without card (b) the deck ends after D. */
export function traceCards(opts: { arrangement: Arrangement; w: number; target: number; runUp: RunUp; withB: boolean; limit?: number }): Trace {
  const { arrangement, runUp, withB, limit = 60 } = opts;
  const deck = withB ? TRACE_DECK : TRACE_DECK.slice(0, 6);
  const target = arrangement === "1837" ? 0 : Math.max(0, Math.min(2, opts.target));
  let wheels: number | null = opts.w, next = opts.w + 1, pc = 0, pass = 1;
  const steps: TraceStep[] = [], passes: number[] = [];
  while (steps.length < limit) {
    if (pc >= deck.length) return { steps, end: "halts", passes };
    const card = deck[pc];
    if (card.kind === "op") { steps.push({ card: pc, wheels: wheels ?? 0, note: `operation ${card.name}` }); pc++; continue; }
    if (card.kind === "set") {
      wheels = next; next++;
      steps.push({ card: pc, wheels, note: `the combinatorial card puts ${wheels} on the wheels` }); pc++; continue;
    }
    if (card.kind === "always") { steps.push({ card: pc, wheels: wheels ?? 0, note: "card (b): always backs, to the first card" }); pc = 0; continue; }
    // counted backing card
    if (wheels === null || wheels <= 0) {
      if (runUp === "minus-one" && wheels === 0) {
        steps.push({ card: pc, wheels: "run up", note: "subtracting unity from 0: the wheels run up, the backing is ineffective" });
        passes.push(pass); pass = 1; wheels = null; pc++; continue;
      }
      steps.push({ card: pc, wheels: 0, note: "a counted backing with no number on the wheels: an error (an idealisation)" });
      return { steps, end: "error", passes };
    }
    wheels -= 1;
    if (runUp === "zero" && wheels === 0) {
      steps.push({ card: pc, wheels, note: "the wheels come to 0: run up, the backing is ineffective" });
      passes.push(pass); pass = 1; wheels = null; pc++; continue;
    }
    steps.push({ card: pc, wheels, note: `unity subtracted; back to card ${deck[target].name}` });
    pass++; pc = target;
  }
  return { steps, end: "runs on", passes };
}
