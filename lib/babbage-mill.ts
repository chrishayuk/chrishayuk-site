/**
 * The provisional multiplication controller of the analytical-engine
 * repository (scripts/f_control.py), ported line for line so that it runs in
 * the page. tests/babbage-mill.test.ts checks every band of every run against
 * that repository's own output (public/demos/babbage-mill/f-control.json).
 *
 * A computational hypothesis about Babbage's multiplication without table of
 * January 1836, not a reconstruction of his engine. The multiplier, through a
 * counter that "runs up", sets the bands; each band sets the bolting; the
 * bolting sets which figure wheels give off and receive; and the wheels turn
 * one tooth at a time. No number is added or multiplied here: the only
 * operation on a figure is `turn`.
 */

type Key = string; // "A1", "B2", ...
export type Band = {
  kind: "step" | "add";
  words: string;
  labels: Record<string, string>;
  bolted: Record<string, string>;
  engagements: string[];
  K: number;
  product: string;
  wheels: Record<Key, string>;
};
export type Run = {
  multiplicand: string; multiplier: string; cages: number; bands: Band[];
  product: string; other_product_wheel: string; multiplicand_retained: string;
  turns: number; overflow: string[]; longest_chain: number;
};
type Pair = [Key, Key, number];

class Wheels {
  cages: Record<string, number>;
  w: Record<Key, number[]> = {};
  turns = 0;
  K = [0];
  P: number[];
  warn = new Set<string>();
  overflow: string[] = [];
  longestChain = 0;

  constructor(multiplicand: string, multiplier: string, cages: number) {
    this.cages = { A: cages, B: cages, C: multiplier.length };
    for (const x of "ABC") for (const n of [1, 2]) this.w[`${x}${n}`] = new Array(this.cages[x]).fill(0);
    [...multiplicand].reverse().forEach((f, i) => { this.w.A1[i] = Number(f); });
    [...multiplier].reverse().forEach((f, i) => { this.w.C1[i] = Number(f); });
    this.P = [...String(multiplier.length)].reverse().map(Number);
  }

  /** One wheel, one tooth. True when a forward turn passes 9 -> 0 or a backward turn 0 -> 9. */
  turn(wheel: number[], cage: number, by: 1 | -1): boolean {
    this.turns += 1;
    const old = wheel[cage];
    wheel[cage] = (old + by + 10) % 10;
    return (by > 0 && old === 9) || (by < 0 && old === 0);
  }

  /** Subtract unity, with borrow; true on a running up. */
  countDown(counter: number[]): boolean {
    for (let cage = 0; cage < counter.length; cage++) if (!this.turn(counter, cage, -1)) return false;
    return true;
  }

  restore(counter: number[]) {
    let cage = 0;
    while (cage < counter.length && this.turn(counter, cage, 1)) cage++;
  }

  figures(key: Key) { return [...this.w[key]].reverse().join(""); }
}

const AXES: [string, string, string | null, string | null][] = [
  ["A", "A Ver", null, null], ["B", "B Ver", "′S1", "′S′S"], ["C", "C Ver", "″S1", "″S″S"]];

/** E0-E2 of docs/f-engage-rules.md, and E3 (exploratory). */
export function engagements(bolted: Record<string, string>): Pair[] {
  const pairs: Record<string, Pair[]> = {};
  for (const [x, ver, s1, ss] of AXES) {
    const v = bolted[ver];
    if (v !== "P5" && v !== "P6") continue;
    const g = v === "P5" ? 1 : 2;
    const step = Boolean((s1 && bolted[s1]) || (ss && bolted[ss]));
    if (step) {
      const e2 = s1 && bolted[s1] ? 1 : 2;
      if (e2 !== g) throw new Error(`${x}: S part and Ver disagree`);
    }
    pairs[x] = [[`${x}${g}`, `${x}${3 - g}`, step ? 1 : 0]];
  }
  if (pairs.A) {
    if (bolted["′p′p"]) pairs.A.push([pairs.A[0][0], "B1", 0]);
    else if (bolted["′P"]) pairs.A.push([pairs.A[0][0], "B2", 0]);
  }
  return Object.values(pairs).flat();
}

function execute(m: Wheels, pairs: Pair[], carry: boolean) {
  const givers = [...new Set(pairs.map(p => p[0]))].sort();
  for (let row = 1; row <= 9; row++) {
    for (const g of givers) {
      for (let cage = 0; cage < m.cages[g[0]]; cage++) {
        if (m.w[g][cage] === 0) continue;
        m.turn(m.w[g], cage, -1);
        for (const [g2, r, off] of pairs) {
          if (g2 !== g) continue;
          const j = cage + off;
          if (j >= m.cages[r[0]]) {
            if (g[0] === "C") m.turn(m.K, 0, 1);
            else m.overflow.push(r);
            continue;
          }
          if (m.turn(m.w[r], j, 1) && r[0] === "B" && g[0] !== "B") m.warn.add(`${r}:${j}`);
        }
      }
    }
  }
  if (carry) {
    let chain = 0;
    while (m.warn.size) {
      chain += 1;
      m.longestChain = Math.max(m.longestChain, chain);
      const pending = [...m.warn];
      m.warn = new Set();
      for (const p of pending) {
        const [r, js] = p.split(":");
        const j = Number(js);
        if (j + 1 < m.cages.B) {
          if (m.turn(m.w[r], j + 1, 1)) m.warn.add(`${r}:${j + 1}`);
        } else m.overflow.push(r);
      }
    }
  }
}

const NAMES: Record<number, string> = { 1: "one", 2: "two" };

/** Operands are strings of figures, as written. */
export function multiply(multiplicand: string, multiplier: string, cagesIn?: number): Run {
  const cages = cagesIn ?? multiplicand.length + multiplier.length + 1;
  const m = new Wheels(multiplicand, multiplier, cages);
  const on: Record<string, number> = { A: 1, B: 1, C: 1 };
  let bolted: Record<string, string> = {};
  const bands: Band[] = [];
  let first = true;

  const band = (kind: "step" | "add", want: Record<string, string>, words: string, carry = false) => {
    const labels: Record<string, string> = {};
    for (const col of [...new Set([...Object.keys(bolted), ...Object.keys(want)])].sort()) {
      const old = bolted[col], now = want[col];
      if (old !== now) labels[col] = `${old ? `U${old.slice(1)} ` : ""}${now ? `B${now.slice(1)}` : ""}`.trim();
    }
    bolted = Object.fromEntries(Object.entries(want).filter(([, v]) => v));
    const pairs = engagements(bolted);
    execute(m, pairs, carry);
    bands.push({
      kind, words, labels, bolted: { ...bolted },
      engagements: pairs.map(([g, r, off]) => `${g[0]} N.o ${g[1]}→${r[0]} N.o ${r[1]}${off ? " +1" : ""}`),
      K: m.K[0], product: m.figures(`B${on.B}`),
      wheels: Object.fromEntries(["A1", "A2", "B1", "B2", "C1", "C2"].map(k => [k, m.figures(k)])),
    });
  };

  const stepConfig = (axes: string[]) => {
    const want: Record<string, string> = {};
    for (const x of axes) {
      const g = on[x];
      want[`${x} Ver`] = g === 1 ? "P5" : "P6";
      const p = x === "B" ? "′" : "″";
      want[g === 1 ? `${p}S1` : `${p}S${p}S`] = "P3";
    }
    return want;
  };

  for (;;) {
    if (m.countDown(m.P)) break;
    const axes = first ? ["C"] : ["B", "C"];
    band("step", stepConfig(axes), axes.map(x => `${x}: Step up from ${NAMES[on[x]]} to ${NAMES[3 - on[x]]}`).join("; "));
    for (const x of axes) on[x] = 3 - on[x];
    bands[bands.length - 1].product = m.figures(`B${on.B}`);
    first = false;
    for (;;) {
      if (m.countDown(m.K)) { m.restore(m.K); break; }
      const a = on.A;
      const want: Record<string, string> = { "A Ver": a === 1 ? "P5" : "P6", ...(on.B === 1 ? { "′p′p": "P3" } : { "′P": "P4" }) };
      band("add", want, `Give off from N.o ${NAMES[a]} retain on N.o ${NAMES[3 - a]}; add to N.os ${NAMES[on.B]}`, true);
      on.A = 3 - a;
    }
  }
  return {
    multiplicand, multiplier, cages, bands,
    product: m.figures(`B${on.B}`), other_product_wheel: m.figures(`B${3 - on.B}`),
    multiplicand_retained: m.figures(`A${on.A}`), turns: m.turns, overflow: m.overflow, longest_chain: m.longestChain,
  };
}
