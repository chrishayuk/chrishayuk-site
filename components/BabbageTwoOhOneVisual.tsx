"use client";

import { useMemo, useState } from "react";
import { THREE, HITS, rate, allThree, counts, path, run, type Admit, type Op, type Path, type Trace } from "@/lib/babbage-201-visual";
import { TCROPS } from "@/lib/babbage-201-crops";

const fmt = (n: bigint) => n.toString();
const SIGN: Record<Op, string> = { mul: "×", div: "÷", root: "√" };
const PATH_NAME: Record<Path, string> = { more: "MORE THAN ONCE", skip: "NOT AT ALL", once: "EXACTLY ONCE" };

function Crop({ k }: { k: string }) {
  const c = TCROPS[k];
  if (!c) return null;
  return <figure className="t2-crop">
    <img src={c.src} width={c.width} height={c.height} loading="lazy" alt={`${c.shelfmark}: ${c.shows}`}/>
    <figcaption className="record-voice">{c.shelfmark.toUpperCase()} · SCIENCE MUSEUM GROUP COLLECTION{c.url ? <> · <a href={c.url}>THE SCANS ↗</a></> : null}</figcaption>
  </figure>;
}

function answer(op: Op, t: Trace) {
  return op === "mul" ? fmt(t.result) : `${fmt(t.result)}, remainder ${fmt(t.remainder ?? BigInt(0))}`;
}

/** The three calculations of January 1836, side by side, with the sheets they come from. */
export function ThreeCalculations() {
  const [open, setOpen] = useState<number | null>(null);
  return <figure className="t2-three" aria-label="Three calculations of January 1836">
    <figcaption className="record-voice">THREE SURVIVING CALCULATIONS · JANUARY 1836 · BAB/F/018–029</figcaption>
    <ol className="t2-cards">
      {THREE.map((c, i) => {
        const t = run(c.op, c.a, c.b);
        return <li key={c.op} className="t2-card">
          <span className="record-voice">{c.date.toUpperCase()} · {c.name.toUpperCase()}</span>
          <p className="t2-sum">{c.op === "root" ? <>⌊√40601⌋ = <b>201</b></> : c.op === "div" ? <>9889 ÷ 49 = <b>201</b></> : <>1028 × <b>201</b></>}</p>
          <p className="t2-rest">{c.op === "mul" ? `= ${fmt(t.result)}` : `remainder ${fmt(t.remainder ?? BigInt(0))}`}</p>
          <button type="button" className="t2-show" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{open === i ? "HIDE THE SHEET" : "SEE THE SHEET"}</button>
          {open === i ? <div className="t2-sheet"><p className="t2-where">{c.where}</p>{c.crops.map(k => <Crop key={k} k={k}/>)}</div> : null}
        </li>;
      })}
    </ol>
    <p className="t2-why">Why does the same number keep appearing?</p>
    <p className="record-voice t2-credit">SCIENCE MUSEUM GROUP COLLECTION · READINGS BY AN AI AGENT</p>
  </figure>;
}

const PRESETS: { label: string; op: Op; a: string; b: string }[] = [
  { label: "1028 × 201", op: "mul", a: "1028", b: "201" },
  { label: "9889 ÷ 49", op: "div", a: "9889", b: "49" },
  { label: "√40601", op: "root", a: "40601", b: "" },
  { label: "123 × 345", op: "mul", a: "123", b: "345" },
  { label: "√999998000001", op: "root", a: "999998000001", b: "" },
];

const digits = (s: string) => s.replace(/[^0-9]/g, "").slice(0, 13);

/** Run a multiplication, division or square root the way the charts do, and see which path each figure takes. */
export function PathExplorer({ start = 0 }: { start?: number }) {
  const [op, setOp] = useState<Op>(PRESETS[start].op);
  const [a, setA] = useState(PRESETS[start].a);
  const [b, setB] = useState(PRESETS[start].b);
  const t = useMemo(() => {
    if (!a || (op !== "root" && !b)) return null;
    return run(op, BigInt(a), BigInt(b || "0"));
  }, [op, a, b]);
  const seen = new Set(t?.figures.map(f => path(f.figure)) ?? []);
  const every = seen.size === 3;
  const unit = op === "mul" ? "addition" : "subtraction";
  return <figure className="t2-paths" aria-label="Run an example figure by figure">
    <figcaption className="record-voice">RUN IT FIGURE BY FIGURE · REPEATED ADDITION AND SUBTRACTION, AS THE CHARTS DO</figcaption>
    <div className="t2-presets">{PRESETS.map(p => <button type="button" key={p.label} aria-pressed={op === p.op && a === p.a && b === p.b} onClick={() => { setOp(p.op); setA(p.a); setB(p.b); }}>{p.label}</button>)}</div>
    <div className="t2-inputs">
      <select aria-label="Operation" value={op} onChange={e => setOp(e.target.value as Op)}>
        <option value="mul">multiply</option><option value="div">divide</option><option value="root">square root</option>
      </select>
      {op === "root" ? <>√ <input aria-label="Number" inputMode="numeric" value={a} onChange={e => setA(digits(e.target.value))}/></>
        : <><input aria-label={op === "mul" ? "Multiplicand" : "Dividend"} inputMode="numeric" value={a} onChange={e => setA(digits(e.target.value))}/> {SIGN[op]} <input aria-label={op === "mul" ? "Multiplier" : "Divisor"} inputMode="numeric" value={b} onChange={e => setB(digits(e.target.value))}/></>}
    </div>
    {t?.error ? <p className="t2-miss" role="status">{t.error}</p> : t ? <>
      <ol className="t2-figs">{t.figures.map((f, i) => <li key={i} className={`t2-fig t2-${path(f.figure)}`}>
        <span className="t2-digit">{f.figure}</span>
        <span className="t2-ops">
          {op === "mul" && i > 0 ? <i className="t2-step">step</i> : null}
          {f.done.map((d, k) => <i key={k} className="t2-ok">{op === "mul" ? "+" : "−"}{fmt(d)}</i>)}
          {f.overshoot !== undefined ? <i className="t2-over" title="The subtraction overshoots and is undone">−{fmt(f.overshoot)} ✕ undone</i> : null}
          {op === "mul" && f.figure === 0 ? <i className="t2-none">no addition</i> : null}
        </span>
        <span className="record-voice t2-path">{PATH_NAME[path(f.figure)]}{f.figure === 9 ? " · THE MOST" : ""}</span>
      </li>)}</ol>
      <p className="t2-result">{op === "root" ? `⌊√${a}⌋` : `${a} ${SIGN[op]} ${b}`} = <b>{answer(op, t)}</b></p>
      <div className="t2-badges" role="status">{(["more", "skip", "once"] as Path[]).map(p => <span key={p} className={seen.has(p) ? "is-on" : ""}>{seen.has(p) ? "✓" : "·"} {PATH_NAME[p]}</span>)}</div>
      <p className="t2-verdict">{every ? `Every path: the ${unit} is repeated, skipped and taken exactly once.` : `Not every path: ${(["more", "skip", "once"] as Path[]).filter(p => !seen.has(p)).map(p => PATH_NAME[p].toLowerCase()).join(" or ")} never happens.`}</p>
    </> : null}
  </figure>;
}

/** All 900 three-figure numbers; the 32 that take every path are lit. */
export function ChanceGrid() {
  const [pick, setPick] = useState(201);
  const nums = useMemo(() => Array.from({ length: 900 }, (_, i) => 100 + i), []);
  const hit = allThree(pick);
  return <figure className="t2-grid-wrap" aria-label="Three-figure numbers that take every path">
    <figcaption className="record-voice">EVERY THREE-FIGURE NUMBER · LIT IF IT HAS A 0, A 1 AND A FIGURE ABOVE 1</figcaption>
    <div className="t2-grid" role="group" aria-label="100 to 999">
      {nums.map(n => <button type="button" key={n} aria-label={String(n)} title={String(n)} className={`${allThree(n) ? "is-hit" : ""}${n === pick ? " is-pick" : ""}`} onClick={() => setPick(n)}/>)}
    </div>
    <p className="t2-pick" role="status"><b>{pick}</b> {hit ? "takes every path: it has a 0, a 1 and a figure above 1." : `does not take every path: ${missing(pick)}.`} Tap any square; they run 100 to 999, row by row.</p>
    <p className="t2-rate">{HITS[3]} of 900 three-figure numbers do: about 1 in 28. Longer numbers do more often:</p>
    <table className="t2-rates"><thead><tr><th>FIGURES</th>{[3, 4, 5, 6].map(n => <th key={n}>{n}</th>)}</tr></thead>
      <tbody><tr><td>EVERY PATH</td>{[3, 4, 5, 6].map(n => <td key={n}>{(rate(n) * 100).toFixed(1)}%</td>)}</tr></tbody></table>
    <p className="t2-caveat">That is for figures drawn at random. People do not pick numbers at random: a small number with a zero, such as 201 or 1021, is also easy to work and to check.</p>
  </figure>;
}

function missing(n: number): string {
  const s = String(n), out: string[] = [];
  if (!/0/.test(s)) out.push("no 0"); if (!/1/.test(s)) out.push("no 1"); if (!/[2-9]/.test(s)) out.push("no figure above 1");
  return out.join(", ");
}

const ADMIT: { v: Admit; label: string }[] = [
  { v: "hand", label: "HAND-WORKED" }, { v: "mechanical", label: "MECHANICAL" }, { v: "dropped", label: "LEFT OUT" },
  // LEFT OUT with the slip counted (p ≈ 0.048) goes beyond the survey's §3.8 table; it is computed the same way.
];

/** The survey's counts under the reader's choices: where the root 999999 goes, and how row 5 is read. */
export function Sensitivity() {
  const [admit, setAdmit] = useState<Admit>("hand");
  const [written, setWritten] = useState(false);
  const c = counts(admit, written);
  const side = (s: "M" | "H") => c.rows.filter(r => r.side === s);
  return <figure className="t2-sens" aria-label="How the count depends on two choices">
    <figcaption className="record-voice">THE SURVEY · CONTROLLING NUMBERS OF THREE OR MORE FIGURES</figcaption>
    <div className="t2-choice"><span className="record-voice">COUNT 999999 AS</span>
      {ADMIT.map(o => <button type="button" key={o.v} aria-pressed={admit === o.v} onClick={() => setAdmit(o.v)}>{o.label}</button>)}</div>
    <div className="t2-choice"><span className="record-voice">READ ROW 5 AS</span>
      <button type="button" aria-pressed={!written} onClick={() => setWritten(false)}>10225, HIS WORKING</button>
      <button type="button" aria-pressed={written} onClick={() => setWritten(true)}>11225, AS WRITTEN</button></div>
    <div className="t2-sides">
      {(["M", "H"] as const).map(s => <div key={s} className="t2-side">
        <p className="record-voice">{s === "M" ? "MECHANICAL NOTATIONS" : "HAND-WORKED"} · {s === "M" ? c.a : c.c} OF {s === "M" ? c.m : c.h} TAKE EVERY PATH</p>
        <ul>{side(s).map(r => <li key={r.id} className={r.hit ? "is-hit" : ""}><b>{r.n}</b> <span>{r.what}, {r.when}</span> <i>{r.hit ? "✓" : "✗"}</i></li>)}</ul>
      </div>)}
    </div>
    <p className="t2-p" role="status">Fisher’s exact test, one-sided: <b>p ≈ {c.p < 0.1 ? c.p.toFixed(3) : c.p.toFixed(2)}</b>. If figures were random, about {c.expected.toFixed(2)} of the mechanical examples would be expected to take every path.</p>
    <p className="t2-caveat">{c.p < 0.05 ? "Under 0.05 only with two choices that both favour the hypothesis, and still a test of a hypothesis formed after its supporting examples were seen." : "Not significant with these choices. p falls under 0.05 only when the slip is counted and 999999 is kept off the mechanical side, and every count tests a hypothesis formed after its supporting examples were seen."}</p>
  </figure>;
}

/** The arithmetic that is consistent with starting from 201. */
export function Backwards() {
  return <figure className="t2-back" aria-label="Working backwards from 201">
    <figcaption className="record-voice">WORKING BACKWARDS FROM AN ANSWER</figcaption>
    <ul>
      <li><b>49 × 201 + 40 = 9889</b><span>the division of 13 January 1836</span></li>
      <li><b>201 × 201 + 200 = 40601</b><span>the square root of 15 January 1836</span></li>
      <li><b>2314 × 436 = 1008904</b><span>multiplied out first, then divided, March 1835 (Vol XIII pp 22–24)</span></li>
    </ul>
  </figure>;
}
