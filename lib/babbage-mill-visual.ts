/** "Where is the multiplier?", re-edited: the data behind the figures beside
 * Babbage's sheets, and what can be established on each folio, kind by kind
 * (RECORD, MODEL, PROOF, OPEN). Every figure is from the analytical-engine
 * repository at 1f06d8e: the transcription of F/018–020 (sources/notes/F018.md),
 * the runs and rules (docs/f-mill-*.md, docs/f-engage-*.md, docs/f-control-*.md,
 * docs/f020-schedule.md) and the Lean model (formal/Babbage/Mill.lean). Theorem
 * names are read from that file (tests/fixtures/babbage-mill-lean-names.json).
 * The readings of the sheets are an AI agent's. */
import type { Folio } from "./babbage-drums-visual.ts";

export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "1f06d8e";
export const BLOB = `${REPO}/blob/${PIN}`;

/** Theorems of formal/Babbage/Mill.lean at the pin, with their lines. */
export const LEAN: Record<string, number> = {
  give_off_retain: 187, add_band: 351, step_band: 459, step_multiplier: 499,
  countDown_spec: 546, add_loop: 693, multiply_correct: 933, multiply_stays: 959,
  multiply_invariant: 968, multiply_lists: 1071,
};
export const LEAN_HREFS: Record<string, string> = Object.fromEntries(Object.entries(LEAN).map(([n, l]) => [n, `${BLOB}/formal/Babbage/Mill.lean#L${l}`]));

export type BandKind = "add" | "step";
/** The six bands of F/018–019 as Babbage wrote them: the words in the Product
 * and Multiplier groups, and the product in "Figures upon Axis B" after the
 * band. The kind is the reading of those words: "Add to N.os one" adds the
 * multiplicand; "Step up" moves every figure one cage higher. */
export const BANDS: { n: number; crop: string; kind: BandKind; words: string; product: string }[] = [
  { n: 1, crop: "band1", kind: "step", words: "Multiplier: “Step up from one to two”", product: "000000" },
  { n: 2, crop: "band2", kind: "add", words: "Product: “Add to N.os one”", product: "001028" },
  { n: 3, crop: "band3", kind: "add", words: "Product: “Add to N.os one”", product: "002056" },
  { n: 4, crop: "band4", kind: "step", words: "Product: “Step up from one to two”; Multiplier: “Step up from two to one”", product: "020560" },
  { n: 5, crop: "band5", kind: "step", words: "Product: “Step up from two to one”; Multiplier: “Step up from one to two”", product: "205600" },
  { n: 6, crop: "band6", kind: "add", words: "Product: “Add to N.os one.”", product: "206628" },
];
export const MULTIPLICAND = "1028";
/** The product on the wheels before band 1 (the rows above it). */
export const START = "000000";

/** Read the multiplier off a sequence of bands: each step starts a new figure,
 * and the figure is the number of additions until the next step. */
export function figures(kinds: BandKind[]): number[] {
  const out: number[] = [];
  for (const k of kinds) { if (k === "step") out.push(0); else if (out.length) out[out.length - 1]++; }
  return out;
}

/** What an add or a step does to the product, written as the chart writes it (six figures). */
export function apply(kind: BandKind, product: string, multiplicand = MULTIPLICAND): string {
  const v = kind === "add" ? BigInt(product) + BigInt(multiplicand) : BigInt(product) * BigInt(10);
  return v.toString().padStart(product.length, "0").slice(-product.length);
}

export const FOLIOS: Record<string, Folio> = {
  missing: {
    question: "The chart multiplies 1028 by a number its table never writes. Can you find it from the products?",
    crops: ["heads"],
    strips: [
      { kind: "record", text: "The cover of F/018 reads “Mult.n without Table / 11 Jan 1836 / 1028 × 201”. Inside, “Figures upon Axis A” holds 1028 in every band, and “Figures upon Axis B” the product after each: 000000, 001028, 002056, 020560, 205600, 206628. The multiplier’s figures are not written anywhere in the table." },
      { kind: "record", text: "The bands carry words: “Give off and retain”, “Add to N.os one”, “Step up from one to two”, “Carry”, and under the stepped shafts of the figure wheels “Zeros” and “Figs”. The last band has its words and no shafts at all." },
      { kind: "model", text: "Read as an addition of the multiplicand or a step of one cage higher, the words of the six bands are step, add, add, step, step, add, and the products follow. Counting the additions after each step gives 2, 0, 1." },
    ],
  },
  wheels: {
    question: "Can wheels that only ever turn one tooth give Babbage’s products?",
    crops: ["band2"],
    strips: [
      { kind: "record", text: "Babbage’s notebook, December 1835: “Product is now on A 2 but on a cage higher”." },
      { kind: "model", text: "The rules, committed before the run: the wheel marked “Zeros” turns back a tooth in each of nine rows until it stands at zero; the wheel marked “Figs”, and the product’s wheel in an addition, turn forward a tooth for each; a step gives each figure to the cage above; a product wheel passing from 9 to 0 leaves a warning, acted on where the chart writes “Carry”. Nothing adds or multiplies numbers." },
      { kind: "model", text: "Four of the five products Babbage wrote come from the marks alone, and the fifth when the last band’s words are run. Without the cage higher, 2 of 5; without retaining the multiplicand, 1 of 5; without carriage, 1 of 5 (8 + 8 needs it in band 3)." },
      { kind: "open", text: "The answers were known when the rules were written. This is not a blind test." },
    ],
  },
  bolting: {
    question: "Do the bolting labels say which wheel gives off?",
    crops: ["band4"],
    strips: [
      { kind: "record", text: "On F/018–019 an axis gives off from its N.o 1 whenever its Ver column is bolted to platform 5 (“B5”), and from its N.o 2 when bolted to 6 (“B6”)." },
      { kind: "model", text: "Committed as a rule and scored on sheets of division, square root and the ordinary cycle held out from the reading, against the “Zeros” and “Figs” an agent had transcribed without seeing the rule: where the rule names a wheel and the marks show one, right 6 times of 6 (division’s Axis A, square root’s D-C); on cases seen while searching, 5 of 5." },
      { kind: "model", text: "Whether an axis gives off at all, by the rule that it gives off only when its Ver is bolted to 5 or 6, scored worse, as frozen: right 21 times of 29 on the unseen cases. Six of the eight misses were on square root’s D-C, where the reader had written “Figs”, often with “Zeros” in the same cell, and two on F/032. Scored afterwards against giving off alone, on all 34 cases seen and unseen, 28 of 34. Re-read, the D-C cells are two columns: one wheel, under “Figs”, has a shaft pointing down; the other stands at “Zeros” (or “0”) with no shaft. Read so, no wheel there gives off to zero (what the stepped wheel does is not settled), and the rule is right 33 times of 34, the one miss left F/032 band 3. That is a redefinition and a re-reading made after scoring; the frozen 21 of 29 stands." },
      { kind: "open", text: "A correlation between labels and marks on a few sheets, not a mechanism. Which way a step goes was not tested by any held-out band." },
    ],
  },
  recipe: {
    question: "Had Babbage already written down how to do this?",
    crops: ["p46"],
    strips: [
      { kind: "record", text: "Scribbling Book Vol. II p 46, 31 December 1835, eleven days before the chart: “Set Register feeler on highest digit of A / Step up which conveys highest digit to mult. app.s below / Gather up the mult. wh. below and at each tooth add Mult.nd over to Product / Continue untill all the fig of Mult.er are used”. Its time: 1 + p + sum of digits + d." },
      { kind: "record", text: "Related counts in other notebooks: 5 December 1835, in a cycle for multiplication by table, “Step up multiplier which reduces its first figure to zero and sets lifters”; 7 March 1836, a count “put on an axis having a carriage”, “a register axis subtr.g unity previous each operation”, and “a running up will take place at end and thus the op.n be suspended”." },
      { kind: "record", text: "Four days later, 11 March 1836, on one page he writes “R” after exactly those additions and subtractions whose result passes through 0000 or 9999." },
      { kind: "model", text: "The controller was built before this page was read (it had been skimmed at preview the day before, for other words). It gives the multiplier’s top figure, as it steps out of its axis, onto a counter, turns the counter back a tooth before each addition, and starts the next step when the counter runs up. Its order is the page’s: highest figure first, one addition per tooth, until every figure is used. Its band-by-band sequence, count-down, running up and reset, and the bolting it writes, are this project’s." },
      { kind: "proof", text: "With the counter at d, exactly d additions follow, then the counter runs up, left at zero.", names: ["countDown_spec", "add_loop"] },
      { kind: "model", text: "Bands for 1028 × 201: the controller, p + Σdᵢ = 3 + 3 = 6; the chart, 6; Babbage on 5 December 1835 (p 24), S + n turns “whose Cycle is 16”, 6 when S and n are read as the multiplier’s digit sum and length; on 31 December, 1 + p + S = 7, one turn more. p 24’s time was transcribed after the controller and its proof, for another question, and compared with them that evening; the page’s upper half had been read the day before. Retrospective, not a blind test." },
      { kind: "open", text: "What the extra turn of 31 December is." },
    ],
  },
  schedule: {
    question: "F/020 lists the same labels with no numbers. Does it run?",
    crops: ["f020a", "f020b"],
    strips: [
      { kind: "record", text: "“Bolting plates” (F/020), undated: a step, six additions, a step, three additions, a step, an addition." },
      { kind: "model", text: "Run on a multiplier chosen to give that pattern, 631, the controller agrees with eleven of its thirteen operations. The two it does not are in the third block, which writes the product’s and multiplier’s step and the addition after it entry for entry as the second block does, “Step up from one to two” again, where a continuous run would step from two to one." },
      { kind: "model", text: "Run as one sequence, F/020’s labels contradict themselves five times: four in those lines, and once in the multiplicand, where ap is bolted to 4 again without being unbolted." },
      { kind: "open", text: "A pattern restated, a slip in copying, or an omitted transition: the sheet does not say which." },
    ],
  },
  unknowns: {
    question: "",
    crops: [],
    strips: [
      { kind: "open", text: "Which part counted. R2, the multiplier column bolted exactly when the multiplier steps, never moves in an addition, where this controller’s counter is turned back. On the table-multiplication sheet of 5 January (F/013) the ′R column is marked “Gears with N.o 2” and “Gears with N.o 1”, and a note added on 6 February 1836 says “R & R1 gear with N.o 1 & 2 of A only and R2 R3 are wanted for the other operation”." },
      { kind: "open", text: "How the engine knew the multiplier’s length: the digit-counting apparatus of February and March 1836 is not rebuilt." },
      { kind: "open", text: "How a running up suspends an operation. From about 30 November 1835 (an undated page facing one of that date; again on 31 December, p 47) his division subtracts “untill a running up”; later pages use it to end an operation, to choose the multiplier and to choose a cycle." },
      { kind: "open", text: "The mechanics: how a lift of .4 rather than .2 puts one wheel rather than the other into gear; the bolting of the pinions and carriage parts that turn the wheels; whether the product’s receiving wheel is chosen by bolting ′p′p or ′P, which is fitted on F/018–019 and F/020." },
    ],
  },
  beyond: {
    question: "Does it multiply numbers the chart never held?",
    crops: [],
    strips: [
      { kind: "model", text: "Every band checked, not only the answer: each addition adds the multiplicand, each later step multiplies by ten, the product before each step is the multiplicand times the figures used so far, the multiplicand is kept. Multiplicands 0–999 against every multiplier of one or two figures (110,000 runs) and 2,000 random pairs of up to twenty figures: no failure. Without carriage or without the cage higher, the same checks fail." },
      { kind: "proof", text: "Nine rows of give off leave the giver at zero and the retaining wheel holding its figures.", names: ["give_off_retain"] },
      { kind: "proof", text: "Give off into the product, then row 13’s carriage, is exact addition when the sum fits.", names: ["add_band"] },
      { kind: "proof", text: "A step multiplies by ten, the top figure leaving the axis; for the multiplier it goes onto the counter.", names: ["step_band", "step_multiplier"] },
      { kind: "proof", text: "The controller ends with the product, for every pair of whole numbers that fits the wheels, in as many bands as the multiplier’s figures plus their sum; after i figures the product is the multiplicand times the first i figures.", names: ["multiply_correct", "multiply_invariant", "multiply_stays", "multiply_lists"] },
      { kind: "open", text: "The Lean model takes the rows cage by cage rather than in the program’s order, and names the wheels directly rather than through the bolting. That it matches the Python is argued, not proved, and no run compares the two." },
    ],
  },
};
