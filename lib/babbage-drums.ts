/**
 * The runs of the note "Before the Punched Card", and the assumptions panel.
 *
 * Every run is produced by the analytical-engine repository's own machines
 * (src/drum.rs, src/cardsets.rs, src/sketch.rs, src/minsky.rs) through
 * examples/before_punched_card.rs, and shipped unedited as
 * public/demos/babbage-punched-card/before-punched-card.json. The page computes
 * nothing. `runDrum` below is a small, separate interpreter of drum steps on
 * whole numbers, used only by tests/babbage-drums.test.ts to re-run the drum
 * traces and check the shipped data against them.
 */

export type Store = Record<string, string>;
export type EndingKind = "stopped" | "failed" | "halted" | "ended" | "trap";
export type Ending = { kind: EndingKind; detail: string };
export type MatrixRun = {
  config: string; accepted: boolean; refusal?: string; ending?: Ending; results?: string[]; store?: Store;
  steps?: number; cycles?: number; cards?: number; backings?: number; cardTimes?: number; blanks?: number; passes?: number; calcs?: number;
};
export type MatrixDeck = { name: string; title: string; origin: string; text: string; kind: "plain" | "sets"; cards: number; runs: MatrixRun[] };
export type DrumStep = { step: number; card: number; cycle: number; text: string; results: number; result: string | null; store: Store; failed: string | null };
export type CardStep = { card: number; text: string; result: string | null; store: Store };
export type MediaDeck = { name: string; title: string; text: string; length: number; drum: DrumStep[]; cards: CardStep[]; cardsMedium: { results: string[]; steps: number; cycles: number } };
export type LeverTime = { calc: number; pass: number; card: number; acted: string | null; writes: Store };
export type Lever = { text: string; first: string[]; results: string[]; ending: Ending; trace: LeverTime[] };
export type CounterRun = {
  input: number[]; machine: number[]; deck: string; steps: string[];
  layout: { counters: string[]; flags: string[]; states: string[]; next: string[]; w: string; t: string };
  off: { ending: Ending; steps: number; cycles: number; store: Store };
  on: { ending: Ending; cards: number; backings: number; steps: number; store: Store };
  earlier: { config: string; refusal: string }[];
  trace: DrumStep[];
};
export type Fixture = {
  generator: string; repository: string; commit: string;
  configs: { key: string; date: string; what: string }[];
  matrix: MatrixDeck[]; media: MediaDeck[]; lever: Lever; counter: CounterRun[];
};

export const ENDING_LABEL: Record<EndingKind, string> = {
  stopped: "STOPPED FROM OUTSIDE",
  failed: "FAILED",
  halted: "HALTED",
  ended: "ENDED WITH ITS SETS",
  trap: "ENDED BY A TRAP",
};
export const ENDING_NOTE: Record<EndingKind, string> = {
  stopped: "An observation limit of the model, not a mechanism: the run would go on.",
  failed: "An operation the mill cannot do. What was given off before is kept; it is an error, not a result.",
  halted: "Normal halting: the run passed its last card.",
  ended: "The card sets used up: a modelling choice; no page says how a run ended.",
  trap: "Hypothetical termination: Model D, a project assumption no page states.",
};

/** Two stores are the same if they agree on every column, a missing column being 0. */
export function sameStore(a: Store, b: Store): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) if ((a[k] ?? "0") !== (b[k] ?? "0")) return false;
  return true;
}

// ---------------------------------------------------------------------------
// A separate drum interpreter for whole numbers, for the tests only.

const ZERO = BigInt(0), ONE = BigInt(1);
type Operand = { col: number } | { num: bigint };
type Step =
  | { kind: "op"; op: string; a: Operand; b: Operand; to: number[] }
  | { kind: "rep"; op: string; col: number; b: Operand; n: Operand }
  | { kind: "result"; col: number };

function operand(s: string): Operand {
  if (/^v\d+$/.test(s)) return { col: Number(s.slice(1)) };
  if (/^-?\d+$/.test(s)) return { num: BigInt(s) };
  throw new Error(`not a whole-number operand: ${s}`);
}

/** One drum step as the fixture writes it: `+ v1 v2 > v1`, `repeat × v7 0 times v5`, `result v3`. */
export function parseStep(text: string): Step {
  const t = text.trim().split(/\s+/);
  if (t[0] === "result") return { kind: "result", col: Number(t[1].slice(1)) };
  if (t[0] === "repeat") return { kind: "rep", op: t[1], col: Number(t[2].slice(1)), b: operand(t[3]), n: operand(t[5]) };
  const gt = t.indexOf(">");
  return { kind: "op", op: t[0], a: operand(t[1]), b: operand(t[2]), to: t.slice(gt + 1).join(" ").split(",").map(s => Number(s.trim().slice(1))) };
}

function arith(op: string, x: bigint, y: bigint): bigint {
  if (op === "+") return x + y;
  if (op === "−") return x - y;
  if (op === "×") return x * y;
  if (op === "÷") {
    if (y === ZERO) throw new Error("division by zero");
    if (x % y !== ZERO) throw new Error("a division that is not exact (outside this test interpreter)");
    return x / y;
  }
  throw new Error(`unknown operation ${op}`);
}

/**
 * Run drum steps from a store: step after step, after the last back to the
 * first, for at most `limit` steps or until an operation fails. Returns the
 * store and results after every step.
 */
export function runDrum(steps: string[], start: Store, limit: number): { store: Store; results: string[]; failed: string | null }[] {
  const prog = steps.map(parseStep);
  const s = new Map<number, bigint>(Object.entries(start).map(([k, v]) => [Number(k.slice(1)), BigInt(v)]));
  const get = (o: Operand) => "col" in o ? s.get(o.col) ?? ZERO : o.num;
  const results: string[] = [];
  const out: { store: Store; results: string[]; failed: string | null }[] = [];
  const snapshot = (): Store => Object.fromEntries([...s.entries()].filter(([, v]) => v !== ZERO).sort((a, b) => a[0] - b[0]).map(([k, v]) => [`v${k}`, v.toString()]));
  for (let i = 0; i < limit; i++) {
    const p = prog[i % prog.length];
    let failed: string | null = null;
    try {
      if (p.kind === "result") results.push((s.get(p.col) ?? ZERO).toString());
      else if (p.kind === "op") { const v = arith(p.op, get(p.a), get(p.b)); for (const c of p.to) s.set(c, v); }
      else {
        const n = get(p.n);
        if (n < ZERO) throw new Error("a negative count");
        for (let k = ZERO; k < n; k += ONE) s.set(p.col, arith(p.op, s.get(p.col) ?? ZERO, get(p.b)));
      }
    } catch (e) { failed = `card ${(i % prog.length) + 1}: ${(e as Error).message}`; }
    out.push({ store: snapshot(), results: [...results], failed });
    if (failed) break;
  }
  return out;
}

/** The store a deck's `Store v1 = 0, v2 = 1` line gives. */
export function deckStore(text: string): Store {
  const line = text.split("\n").find(l => l.startsWith("Store "));
  if (!line) return {};
  return Object.fromEntries(line.slice(6).split(",").map(p => p.split("=").map(x => x.trim())).filter(([, v]) => v !== "0").map(([k, v]) => [k, v]));
}

// ---------------------------------------------------------------------------
// The assumptions panel: which proved result applies, which is open, and which
// conclusion changes, for each combination of the switches.

const AE = "https://github.com/chrishayuk/analytical-engine/blob/aec7f6c";
export const LEAN_FILE: Record<string, string> = {
  Drum: `${AE}/formal/Babbage/Drum.lean`, DrumTrap: `${AE}/formal/Babbage/DrumTrap.lean`, CardSets: `${AE}/formal/Babbage/CardSets.lean`,
  Straight: `${AE}/formal/Babbage/Straight.lean`, LeverFixed: `${AE}/formal/Babbage/LeverFixed.lean`, Tower: `${AE}/formal/Babbage/Tower.lean`,
  Trap: `${AE}/formal/Babbage/Trap.lean`,
  cardsets: `${AE}/docs/card-sets-1836.md`, drums: `${AE}/docs/super-barrels.md`,
};

/** The Lean file that declares each name the panels cite (checked against the
 * pinned sources by tests/babbage-drums.test.ts). */
export const NAME_FILE: Record<string, keyof typeof LEAN_FILE> = {
  trace_equiv: "Drum", out_equiv: "Drum", err_equiv: "Drum", drum_never_halts: "Drum", cards_not_halts: "Drum",
  drum_trap_iff: "DrumTrap", deck_drum37: "DrumTrap", drum37_count_from_store: "DrumTrap", drum37_never_halts: "DrumTrap",
  cards_to_dtrap: "DrumTrap", dtrap_to_cards: "DrumTrap",
  unroll_equiv: "CardSets", sets_unroll: "CardSets", unroll_accepted: "CardSets", window_computed: "CardSets", lever_reaches: "CardSets",
  run_local: "CardSets", window_not_computed: "CardSets", window_not_drum: "CardSets",
  lever_in_1836: "LeverFixed", lever_constReps: "LeverFixed", lever_no_two_pow: "LeverFixed",
  empty37_le_pow: "Straight", empty37_le_tw: "Straight", sep_store: "Straight", no_tet_1836: "Straight", sets_no_tet: "Straight",
  sep_numcards: "Straight", dbl_halts: "Straight", no_two_pow_1836: "Straight", sets_no_two_pow: "Straight", sep_wheels_only: "Straight",
  tower_halts_dbl: "Straight", no_tet_1836_wheels_only: "Straight", sets_no_tet_wheels_only: "Straight", no_two_pow_1837_empty: "Straight",
  tower_halts: "Tower",
  trap37_halts: "Trap", machine_halts_of_trap37: "Trap",
};

/** Names cited ahead of a proof at the pinned commit: none. */
export const PENDING: ReadonlySet<string> = new Set();

export function leanUrl(name: string): string {
  return LEAN_FILE[NAME_FILE[name]];
}

export type Status = "PROVED" | "OPEN" | "DOES NOT HOLD" | "ARGUED" | "NOT EXAMINED";
export type Line = { topic: string; status: Status; text: string; names: string[]; file: string };
/** Where December 1837's input n stands: in store columns only (wheels empty),
 * in v0 and on the combinatorial wheels for both sides, or on the wheels only. */
export type Input = "store" | "both" | "wheels";
export type Switches = { store: boolean; modelD: boolean; input: Input };
export const INPUTS: { key: Input; label: string; detail: string }[] = [
  { key: "store", label: "(a) Store only", detail: "n in store columns; December 1837 started with its wheels empty." },
  { key: "both", label: "(b) Store and wheels", detail: "n in v0 and on the combinatorial wheels, for both sides." },
  { key: "wheels", label: "(c) Wheels only", detail: "n on the wheels; the 1836 side never sees n." },
];

export const TOPICS = [
  "Drums against first cards",
  "The March 1836 drums, general?",
  "July 1836 sets against the drums",
  "The lever, whole store as input",
  "The lever, inputs in fixed columns",
  "December 1837 against July 1836",
] as const;

function december({ store, modelD, input }: Switches): Line {
  const topic = TOPICS[5];
  let line: Line;
  if (input === "store") line = { topic, status: "DOES NOT HOLD", text: "(a) Store only. A result about the design, not only a caveat: started with empty wheels and n in store columns, December 1837 obeys the same bounds as the straight-line decks. Its combinatorial card cannot stand before a counted backing, so a counted backing meets empty wheels and fails, and a halting run passes no backing card. Under this convention these bounds do not separate December 1837 from July 1836; in particular no December 1837 deck with counts from number cards gives 2ⁿ from n in v0 alone (no_two_pow_1837_empty). These rest on normal halting: under Model D, with counts from the store, December 1837 is general (trap37_halts).", names: ["empty37_le_pow", "empty37_le_tw", "no_two_pow_1837_empty"], file: LEAN_FILE.Straight };
  else if (input === "both") line = store
    ? { topic, status: "PROVED", text: "(b) Store and wheels: n in v0 and on the combinatorial wheels, for both sides. With counts from the store, December 1837 gives 2↑↑n and no straight-line deck or fixed run of the sets does (normal halting); the lever is not covered by this result. The 1836 side reads n in v0; December 1837 reaches 2↑↑n through n on its wheels (see (a)).", names: ["sep_store", "tower_halts_dbl", "no_tet_1836", "sets_no_tet"], file: LEAN_FILE.Straight }
    : { topic, status: "PROVED", text: "(b) Store and wheels: n in v0 and on the combinatorial wheels, for both sides. With counts from number cards, December 1837 gives 2ⁿ and no straight-line deck, fixed run of the sets or fixed run of the lever does (normal halting).", names: ["sep_numcards", "dbl_halts", "no_two_pow_1836", "sets_no_two_pow", "lever_no_two_pow"], file: LEAN_FILE.Straight };
  else line = store
    ? { topic, status: "PROVED", text: "(c) Wheels only: n on the combinatorial wheels and not in the store. With counts from the store, December 1837 gives 2↑↑n and no straight-line deck or fixed run of the sets does (normal halting). A weaker result, about access to the input: the 1836 side never sees n. This is the earlier form of the 2↑↑n theorem, kept as an input-access result.", names: ["sep_wheels_only", "tower_halts", "no_tet_1836_wheels_only", "sets_no_tet_wheels_only"], file: LEAN_FILE.Straight }
    : { topic, status: "NOT EXAMINED", text: "(c) Wheels only, with counts from number cards: no result is stated for this convention here. The 2ⁿ separation (sep_numcards) places n in v0 as well as on the wheels, convention (b).", names: [], file: LEAN_FILE.cardsets };
  if (modelD && input !== "store" && line.status === "PROVED") line = { ...line, text: line.text + (store
    ? " These are bounds on halting runs. With a trap read as the end and counts from the store, December 1837 is general (trap37_halts, machine_halts_of_trap37), and July 1836 is argued, and tested on decks, to be general too (there is no Lean Model D for the pass machine), so the separation is of growth by normal halting only."
    : " These are bounds on halting runs; with a trap read as the end, whether December 1837 with number-card counts is general is open."), names: store ? [...line.names, "trap37_halts", "machine_halts_of_trap37"] : line.names };
  return line;
}

export function assumptions(s: Switches): Line[] {
  const { store, modelD } = s;
  const lines: Line[] = [
    { topic: TOPICS[0], status: "PROVED", text: "The same store and results in the same order, step for step, for every program: a consequence of the reading, which gives both the same cycle. No switch changes it.", names: ["trace_equiv", "out_equiv", "err_equiv"], file: LEAN_FILE.Drum },
  ];
  if (!modelD) lines.push({ topic: TOPICS[1], status: "DOES NOT HOLD", text: "General by ending: no. A drum never halts and never ends of itself, so it computes nothing by ending. It computes tables, given off without end, which the model stops from outside.", names: ["drum_never_halts", "cards_not_halts", "drum37_never_halts"], file: LEAN_FILE.Drum });
  else if (store) lines.push({ topic: TOPICS[1], status: "PROVED", text: "General under four conditions: counts from the store, a trap read as the end (Model D), unbounded numbers and store, and Minsky’s theorem (cited) for universality. For every counter machine and input, the drum is ended by a trap exactly when the machine halts, its counters in the store. A theorem about an idealised model, not a claim about what Babbage designed.", names: ["drum_trap_iff", "deck_drum37", "drum37_count_from_store"], file: LEAN_FILE.DrumTrap });
  else lines.push({ topic: TOPICS[1], status: "OPEN", text: "With repetition counts from number cards only, the construction is unavailable (its flags read a counter as a count). Whether the drums are general under Model D this way is open.", names: [], file: LEAN_FILE.drums });
  lines.push({ topic: TOPICS[2], status: "PROVED", text: "No difference of expressiveness: every run of a fixed number of passes unrolls into a fixed sequence of cards, under both readings of where a count comes from, and every configuration of Machine.lean accepts it (unroll_accepted); that the drums accept the unrolled deck is tested, not proved. That a set run ends when its sets are used up is a modelling choice. A difference of instruction set and program size only.", names: ["unroll_equiv", "sets_unroll", "unroll_accepted"], file: LEAN_FILE.CardSets });
  lines.push({ topic: TOPICS[3], status: "PROVED", text: "One lever deck reads an ever wider window of the store. No deck of the drums (window_not_drum), and no deck of the first cards, December 1837 or 30 May 1838 (window_not_computed, the configurations of Machine.lean), gives that table for every store, under either reading of the counts. A separation in addressing uniformity, not in the functions of fixed-width inputs.", names: ["window_computed", "lever_reaches", "run_local", "window_not_computed", "window_not_drum"], file: LEAN_FILE.CardSets });
  if (store && modelD) lines.push({ topic: TOPICS[4], status: "ARGUED", text: "No separation: on this reading the drums are already general, so no later configuration computes a function of fixed-width inputs that the drums cannot. Argued, not proved: from drum_trap_iff and Minsky’s theorem, and that the later configurations can be simulated by a counter machine, which is not formalised.", names: ["drum_trap_iff"], file: LEAN_FILE.cardsets });
  else if (!store && !modelD) lines.push({ topic: TOPICS[4], status: "OPEN", text: "Stopped after a number of passes fixed by the deck, with normal halting, the lever adds nothing (proved, lever_in_1836). Its endless tables from fixed-column inputs against a drum’s, with counts from number cards and no trap, are open (docs/card-sets-1836.md §4, item 3).", names: ["lever_in_1836", "lever_constReps"], file: LEAN_FILE.cardsets });
  else lines.push({ topic: TOPICS[4], status: "NOT EXAMINED", text: `With ${store ? "counts from the store and no trap" : "counts from number cards and a trap read as the end"}, the lever’s endless tables from fixed-column inputs against a drum’s are not examined. Stopped after a number of passes fixed by the deck, with normal halting, it adds nothing under either reading (lever_in_1836).`, names: ["lever_in_1836"], file: LEAN_FILE.cardsets });
  lines.push(december(s));
  return lines;
}

/** The conclusions whose status changes between two settings of the switches. Text and names may change too; only a change of status is reported. */
export function changesBetween(a: Switches, b: Switches): { topic: string; from: Status; to: Status }[] {
  const now = assumptions(a), then = assumptions(b);
  return now.flatMap(l => {
    const t = then.find(m => m.topic === l.topic)!;
    return t.status !== l.status ? [{ topic: l.topic, from: l.status, to: t.status }] : [];
  });
}

/** For one yes-or-no switch, the conclusions whose status changes when it is flipped. */
export function changesWhenFlipped(s: Switches, key: "store" | "modelD"): { topic: string; from: Status; to: Status }[] {
  return changesBetween(s, { ...s, [key]: !s[key] });
}
