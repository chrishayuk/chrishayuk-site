"use client";

import { useMemo, useState } from "react";
import { multiply, type Band } from "@/lib/babbage-mill";

/**
 * Give the provisional controller two numbers and step through what it does:
 * the bands the multiplier sets, the bolting each band writes, the wheels that
 * bolting puts in gear, and the figure wheels after each band. The run is
 * lib/babbage-mill.ts, the repository's controller ported tooth for tooth and
 * checked against it (tests/babbage-mill.test.ts). Ordinary arithmetic appears
 * once, to check the answer after the run, and is labelled.
 */

const PRESETS: { a: string; m: string; label: string; cages?: number }[] = [
  { a: "1028", m: "201", label: "F/018–019, 11 JAN 1836", cages: 6 },
  { a: "1028", m: "102", label: "THE MULTIPLIER REVERSED" },
  { a: "9999", m: "99999", label: "LONG CARRIES" },
  { a: "1234", m: "1000", label: "TRAILING ZEROS" },
  { a: "7", m: "0", label: "MULTIPLIER ZERO" },
];

/** Babbage's products, written in "Figures upon Axis B" after each band of F/018–019. */
const RECORDED = ["000000", "001028", "002056", "020560", "205600", "206628"];

/** Whole numbers written in figures only; anything else is refused, not silently changed. */
const invalid = (s: string) => !s ? "empty" : !/^\d+$/.test(s) ? `“${s}” is not a whole number written in figures` : s.length > 12 ? "more than 12 figures" : "";

function Wheel({ name, figs, role }: { name: string; figs: string; role: string }) {
  return <div className={`mill-wheel mill-${role.split(" ")[0]}`}>
    <span className="record-voice">{name}</span>
    {[...figs].map((f, i) => <span key={i} className="mill-cage">{f}</span>)}
    <span className="mill-role">{role === "idle" ? "" : role}</span>
  </div>;
}

function roles(b: Band): Record<string, string> {
  const out: Record<string, string> = {};
  for (const e of b.engagements) {
    const m = e.match(/^(\w) N\.o (\d)→(\w) N\.o (\d)( \+1)?$/);
    if (!m) continue;
    out[`${m[1]}${m[2]}`] = "gives";
    out[`${m[3]}${m[4]}`] = m[5] ? "receives a cage up" : m[1] === m[3] ? "retains" : "adds";
  }
  return out;
}

export function BabbageMillSimulator() {
  const [a, setA] = useState("1028");
  const [m, setM] = useState("201");
  const [cages, setCages] = useState<number | undefined>(6);
  const [i, setI] = useState(0);
  const bad = invalid(a) || invalid(m);
  const run = useMemo(() => (bad ? null : multiply(a, m, cages)), [a, m, cages, bad]);
  const historical = a === "1028" && m === "201";
  if (!run) return <figure className="babbage-explorer mill-sim"><div className="mill-inputs">
      <label>MULTIPLICAND <input inputMode="numeric" value={a} onChange={e => { setA(e.target.value.trim()); setCages(undefined); setI(0); }}/></label>
      <label>MULTIPLIER <input inputMode="numeric" value={m} onChange={e => { setM(e.target.value.trim()); setCages(undefined); setI(0); }}/></label>
    </div><p className="babbage-deck-idle">Refused: {bad}. Write a multiplicand and a multiplier in figures.</p></figure>;
  const n = run.bands.length;
  const k = Math.min(i, Math.max(n - 1, 0));
  const b = run.bands[k];
  const r = b ? roles(b) : {};
  const checked = BigInt(a) * BigInt(m);
  const ok = BigInt(run.product) === checked;
  return <figure className="babbage-explorer mill-sim">
    <figcaption className="record-voice">THE PROVISIONAL CONTROLLER / GIVE IT TWO WHOLE NUMBERS</figcaption>
    <div className="babbage-explorer-dates" role="radiogroup" aria-label="Operands">
      {PRESETS.map(p => <button key={p.label} type="button" role="radio" aria-checked={a === p.a && m === p.m}
        className={a === p.a && m === p.m ? "on" : undefined}
        onClick={() => { setA(p.a); setM(p.m); setCages(p.cages); setI(0); }}>
        <span className="record-voice">{p.label}</span><span>{p.a} × {p.m}</span>
      </button>)}
    </div>
    <div className="mill-inputs">
      <label>MULTIPLICAND <input inputMode="numeric" value={a} onChange={e => { setA(e.target.value.trim()); setCages(undefined); setI(0); }}/></label>
      <label>MULTIPLIER <input inputMode="numeric" value={m} onChange={e => { setM(e.target.value.trim()); setCages(undefined); setI(0); }}/></label>
    </div>
    {n === 0 ? <p>No bands.</p> : <>
      <div className="babbage-deck-bar">
        <button type="button" disabled={k === 0} onClick={() => setI(k - 1)}>← BAND</button>
        <span className="record-voice">BAND {k + 1} OF {n} · {b.kind === "step" ? "STEP" : "ADDITION"} · COUNTER K {b.K}</span>
        <button type="button" disabled={k >= n - 1} onClick={() => setI(k + 1)}>BAND →</button>
        <button type="button" disabled={k >= n - 1} onClick={() => setI(n - 1)}>LAST</button>
      </div>
      <p className="mill-words">“{b.words}”</p>
      <div className="mill-axes">
        {(["A", "B", "C"] as const).map(x => <div key={x} className="mill-axis">
          <span className="record-voice">{x === "A" ? "MULTIPLICAND, AXIS A" : x === "B" ? "PRODUCT, AXIS B" : "MULTIPLIER, AXIS C"}</span>
          <div className="mill-pair">
            <Wheel name="N.º 1" figs={b.wheels[`${x}1`]} role={r[`${x}1`] ?? "idle"}/>
            <Wheel name="N.º 2" figs={b.wheels[`${x}2`]} role={r[`${x}2`] ?? "idle"}/>
          </div>
        </div>)}
      </div>
      <div className="babbage-deck-out"><table><tbody>
        <tr><th className="record-voice">BOLTING WRITTEN</th><td>{Object.entries(b.labels).map(([c, l]) => <span key={c} className="mill-label">{c} <b>{l}</b></span>)}</td></tr>
        <tr><th className="record-voice">IN GEAR</th><td>{b.engagements.join("; ")}</td></tr>
        <tr><th className="record-voice">PRODUCT</th><td><b>{b.product}</b>{historical && cages === 6 && k < RECORDED.length && <> · Babbage wrote <b>{RECORDED[k]}</b> {b.product === RECORDED[k] ? "✓" : "✗"}</>}</td></tr>
      </tbody></table></div>
    </>}
    <p className="babbage-explorer-note">
      {n} bands, {run.turns.toLocaleString("en-GB")} single tooth turns, longest carry chain {run.longest_chain}. Product <b>{run.product.replace(/^0+(?=\d)/, "")}</b>.
      {" "}Checked afterwards with ordinary arithmetic, outside the run: {checked.toString()} {ok ? "✓" : "✗"}.
      {" "}A computational hypothesis: the counter, the bolting it writes and the gearing that bolting selects are this project’s, built from Babbage’s sheets and notebooks; they are not a reconstruction of the engine of January 1836.
    </p>
  </figure>;
}
