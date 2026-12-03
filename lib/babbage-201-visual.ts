/** "Why did Babbage keep using the number 201?", re-edited: the three January
 * 1836 calculations run figure by figure, the survey's examples and its counts.
 * Every number is the analytical-engine repository's docs/h-201-survey.md (as
 * of 7d8e681); the traces are ordinary arithmetic done the way the charts do
 * it, by repeated addition and by repeated subtraction with an overshoot. */
import type { Folio } from "./babbage-drums-visual.ts";

export type Op = "mul" | "div" | "root";

/** One figure of the controlling number: how often the repetition was taken. */
export type Figure = {
  figure: number;
  /** The numbers added (×) or subtracted (÷, √), each succeeding. */
  done: bigint[];
  /** ÷ and √: the subtraction that overshot and was undone. */
  overshoot?: bigint;
  /** The running value after this figure (product, or remainder). */
  after: bigint;
};

export type Trace = { op: Op; figures: Figure[]; result: bigint; remainder?: bigint; error?: string };

const TEN = BigInt(10);
const ZERO = BigInt(0);

/** Multiplication by repeated addition, the multiplier's highest figure first:
 * for each figure, a step of the product one place up, then that many additions. */
export function multiply(multiplicand: bigint, multiplier: bigint): Trace {
  const figs = multiplier.toString().split("").map(Number);
  let p = ZERO;
  const figures = figs.map(f => {
    p *= TEN;
    const done: bigint[] = [];
    for (let k = 0; k < f; k++) { p += multiplicand; done.push(multiplicand); }
    return { figure: f, done, after: p };
  });
  return { op: "mul", figures, result: p };
}

/** Division by repeated subtraction: at each place, subtract the shifted divisor
 * until it overshoots; the overshoot is undone, and the count is the figure. */
export function divide(dividend: bigint, divisor: bigint): Trace {
  if (divisor <= ZERO) return { op: "div", figures: [], result: ZERO, error: "The divisor must be greater than 0." };
  let k = 0;
  while (divisor * TEN ** BigInt(k + 1) <= dividend) k++;
  let r = dividend, q = ZERO;
  const figures: Figure[] = [];
  if (divisor > dividend) return { op: "div", figures: [], result: ZERO, remainder: r, error: "The divisor is larger than the dividend: the quotient is 0." };
  for (; k >= 0; k--) {
    const s = divisor * TEN ** BigInt(k);
    const done: bigint[] = [];
    while (r >= s) { r -= s; done.push(s); }
    q = q * TEN + BigInt(done.length);
    figures.push({ figure: done.length, done, overshoot: s, after: r });
  }
  return { op: "div", figures, result: q, remainder: r };
}

/** Square root by subtracting odd numbers, two figures of the radicand at a
 * time: with root p so far, subtract 20p + 1, 20p + 3, … until one overshoots. */
export function root(radicand: bigint): Trace {
  if (radicand < ZERO) return { op: "root", figures: [], result: ZERO, error: "No root of a negative number." };
  let s = radicand.toString();
  if (s.length % 2) s = "0" + s;
  let r = ZERO, p = ZERO;
  const figures: Figure[] = [];
  for (let i = 0; i < s.length; i += 2) {
    r = r * BigInt(100) + BigInt(s.slice(i, i + 2));
    let odd = BigInt(20) * p + BigInt(1);
    const done: bigint[] = [];
    while (r >= odd) { r -= odd; done.push(odd); odd += BigInt(2); }
    if (p === ZERO && done.length === 0) continue; // a leading zero of the root
    p = p * TEN + BigInt(done.length);
    figures.push({ figure: done.length, done, overshoot: odd, after: r });
  }
  return { op: "root", figures, result: p, remainder: r };
}

export function run(op: Op, a: bigint, b: bigint): Trace {
  return op === "mul" ? multiply(a, b) : op === "div" ? divide(a, b) : root(a);
}

export type Path = "skip" | "once" | "more";
export const path = (f: number): Path => f === 0 ? "skip" : f === 1 ? "once" : "more";

/** The survey's test: do the controlling figures include a figure above 1, a 0 and a 1?
 * Leading zeros are not counted. */
export function allThree(n: bigint | number | string): boolean {
  const s = BigInt(n).toString();
  return /0/.test(s) && /1/.test(s) && /[2-9]/.test(s);
}

/** How many n-figure numbers take all three paths, out of 9 × 10^(n−1)
 * (leading figure 1–9, the others 0–9), counted exhaustively; the tests check
 * it against chance(). */
export const HITS: Record<number, number> = { 3: 32, 4: 696, 5: 11216, 6: 158280, 7: 2062592 };
export const rate = (n: number): number => n < 3 ? 0 : (HITS[n] ?? NaN) / (9 * 10 ** (n - 1));

/** The chance that an n-figure number takes all three paths, with the leading
 * figure 1–9 and the others 0–9, counted exhaustively (survey §3.3). */
export function chance(n: number): number {
  if (n < 3) return 0;
  let hit = 0, all = 0;
  const lo = 10 ** (n - 1), hi = 10 ** n;
  for (let x = lo; x < hi; x++) { all++; if (allThree(x)) hit++; }
  return hit / all;
}

/** The three calculations, as Babbage's charts give them. */
export const THREE = [
  { op: "mul" as Op, date: "11 January 1836", name: "Multiplication", a: BigInt(1028), b: BigInt(201), written: "1028 × 201", crops: ["f018-cover"], where: "Written on the cover of F/018." },
  { op: "div" as Op, date: "13 January 1836", name: "Division", a: BigInt(9889), b: BigInt(49), written: "9889 ÷ 49", crops: ["f021-cover", "f024-201"], where: "The cover of F/021 gives the sum; the quotient cages of F/024 end at 2 0 1." },
  { op: "root" as Op, date: "15 January 1836", name: "Square root", a: BigInt(40601), b: BigInt(0), written: "√40601", crops: ["f026-040601", "f029-end"], where: "No number in the part of the cover read: 040601 heads the table of F/026, and the cages of F/029 end at 2 0 1." },
];

/** The survey's examples of three or more controlling figures (§3.2, §3.8).
 * H: hand-worked in a notebook; M: a mechanical notation. */
export type Example = { id: string; n: string; side: "M" | "H"; what: string; when: string; alt?: string };
export const EXAMPLES: Example[] = [
  { id: "1021", n: "1021", side: "M", what: "“Multiply a, b, c, d, by 1021”, F/001", when: "about 1835" },
  { id: "201", n: "201", side: "M", what: "The January charts, counted once", when: "Jan 1836" },
  { id: "345", n: "345", side: "H", what: "123 × 345, Vol II p 11", when: "Nov 1835" },
  { id: "10225", n: "10225", side: "H", what: "1012345 ÷ 99, Vol II p 20", when: "Dec 1835", alt: "11225" },
  { id: "171", n: "171", side: "H", what: "514 ÷ 3, Vol II p 94", when: "Mar 1836" },
  { id: "2466", n: "2466", side: "H", what: "9864 ÷ 4, Vol II p 178", when: "Jul 1836" },
  { id: "191", n: "191", side: "H", what: "7891 × 191 [?111], Vol III p 153", when: "Dec 1837" },
  { id: "999999", n: "999999", side: "H", what: "A root by odd numbers, pasted on F/007", when: "Apr 1835" },
];

export type Admit = "hand" | "mechanical" | "dropped";

/** The two counts under the reader's choices: where 999999 goes, and whether row 5 is read as worked (10225) or as written (11225). */
export function counts(admit: Admit, asWritten: boolean) {
  const rows = EXAMPLES
    .filter(e => !(e.id === "999999" && admit === "dropped"))
    .map(e => {
      const n = e.id === "10225" && asWritten ? e.alt! : e.n;
      const side = e.id === "999999" && admit === "mechanical" ? "M" as const : e.side;
      return { ...e, n, side, hit: allThree(n) };
    });
  const M = rows.filter(r => r.side === "M"), H = rows.filter(r => r.side === "H");
  const a = M.filter(r => r.hit).length, c = H.filter(r => r.hit).length;
  const expected = M.reduce((s, r) => s + rate(r.n.length), 0);
  return { rows, m: M.length, a, h: H.length, c, p: fisher(a, M.length, c, H.length), expected };
}

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}

/** Fisher's exact test, one-sided: the chance of at least a hits among m
 * mechanical examples, given all the margins. */
export function fisher(a: number, m: number, c: number, h: number): number {
  const N = m + h, K = a + c;
  let p = 0;
  for (let x = a; x <= Math.min(m, K); x++) p += choose(K, x) * choose(N - K, m - x) / choose(N, m);
  return p;
}

export const FOLIOS: Record<string, Folio> = {
  three: {
    question: "Three different calculations in one week, and the same answer each time. Chance, convenience or a test?",
    crops: [],
    strips: [
      { kind: "record", text: "“Mult.n without Table / 11 Jan 1836 / 1028 × 201” on the cover of F/018. “Division / without Table / 13 Jan 1836 / Divide 9889 by 49” on the cover of F/021. “Square Root / 15 Jan 1836” and nothing else in the title region read of F/026’s cover; its table starts from 040601." },
      { kind: "record", text: "Earlier, on F/001 (about 1835), “Multiply a, b, c, d, by 1021.” No other occurrence of 1028, 9889 or 40601 was found in anything transcribed. 201 turns up once more, as the tail of 043201 in a signed addition of 1839, probably by chance." },
    ],
  },
  paths: {
    question: "What does each figure of 201 make the mill do?",
    crops: [],
    strips: [
      { kind: "model", text: "Multiplication by repeated addition: each figure of the multiplier is how many times the multiplicand is added before the next step. Division and square root by repeated subtraction: each figure is how many subtractions succeed before one overshoots and is undone. The square root subtracts odd numbers, 1, 3, 5 …, as the charts do (“Suffer Subtraction of 3” on F/026; “Suffer Subtraction” of 403 on F/029)." },
      { kind: "model", text: "Carriage and overshoot do not single 201 out: almost any multiplication carries, and every figure of a division or root ends with one overshoot, whatever its value. The figure 0 is the path an ordinary example tends to miss." },
    ],
  },
  backwards: {
    question: "Did Babbage start from 201 and build the division and the root around it?",
    crops: [],
    strips: [
      { kind: "record", text: "In March 1835 he made a traced division’s dividend by multiplying out 2314 × 436 first (Vol XIII pp 22–24). The practice existed. Whether he used it in January 1836 is not recorded." },
      { kind: "open", text: "9889 = 49 × 201 + 40 and 40601 = 201² + 200 are what any division or root with the answer 201 looks like. The arithmetic cannot show how the numbers were chosen. The three charts are counted as one example because they share their answer and fall within five days." },
    ],
  },
  survey: {
    question: "Do Babbage’s other examples take all three paths more often than chance?",
    crops: ["f001-1021"],
    strips: [
      { kind: "record", text: "Every set of operands for multiplication, division or square root found in the transcribed notations and Scribbling Books of 1835–1839: 25 rows, 13 distinct sets whose controlling figures can be determined. The prediction, written before the survey but after the January sheets suggested it: the mechanical notations will mix a figure above 1, a 0 and a 1 more often than the hand-worked examples." },
      { kind: "model", text: "Among numbers of three or more figures: mechanical, 2 of 2 (1021 and 201), where random figures would give about 0.11 hits; hand-worked, 1 of 6 (10225), about what chance gives (0.49). Fisher’s exact test, one-sided: p ≈ 0.11. Multiplication alone: 2 of 2 against 0 of 2." },
      { kind: "open", text: "Random figures are not how a person picks a multiplier: small numbers with a zero, such as 201 or 1021, are also easy to work and to check. And the hypothesis was formed after its two supporting examples were seen, so no count here is a blind test." },
    ],
  },
  nines: {
    question: "201 takes every path. What does a root made entirely of 9s do?",
    crops: ["f007-nines"],
    strips: [
      { kind: "record", text: "Pasted on the cover of F/007, “Ex.ⁿ of Sq.ʳ Root, 8 April 1835”: a hand working by odd numbers. 19981, 19983 … 19997 are subtracted, then “19999 Sign changes”, “Added”; the same again with 199981 … and with 1999981 …, ending in zeros." },
      { kind: "model", text: "The odd numbers give the root as 999999 and the radicand as 999998000001. Both are inferred: the start of the working is not on the part read." },
      { kind: "open", text: "If either was chosen as a test, they test different things: 1021 and 201 vary the path; 999999 takes the most repetitions at every figure. Neither is shown to have been chosen as a test." },
    ],
  },
  sensitivity: {
    question: "Two judgement calls decide the count. Change them: does the answer change?",
    crops: [],
    strips: [
      { kind: "model", text: "For admitting 999999 as a mechanical example: it is pasted on a mechanical notation of the same operation, from the same weeks, and may be the example the chart was drawn for. Against: it is a hand working, not a chart; F/007’s own operand was not read; its root is inferred. Neither reason is decisive, so every count is reported." },
      { kind: "record", text: "Row 5: Babbage wrote the quotient “011225707”, clearly; his working below it, and the arithmetic (1012345 ÷ 99 = 10225·707…), give 10225. The written second figure is read as a slip of his pen." },
      { kind: "open", text: "The smallest p, 0.04, needs two choices that both favour the hypothesis: the slip counted against his own working, and 999999 kept off the mechanical side. Every p here is for a hypothesis formed after its supporting observations." },
    ],
  },
  corpus: {
    question: "What would it take to settle it?",
    crops: [],
    strips: [],
  },
};
