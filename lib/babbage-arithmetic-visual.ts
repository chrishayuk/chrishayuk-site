/** "Reconstructing Babbage's 1836 Arithmetic Processor", folio by folio: what
 * Babbage wrote (the crops), the question it raises, and what can be
 * established, kept apart as RECORD, MODEL, PROOF and OPEN. The strips carry
 * every condition the 1.0 text carried; the acts in
 * lib/babbage-arithmetic-record.ts are the short account. Theorem names are
 * checked against formal/Babbage at the pinned commit
 * (tests/fixtures/babbage-arithmetic-lean-names.json). Readings are an AI
 * agent's, unchecked by a person. */
import type { Folio } from "./babbage-drums-visual.ts";

export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "7d8e681";
export const BLOB = `${REPO}/blob/${PIN}`;

/** Each theorem named on the page, with its module and line at PIN. */
export const LEAN: Record<string, [string, number]> = {
  give_off_retain: ["Mill", 187],
  add_band: ["Mill", 351],
  step_band: ["Mill", 459],
  step_multiplier: ["Mill", 499],
  add_loop: ["Mill", 693],
  multiply_correct: ["Mill", 933],
  overshoot_iff: ["Overshoot", 143],
  overshootTop_eq: ["Overshoot", 97],
  borrowCarriage_spec: ["Overshoot", 291],
  no_overshoot_exact: ["Overshoot", 309],
  overshoot_path: ["SRT", 178],
  warnings_from_teeth: ["SRT", 865],
  divide_correct_HOD: ["SRT", 546],
  sqrt_correct_HOD: ["SRT", 760],
  figure_terminates_HOD: ["SRT", 789],
  ex_div_9889: ["SRT", 892],
  ex_sqrt_40601: ["SRT", 896],
};

export const leanHref = (name: string) => {
  const [m, line] = LEAN[name];
  return `${BLOB}/formal/Babbage/${m}.lean#L${line}`;
};

/** The same links as a plain map, for client components. */
export const LEAN_HREFS: Record<string, string> = Object.fromEntries(Object.keys(LEAN).map(n => [n, leanHref(n)]));

export const FOLIOS: Record<string, Folio> = {
  charts: {
    question: "What did Babbage write down in that week, and is every number on it right?",
    crops: ["f018-cover", "f021-cover", "f024-end", "f029-end"],
    strips: [
      { kind: "record", text: "11 January 1836, BAB/F/018–020: “1028 × 201” on the cover; six bands, the product written after each, ending 206628." },
      { kind: "record", text: "13 January, F/021–024: “Divide 9889 by 49” on the cover; twelve bands across four sheets; the remainder reaches 04000 — 40, standing two places up — and the quotient 2, 0, 1, before a last band steps both up a cage." },
      { kind: "record", text: "15 January, F/026–029: no radicand on the cover. The table starts from 040601 and ends with the root 2, 0, 1 and the remainder 020000, which is 200." },
      { kind: "model", text: "Checked by this project: every number on the division and root sheets is a correct result, the intermediate states read as subtraction without carriage. The number columns of the division sheets and the first root sheet, read at full resolution, are a clean fair copy: operands at the head, results at the band ends, no working." },
    ],
  },
  primitives: {
    question: "What is the least a mill must do to multiply, divide and take a root?",
    crops: ["f018-band", "p50-without-carriage"],
    strips: [
      { kind: "record", text: "F/018 writes “Give off and retain” against the multiplicand and “Add to N.o one” against the product. On 1 January 1836 (Vol II p 50) a subtraction is written “without Car.”, with 11110 beneath it, read here as its pending carriages." },
      { kind: "model", text: "Figure wheels turn one tooth at a time. Giving off turns a wheel back to zero while another receives the teeth; retaining keeps a copy on a second wheel. A wheel passing from 9 to 0 (or 0 to 9 in subtraction) leaves a warning, and carriage acts on the warnings afterwards — or is prevented. A step moves every figure one cage up, multiplying by ten. A counter turned back a tooth before each repetition ends it by running up. The rules were committed before the multiplication run." },
      { kind: "model", text: "Multiplication uses give off and retain, addition with carriage, the step and the counter. Division and square root use subtraction with or without carriage, addition without carriage, and the step." },
      { kind: "proof", text: "Giving off and retaining keeps the number; an addition band within capacity is exact; a step multiplies by ten; the multiplier’s top figure stepped off sets the counter; a counter at d gives d additions, then runs up.", names: ["give_off_retain", "add_band", "step_band", "step_multiplier", "add_loop"] },
    ],
  },
  loop: {
    question: "Can one loop write both the division chart and the root chart?",
    crops: ["f026-head", "f029-403"],
    strips: [
      { kind: "model", text: "For each figure of the result: subtract, test, and either carry the borrows and count one more, or undo the subtraction and step up. Division subtracts the divisor, 49, set at a fixed cage while the remainder steps up beneath it. Square root subtracts an odd number that grows by two after each success — 1, 3, 5, then 41, then 401, 403 on the sheets — and comes down one cage at each new figure as the remainder steps up one, taking two figures of the radicand per figure of the root." },
      { kind: "model", text: "With nothing else changed, the loop writes the 11 states of F/021–024 up to the last restore (the twelfth band, a final step, is not compared) and the 11 scored states of F/026–029, in order. On 3,000 random dividends and radicands (seed 1836), checked afterwards, it gives the right quotient or root and exact remainder every time." },
      { kind: "open", text: "The number of figures and the first alignment are told to the loop, not found. Babbage’s notebooks describe a digit-counting apparatus for that, which is not rebuilt. The loop is a computational hypothesis, written knowing the charts." },
    ],
  },
  prevented: {
    question: "How could the chart know, in the same band, that the subtraction had gone too far?",
    crops: ["f021", "f029-403"],
    strips: [
      { kind: "record", text: "In the division and root charts six subtractions overshoot: the divisor or odd number is larger than what remains. On exactly those six, and on none of the other six, Babbage wrote “Carriage prevented”, and the next band returns the subtrahend without carriage." },
      { kind: "model", text: "A mill that prevents carriage there must know the subtraction has overshot before the borrows are made. H-OD, this project’s rule, reads it from the wheels after a subtraction without carriage: a borrow would leave the top exactly when some warned cage has only unwarned zeros above it. It chooses as the charts do in 12 of 12." },
      { kind: "proof", text: "H-OD is the comparison of the two numbers, on wheels of figures 0–9; its two written forms are one decision; the warnings it reads are those the tooth turns set.", names: ["overshoot_iff", "overshootTop_eq", "warnings_from_teeth"] },
      { kind: "open", text: "H-OD is a hypothesis, not a reading. Apart from Babbage’s 1834–35 plans to compare first or to try the subtraction on a copy, which the charts do not follow, every source of 1834 to early 1836 read learns of an overshoot from the running up — the borrow leaving the top — and repairs it afterwards. How the charts could write “Carriage prevented” in the same band is not explained." },
    ],
  },
  ways: {
    question: "Babbage had three ways to stop a figure. Which one writes the January charts?",
    crops: ["hist-91-feelers", "contrivances", "p30-ten-subtractions", "p31-two-or-three", "p15-running-up"],
    strips: [
      { kind: "record", text: "Nov–Dec 1834, his history: “that feelers should try the 1st fig.[?s] both of Div.r and dividend if the former were smallest subtract … if the latter advance one fig to the right … If the 1st fig of each are equal feel the 2nd and so on untill an inequality take place” — comparing before subtracting." },
      { kind: "record", text: "13 March 1835, “History of contrivances for Division”: five methods in turn. Feelers, when the first figures were equal, “caused much loss of time by making in many cases 10 subtr.ns instead of one”; for equal first figures, a “Subsidiary Axis introduced from which sub.n made”. The method kept subtracts from the dividend and learns of the overshoot from “the running up of 999 &c”; it “only require[s] the axes a and A and the quotient and register Axis and only two carriage therefore two divisions or even three might be carried on together”. 30 November 1835 still subtracts “untill a running up when add complement”." },
      { kind: "model", text: "Run on the same wheels, all three give correct quotients and roots on 3,000 random operands, if equal numbers are subtracted. Read strictly, “if the former were smallest subtract” gets 83 of them wrong — every case where a remainder equals the subtrahend — so the passage needs an equality rule it does not state." },
      { kind: "model", text: "Only carriage prevented writes every compared state, 11 of 11. Subtracting with carriage leaves tens’ complements such as 95189 where the chart writes 06189, 8 of 11; comparing first never makes the failed subtraction, 5 of 11. In this model comparing first writes 30% fewer states and turns 34% fewer teeth, reading two axes against each other at every try; subtract-and-restore makes 2.4 times the carriage turns of carriage prevented. These are properties of the model, not Babbage’s reasons. Read here, the subsidiary axis would tell an overshoot by a trial subtraction before the dividend was touched." },
      { kind: "open", text: "His own criterion, in March 1835, was axes and carriages: less machinery per division meant several divisions at once. Whether earlier scholarship discusses that trade-off was not checked. The trial on a subsidiary axis is a fourth strategy, not modelled. The order of the documents is not shown to be a line of development." },
    ],
  },
  proved: {
    question: "What do the proofs establish, and on what condition?",
    crops: [],
    strips: [
      { kind: "proof", text: "Lean models of the three controllers, accepted at commit 1809fcc with no unfinished proofs and only Lean’s standard axioms." },
      { kind: "proof", text: "Multiplication, within capacity: the controller ends with the product, in as many bands as the multiplier’s figures plus their sum.", names: ["multiply_correct"] },
      { kind: "proof", text: "Subtraction then addition without carriage restore every wheel exactly. Executing the borrows gives the exact difference or, after an overshoot, the tens’ complement.", names: ["overshoot_path", "borrowCarriage_spec", "no_overshoot_exact"] },
      { kind: "proof", text: "Conditional on H-OD, with a valid alignment and enough cages: division and square root give their figures, each 0–9, reading as the quotient or integer root, and leave the remainder exactly as the charts write it; a figure of division ends within ten subtractions. Modelled as the actual band loop, with the overshoot decision as a parameter.", names: ["divide_correct_HOD", "sqrt_correct_HOD", "figure_terminates_HOD"] },
      { kind: "proof", text: "The chart cases, 9889 ÷ 49 and √40601, computed in Lean.", names: ["ex_div_9889", "ex_sqrt_40601"] },
    ],
  },
};

const B = (x: number) => BigInt(x);

/** The three charts of the week, as their sheets give them; the check is ordinary arithmetic, done afterwards. */
export const WEEK = [
  { date: "11 JAN 1836", op: "MULTIPLICATION", sheets: "F/018–020", cover: "1028 × 201", ends: "product 206628", bands: "six bands",
    check: () => { const p = B(1028) * B(201); return { says: `1028 × 201 = ${p}`, ok: p === B(206628) }; } },
  { date: "13 JAN 1836", op: "DIVISION", sheets: "F/021–024", cover: "Divide 9889 by 49", ends: "quotient 2, 0, 1; remainder 04000, before a last step", bands: "twelve bands, four sheets",
    check: () => { const q = B(9889) / B(49), r = B(9889) % B(49); return { says: `9889 = 49 × ${q} + ${r}; 04000 is ${r} standing two places up`, ok: q === B(201) && r * B(100) === B(4000) }; } },
  { date: "15 JAN 1836", op: "SQUARE ROOT", sheets: "F/026–029", cover: "no radicand on the cover", ends: "root 2, 0, 1; remainder 020000", bands: "starts from 040601",
    check: () => { const r = B(201), x = B(40601); return { says: `${x} = ${r}² + ${x - r * r}; 020000 is ${x - r * r} standing two places up`, ok: r * r <= x && x < (r + B(1)) * (r + B(1)) && (x - r * r) * B(100) === B(20000) }; } },
] as const;

/** The compared states of the charts, as transcribed (also lib/babbage-arithmetic's presets). */
export const CHARTS = {
  div: { a: "9889", d: "49", setup: { figures: 3, offset: 2, cages: 5 }, sheets: "F/021–024",
    states: ["04989", "00089", "06189", "00089", "00890", "06990", "00890", "08900", "04000", "00100", "04000"] },
  sqrt: { a: "40601", d: null, setup: { figures: 3, offset: 4, cages: 6 }, sheets: "F/026–029",
    states: ["030601", "000601", "050601", "000601", "006010", "065010", "006010", "060100", "020000", "080700", "020000"] },
} as const;

/** The chart's bands on which “Carriage prevented” is written, as transcribed: the 1-based
 * numbers of the compared states above that record a prevented subtraction. */
export const PREVENTED_ON_CHART = { div: [3, 6, 10], sqrt: [3, 6, 10] } as const;

/* ── Wheels, tooth by tooth ──────────────────────────────────────────────────
 * A wheel is an array of figures, lowest cage first. In each of nine rows every
 * cage of the giver still above the row number turns its partner one tooth:
 * forward in addition, back in subtraction. A cage passing 9 → 0 (addition) or
 * 0 → 9 (subtraction) is warned. Carriage then acts on the warnings, a chain
 * at a time, or is prevented. No host arithmetic on whole numbers. */
export type Dir = "add" | "sub";
export type Wheels = { fig: number[]; warn: boolean[] };

export const toWheel = (s: string, cages: number) => [...s.padStart(cages, "0").slice(-cages)].reverse().map(Number);
export const showWheel = (w: number[]) => [...w].reverse().join("");

/** After `rows` of the nine rows: the partner's figures and its warnings. */
export function rows(giver: number[], partner: number[], n: number, dir: Dir): Wheels {
  const fig = [...partner], warn = partner.map(() => false);
  for (let r = 1; r <= n; r++)
    giver.forEach((g, c) => {
      if (g < r) return;
      const old = fig[c];
      fig[c] = dir === "add" ? (old + 1) % 10 : (old + 9) % 10;
      if (dir === "add" ? old === 9 : old === 0) warn[c] = true;
    });
  return { fig, warn };
}

/** The giver after `rows`: each cage turned back to zero, one tooth a row. */
export const giverAfter = (giver: number[], n: number) => giver.map(g => Math.max(g - n, 0));

/** Carriage on the warnings, a round at a time; returns each round's figures and whether a carriage left the top. */
export function carriage(w: Wheels, dir: Dir): { rounds: number[][]; out: boolean } {
  const fig = [...w.fig];
  let pending = w.warn.flatMap((x, i) => (x ? [i] : []));
  const rounds: number[][] = [];
  let out = false;
  while (pending.length) {
    const next: number[] = [];
    for (const i of pending) {
      if (i + 1 >= fig.length) { out = true; continue; }
      const old = fig[i + 1];
      fig[i + 1] = dir === "add" ? (old + 1) % 10 : (old + 9) % 10;
      if (dir === "add" ? old === 9 : old === 0) next.push(i + 1);
    }
    rounds.push([...fig]);
    pending = next;
  }
  return { rounds, out };
}

/** H-OD, written as the page draws it: the warned cage, if any, with only unwarned zeros above it. */
export function hodCage(w: Wheels): number {
  for (let i = 0; i < w.fig.length; i++)
    if (w.warn[i] && w.fig.slice(i + 1).every((x, j) => x === 0 && !w.warn[i + 1 + j])) return i;
  return -1;
}
