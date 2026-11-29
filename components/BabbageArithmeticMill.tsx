"use client";

import { useMemo, useState } from "react";
import { run, setup, check, KEYS, Refused, type Op, type Way, type Ties, type Run } from "@/lib/babbage-arithmetic";
import { BabbageMillSimulator } from "./BabbageMillSimulator";

/**
 * One mill, three operations, and for division and square root a choice of how
 * each figure is ended. The runs are lib/babbage-arithmetic.ts (the repository's
 * scripts/f_compare.py, ported and checked state for state) and, for
 * multiplication, lib/babbage-mill.ts. Every strategy is shown with what it
 * assumes; none is chosen silently. Ordinary arithmetic appears once, after the
 * run, to check it, and is labelled.
 */

type Strategy = { way: Way; ties: Ties; label: string; date: string; source: string; assumes: string };
const STRATEGIES: Strategy[] = [
  { way: "prevent", ties: "subtract", label: "CARRIAGE PREVENTED", date: "JAN 1836 CHARTS",
    source: "F/021–024, F/026–029: “Carriage prevented” on each overshooting subtraction; the subtrahend returned without carriage.",
    assumes: "The decision is H-OD, this project’s rule (read the warnings and zeros left by a subtraction without carriage). No source supports it as Babbage’s mechanism; how the charts knew is open." },
  { way: "restore", ties: "subtract", label: "SUBTRACT AND RESTORE", date: "1835",
    source: "Vol XIII p 31 (13 Mar 1835), Vol II p 15 (30 Nov 1835): subtract “untill a running up when add complement”.",
    assumes: "The number added back is the subtrahend, with carriage; Babbage’s “add complement”, “from other Ax.” is not modelled further." },
  { way: "feel", ties: "subtract", label: "COMPARE FIRST", date: "NOV–DEC 1834",
    source: "Vol XIII history, image 91: feelers try the first figures of divisor and dividend; if equal, “feel the 2nd and so on untill an inequality”.",
    assumes: "Where the “1st fig.” is, and that equal numbers are subtracted: his words do not say. How feelers would read two axes is not known." },
  { way: "feel", ties: "advance", label: "COMPARE FIRST, READ STRICTLY", date: "NOV–DEC 1834",
    source: "The same passage, read as written: subtract only “if the former were smallest”.",
    assumes: "Equal numbers are not subtracted. Wrong whenever a remainder equals the subtrahend (7 ÷ 7 gives 0 r 7): shown to make the gap in the words visible." },
];

const PRESETS: { op: Op; a: string; d?: string; label: string; chart?: string[]; fixed?: { figures: number; offset: number; cages: number } }[] = [
  { op: "div", a: "9889", d: "49", label: "F/021–024, 13 JAN 1836", fixed: { figures: 3, offset: 2, cages: 5 },
    chart: ["04989", "00089", "06189", "00089", "00890", "06990", "00890", "08900", "04000", "00100", "04000"] },
  { op: "sqrt", a: "40601", label: "F/026–029, 15 JAN 1836", fixed: { figures: 3, offset: 4, cages: 6 },
    chart: ["030601", "000601", "050601", "000601", "006010", "065010", "006010", "060100", "020000", "080700", "020000"] },
  { op: "sqrt", a: "999998000001", label: "F/007’S PASTED WORKING, 1835 (INFERRED)" },
  { op: "div", a: "1012345", d: "99", label: "VOL II p 20, DEC 1835" },
  { op: "div", a: "7", d: "7", label: "A TIE" },
];

const clean = (s: string) => s.replace(/[^0-9]/g, "").slice(0, 12);
const LABELS: Record<string, string> = { tries: "TRIES", operations: "STATES WRITTEN", subtractions: "SUBTRACTIONS", overshoots: "OVERSHOOTS", restores: "RESTORES",
  steps: "STEPS", feels: "FEELS", decisions: "H-OD DECISIONS", teeth: "TEETH", carriage: "CARRIAGE TURNS" };

type Outcome = { s: Strategy; r?: Run; err?: string };

function hits(states: [string, string][], chart: string[]) {
  let j = 0, n = 0;
  for (const want of chart) { let k = j; while (k < states.length && states[k][1] !== want) k++; if (k < states.length) { n++; j = k + 1; } }
  return n;
}

function Strategies({ op }: { op: Op }) {
  const [p, setP] = useState(op === "div" ? 0 : 1);
  const [a, setA] = useState(PRESETS[op === "div" ? 0 : 1].a);
  const [d, setD] = useState(PRESETS[0].d!);
  const [pick, setPick] = useState(0);
  const preset = p >= 0 && PRESETS[p].op === op && PRESETS[p].a === a && (op === "sqrt" || PRESETS[p].d === d) ? PRESETS[p] : undefined;
  const plan = useMemo(() => {
    try { return a && (op === "sqrt" || (d && Number(d) > 0)) ? (preset?.fixed ?? setup(op, a, op === "div" ? d : null)) : null; } catch { return null; }
  }, [op, a, d, preset]);
  const outcomes: Outcome[] = useMemo(() => STRATEGIES.map(s => {
    if (!plan) return { s };
    try { return { s, r: run(op, a, op === "div" ? d : null, plan, s.way, s.ties) }; }
    catch (e) { return { s, err: e instanceof Refused ? e.message : String(e) }; }
  }), [op, a, d, plan]);
  const o = outcomes[pick];
  const chart = preset?.chart;
  return <>
    <div className="babbage-explorer-dates" role="radiogroup" aria-label="Operands">
      {PRESETS.map((q, i) => q.op === op && <button key={q.label} type="button" role="radio" aria-checked={preset === q}
        className={preset === q ? "on" : undefined} onClick={() => { setP(i); setA(q.a); if (q.d) setD(q.d); }}>
        <span className="record-voice">{q.label}</span><span>{op === "div" ? `${q.a} ÷ ${q.d}` : `√${q.a}`}</span>
      </button>)}
    </div>
    <div className="mill-inputs">
      <label>{op === "div" ? "DIVIDEND" : "RADICAND"} <input inputMode="numeric" value={a} onChange={e => { setA(clean(e.target.value)); setP(-1); }}/></label>
      {op === "div" && <label>DIVISOR <input inputMode="numeric" value={d} onChange={e => { setD(clean(e.target.value).slice(0, 6)); setP(-1); }}/></label>}
    </div>
    {!plan ? <p className="babbage-deck-idle">{op === "div" ? "Write a dividend and a divisor above zero." : "Write a radicand."}</p> : <>
      <div className="babbage-explorer-dates" role="radiogroup" aria-label="How each figure is ended">
        {STRATEGIES.map((s, i) => <button key={s.label} type="button" role="radio" aria-checked={pick === i}
          className={pick === i ? "on" : undefined} onClick={() => setPick(i)}>
          <span className="record-voice">{s.date}</span><span>{s.label}</span>
        </button>)}
        <button type="button" disabled aria-disabled="true" title="Babbage's method 3 of 13 March 1835: a trial subtraction on a subsidiary axis. Recorded, not modelled.">
          <span className="record-voice">MAR 1835</span><span>TRIAL ON A SUBSIDIARY AXIS — NOT MODELLED</span>
        </button>
      </div>
      <p className="babbage-explorer-note"><b>Source.</b> {o.s.source} <b>Assumed.</b> {o.s.assumes}</p>
      {o.err ? <p className="babbage-deck-idle">Refused: {o.err}</p> : o.r && <>
        <div className="babbage-deck-out"><table>
          <thead><tr><th className="record-voice">#</th><th className="record-voice">WHAT THE MILL DOES</th><th className="record-voice">REMAINDER WHEELS</th>{chart && <th className="record-voice">ON THE CHART?</th>}</tr></thead>
          <tbody>{o.r.states.map(([w, v], i) => <tr key={i}><td>{i + 1}</td><td>{w}</td><td><b>{v}</b></td>{chart && <td>{chart.includes(v) ? "✓" : "—"}</td>}</tr>)}</tbody>
        </table></div>
        {(() => { const c = check(op, a, op === "div" ? d : null, o.r, plan.figures); return <p className="babbage-explorer-note">
          {op === "div" ? "Quotient" : "Root"} figures <b>{o.r.result.join(", ")}</b>, remainder standing as <b>{o.r.remainder}</b>.
          {chart && <> Chart states found in order: <b>{hits(o.r.states, chart)} of {chart.length}</b> (the chart’s last step is not compared).</>}
          {" "}Checked afterwards with ordinary arithmetic, outside the run: {c.q.toString()} r {c.rem.toString()} {c.ok ? "✓" : "✗ wrong"}.
          {" "}Figures and first alignment supplied ({plan.figures} figures; {plan.cages} cages): the digit counting is not reconstructed.
        </p>; })()}
      </>}
      <div className="babbage-deck-out"><table>
        <caption className="record-voice">THE SAME OPERANDS, EVERY STRATEGY · EVENTS OF THIS MODEL, NOT TIMES</caption>
        <thead><tr><th/>{outcomes.map(x => <th key={x.s.label} className="record-voice">{x.s.label}</th>)}</tr></thead>
        <tbody>
          {KEYS.map(k => <tr key={k}><th className="record-voice">{LABELS[k]}</th>{outcomes.map(x => <td key={x.s.label}>{x.r ? x.r.counts[k] : "—"}</td>)}</tr>)}
          <tr><th className="record-voice">CORRECT</th>{outcomes.map(x => <td key={x.s.label}>{x.r ? (check(op, a, op === "div" ? d : null, x.r, plan.figures).ok ? "✓" : "✗") : "refused"}</td>)}</tr>
          {chart && <tr><th className="record-voice">CHART STATES</th>{outcomes.map(x => <td key={x.s.label}>{x.r ? `${hits(x.r.states, chart)} / ${chart.length}` : "—"}</td>)}</tr>}
        </tbody>
      </table></div>
      <p className="babbage-explorer-note">A feel is one cage of both numbers read; teeth count a figure f as f teeth; a carriage turn is one cage turned one tooth by a borrow or carry. The sources give no timing for feels or decisions, so no column is converted into time, and none of these trade-offs is put forward as Babbage’s reason. His own criterion in March 1835 was axes and carriages: the method kept needed “only two carriage”, so “two divisions or even three might be carried on together”.</p>
    </>}
  </>;
}

export function BabbageArithmeticMill() {
  const [op, setOp] = useState<Op | "mul">("div");
  return <figure className="babbage-explorer mill-sim">
    <figcaption className="record-voice">ONE MILL, THREE OPERATIONS / CHOOSE HOW EACH FIGURE ENDS</figcaption>
    <div className="babbage-explorer-dates" role="radiogroup" aria-label="Operation">
      {([["mul", "MULTIPLICATION", "11 JAN 1836"], ["div", "DIVISION", "13 JAN 1836"], ["sqrt", "SQUARE ROOT", "15 JAN 1836"]] as const).map(([k, l, dte]) =>
        <button key={k} type="button" role="radio" aria-checked={op === k} className={op === k ? "on" : undefined} onClick={() => setOp(k)}>
          <span className="record-voice">{dte}</span><span>{l}</span>
        </button>)}
    </div>
    {op === "mul" ? <BabbageMillSimulator/> : <Strategies key={op} op={op}/>}
  </figure>;
}
