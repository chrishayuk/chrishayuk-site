/**
 * Division and square root by repeated subtraction, with three ways of ending
 * each figure, ported line for line from the analytical-engine repository
 * (scripts/f_compare.py, which uses f_srt.py's loop and f_overshoot.py's
 * H-OD). tests/babbage-arithmetic.test.ts checks every state and count of
 * every run against that repository's own output
 * (public/demos/babbage-arithmetic/f-compare.json).
 *
 * A computational comparison, not a reconstruction of Babbage's engine:
 *   feel     — compare first, figure by figure from the top (his proposal of
 *              Nov–Dec 1834); `ties` says what equal numbers do, which his
 *              words do not;
 *   restore  — subtract with carriage, learn of the overshoot from the running
 *              up, add the subtrahend back (his procedure of 1835);
 *   prevent  — subtract without carriage, decide by H-OD (this project's rule,
 *              not his), prevent carriage and return the subtrahend without
 *              carriage (what the January 1836 charts write).
 * Figures are handled cage by cage; wheels are arrays, lowest cage first.
 * Host arithmetic appears only in `check`, after a run.
 */

export type Way = "feel" | "restore" | "prevent";
export type Ties = "subtract" | "advance";
export type Op = "div" | "sqrt";
export const KEYS = ["tries", "operations", "subtractions", "overshoots", "restores", "steps", "feels", "decisions", "teeth", "carriage"] as const;
export type Counts = Record<(typeof KEYS)[number], number>;
export type State = [string, string];
export type Run = { result: number[]; remainder: string; states: State[]; counts: Counts };
export type Setup = { figures: number; offset: number; cages: number };

export class Refused extends Error {}

const show = (w: number[]) => [...w].reverse().join("");

function figs(s: string, cages: number): number[] {
  if (!/^\d+$/.test(s)) throw new Refused(`${s} is not a whole number written in figures`);
  const t = s.replace(/^0+/, "");
  if (t.length > cages) throw new Refused(`${s} does not fit ${cages} cages`);
  return [...t.padStart(cages, "0")].reverse().map(Number);
}

function place(num: number[], offset: number, cages: number): number[] {
  if (offset < 0) throw new Refused(`offset ${offset} below the lowest cage`);
  const w = new Array(cages).fill(0);
  num.forEach((f, i) => {
    if (i + offset < cages) w[i + offset] = f;
    else if (f) throw new Refused(`subtrahend figure ${f} at cage ${i + offset} is above the top cage ${cages - 1}`);
  });
  return w;
}

function stepUp(w: number[]): number[] {
  if (w[w.length - 1]) throw new Refused(`stepping up would carry the figure ${w[w.length - 1]} out of the top cage`);
  return [0, ...w.slice(0, -1)];
}

function wheelInc(d: number[], k = 1): number[] {
  d = [...d];
  for (let n = 0; n < k; n++) {
    let c = 0;
    for (; c < d.length; c++) { d[c] = (d[c] + 1) % 10; if (d[c] !== 0) break; }
    if (c === d.length) throw new Refused("the counting wheel ran over its top cage");
  }
  return d;
}

function wheelDec(d: number[]): number[] {
  d = [...d];
  let c = 0;
  for (; c < d.length; c++) { const old = d[c]; d[c] = (old + 9) % 10; if (old !== 0) break; }
  if (c === d.length) throw new Refused("the counting wheel was turned back below zero");
  return d;
}

/** Rows 1–9 without carriage: each cage keeps its own figure; a warning where it passed 0 → 9. */
export function subNoCarry(a: number[], b: number[]): [number[], boolean[]] {
  return [a.map((x, i) => (x - b[i] + 10) % 10), a.map((x, i) => x < b[i])];
}

/** H-OD: a borrow leaves the top exactly when some warned cage has only unwarned zeros above it. */
export function overshoots(f: number[], warn: boolean[]): boolean {
  for (let i = 0; i < f.length; i++)
    if (warn[i] && f.slice(i + 1).every((x, j) => x === 0 && !warn[i + 1 + j])) return true;
  return false;
}

function borrows(after: number[], warn: boolean[], c: Counts): [number[], boolean] {
  const w = [...after];
  let pending = warn.flatMap((x, i) => (x ? [i] : []));
  let ranUp = false;
  while (pending.length) {
    const next: number[] = [];
    for (const i of pending) {
      if (i + 1 < w.length) {
        const old = w[i + 1];
        w[i + 1] = (old + 9) % 10;
        c.carriage += 1;
        if (old === 0) next.push(i + 1);
      } else ranUp = true;
    }
    pending = next;
  }
  return [w, ranUp];
}

function subCarry(R: number[], S: number[], c: Counts): [number[], boolean] {
  const [after, warn] = subNoCarry(R, S);
  c.teeth += S.reduce((x, y) => x + y, 0);
  return borrows(after, warn, c);
}

function addCarry(R: number[], S: number[], c: Counts): number[] {
  const w = R.map((a, i) => (a + S[i]) % 10);
  c.teeth += S.reduce((x, y) => x + y, 0);
  let pending = R.flatMap((a, i) => (a + S[i] >= 10 ? [i] : []));
  while (pending.length) {
    const next: number[] = [];
    for (const i of pending) {
      if (i + 1 < w.length) {
        const old = w[i + 1];
        w[i + 1] = (old + 1) % 10;
        c.carriage += 1;
        if (old === 9) next.push(i + 1);
      }
    }
    pending = next;
  }
  return w;
}

function feel(R: number[], S: number[], c: Counts): "<" | "=" | ">" {
  const nz = [...R.flatMap((x, i) => (x ? [i] : [])), ...S.flatMap((x, i) => (x ? [i] : []))];
  const top = Math.max(0, ...nz);
  for (let i = top; i >= 0; i--) {
    c.feels += 1;
    if (R[i] !== S[i]) return R[i] < S[i] ? "<" : ">";
  }
  return "=";
}

const strip = (w: number[]) => show(w).replace(/^0+/, "");

export function run(op: Op, start: string, divisor: string | null, { figures, offset, cages }: Setup, way: Way, ties: Ties = "subtract"): Run {
  if (op === "div" && Number(divisor) === 0) throw new Refused("division by zero");
  if (start.length > cages) throw new Refused(`${start} does not fit ${cages} cages`);
  let R = figs(start, cages);
  let D = op === "div" ? figs(divisor!, cages) : figs("1", cages);
  const c = Object.fromEntries(KEYS.map(k => [k, 0])) as Counts;
  const states: State[] = [], result: number[] = [];
  let off = offset;
  for (let k = 0; k < figures; k++) {
    let digit = 0;
    for (;;) {
      const sub = place(D, off, cages);
      c.tries += 1;
      if (way === "feel") {
        const rel = feel(R, sub, c);
        if (!(rel === ">" || (rel === "=" && ties === "subtract"))) break;
        [R] = subCarry(R, sub, c);
        c.subtractions += 1;
        states.push([`subtract ${strip(sub)}`, show(R)]);
      } else if (way === "restore") {
        const [trial, ranUp] = subCarry(R, sub, c);
        c.subtractions += 1;
        if (ranUp) {
          c.overshoots += 1;
          states.push([`subtract ${strip(sub)}, runs up`, show(trial)]);
          R = addCarry(trial, sub, c);
          c.restores += 1;
          states.push(["add the subtrahend back, with carriage", show(R)]);
          break;
        }
        R = trial;
        states.push([`subtract ${strip(sub)}`, show(R)]);
      } else {
        const [after, warn] = subNoCarry(R, sub);
        c.teeth += sub.reduce((x, y) => x + y, 0);
        c.subtractions += 1;
        c.decisions += 1;
        if (overshoots(after, warn)) {
          c.overshoots += 1;
          states.push([`subtract ${strip(sub)}, carriage prevented`, show(after)]);
          R = after.map((a, i) => (a + sub[i]) % 10);
          c.teeth += sub.reduce((x, y) => x + y, 0);
          c.restores += 1;
          states.push(["return the subtrahend, without carriage", show(R)]);
          break;
        }
        [R] = borrows(after, warn, c);
        states.push([`subtract ${strip(sub)}`, show(R)]);
      }
      digit += 1;
      if (digit > 9) throw new Refused(`result figure ${k + 1} would exceed 9`);
      if (op === "sqrt") D = wheelInc(D, 2);
    }
    result.push(digit);
    if (k < figures - 1) {
      R = stepUp(R);
      c.steps += 1;
      if (op === "sqrt") { D = wheelInc(stepUp(wheelDec(D)), 1); off -= 1; }
      states.push(["step up", show(R)]);
    }
  }
  c.operations = states.length;
  return { result, remainder: show(R), states, counts: c };
}

/** The figures and first alignment, supplied (the digit counting is not reconstructed). */
export function setup(op: Op, a: string, d: string | null): Setup {
  const qq = a.replace(/^0+(?=\d)/, "").length;
  if (op === "div") {
    const p = d!.replace(/^0+(?=\d)/, "").length;
    const figures = Math.max(qq - p + 1, 1);
    return { figures, offset: figures - 1, cages: qq + 2 };
  }
  const pairs = Math.floor((qq + 1) / 2);
  return { figures: pairs, offset: 2 * (pairs - 1), cages: 2 * pairs + 3 };
}

/** After the run, and only then: ordinary arithmetic, to check it. */
export function check(op: Op, a: string, d: string | null, r: Run, figures: number) {
  const q = BigInt(r.result.join("") || "0");
  const scaled = BigInt(r.remainder);
  const scale = BigInt(10) ** BigInt(figures - 1);
  const rem = scaled / scale, lost = scaled % scale;
  const A = BigInt(a);
  if (op === "div") { const D = BigInt(d!); return { q, rem, ok: q === A / D && rem === A % D && lost === BigInt(0) }; }
  let lo = BigInt(0), hi = A + BigInt(1);
  while (hi - lo > BigInt(1)) { const m = (lo + hi) / BigInt(2); if (m * m <= A) lo = m; else hi = m; }
  return { q, rem, ok: q === lo && rem === A - lo * lo && lost === BigInt(0) };
}

/** The chart's states matched in order, as the repository scores them (f_compare.subsequence_hits):
 * each chart state is looked for after the last match; a miss consumes nothing. `at[i]` is the chart
 * band (1-based) that state i of the run was matched to, or 0. */
export function alignChart(states: State[], chart: string[]): { hits: number; at: number[] } {
  const at = new Array(states.length).fill(0);
  let j = 0, hits = 0;
  chart.forEach((want, band) => {
    let k = j;
    while (k < states.length && states[k][1] !== want) k++;
    if (k < states.length) { hits++; at[k] = band + 1; j = k + 1; }
  });
  return { hits, at };
}
