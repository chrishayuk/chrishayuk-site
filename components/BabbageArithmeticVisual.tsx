"use client";

import { Fragment, useMemo, useState } from "react";
import { run, alignChart, subNoCarry, type Way } from "@/lib/babbage-arithmetic";
import { CHARTS, PREVENTED_ON_CHART, WEEK, leanHref, toWheel, showWheel, rows, giverAfter, carriage, hodCage, type Dir, type Wheels } from "@/lib/babbage-arithmetic-visual";

/**
 * "Reconstructing Babbage's 1836 Arithmetic Processor", re-edited: figures to
 * try beside Babbage's pages. Every run is the page's own port of the
 * repository's controller (lib/babbage-arithmetic.ts, checked state for state
 * in tests/babbage-arithmetic.test.ts) or the tooth-by-tooth rows of
 * lib/babbage-arithmetic-visual.ts; ordinary arithmetic appears only in a check
 * made afterwards, and is labelled.
 */

/** A row of figure wheels, highest cage on the left, with warnings and marks. */
function WheelRow({ label, fig, warn, mark, compare, kind }: { label: string; fig: number[]; warn?: boolean[]; mark?: number; compare?: string; kind?: "chart" | "run" | "plain" }) {
  const shown = showWheel(fig);
  return <div className={`av-wheels av-wheels-${kind || "plain"}`}>
    <span className="record-voice av-wheels-label">{label}</span>
    <span className="av-cages" aria-label={`${label}: ${shown}`}>
      {[...fig].map((_, k) => fig.length - 1 - k).map(c => <span key={c}
        className={`av-cage${warn?.[c] ? " is-warn" : ""}${mark === c ? " is-mark" : ""}${compare && compare[fig.length - 1 - c] !== String(fig[c]) ? " is-diff" : ""}`}>
        {fig[c]}{warn?.[c] ? <i aria-hidden="true">•</i> : null}
      </span>)}
    </span>
  </div>;
}

/* ── 1. The week ─────────────────────────────────────────────────────────── */

export function ChartWeek() {
  const [i, setI] = useState(1);
  const w = WEEK[i], c = w.check();
  return <figure className="av-week">
    <figcaption className="record-voice">THREE CHARTS IN ONE WEEK · CHOOSE A DAY</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="The three charts">
      {WEEK.map((x, k) => <button key={x.date} type="button" role="radio" aria-checked={i === k} className={i === k ? "is-on" : undefined} onClick={() => setI(k)}>
        <span className="record-voice">{x.date}</span><span>{x.op}</span>
      </button>)}
    </div>
    <div className="av-week-card">
      <dl>
        <div><dt className="record-voice">SHEETS</dt><dd>{w.sheets}</dd></div>
        <div><dt className="record-voice">ON THE COVER</dt><dd>{w.cover}</dd></div>
        <div><dt className="record-voice">THE TABLE</dt><dd>{w.bands}</dd></div>
        <div><dt className="record-voice">ENDS WITH</dt><dd>{w.ends}</dd></div>
        <div><dt className="record-voice">CHECKED AFTERWARDS</dt><dd>{c.says} {c.ok ? "✓" : "✗"}</dd></div>
      </dl>
    </div>
    <p className="dv-note">The check is ordinary arithmetic, done on this page after the fact; nothing in the charts or the models uses it.</p>
  </figure>;
}

/* ── 2. The primitives, tooth by tooth ───────────────────────────────────── */

type Prim = { key: string; label: string; giver: string; partner: string; dir: Dir; giverName: string; partnerName: string; then: "carry" | "prevent" | "none"; note: string };
const PRIMS: Prim[] = [
  { key: "give", label: "GIVE OFF AND RETAIN", giver: "1028", partner: "0000", dir: "add", giverName: "MULTIPLICAND", partnerName: "RETAINING WHEEL", then: "none",
    note: "The giving wheel turns back to zero; the retaining wheel, at zero before, receives every tooth. The number is kept, on the other wheel. (F/018: “Give off and retain”.)" },
  { key: "add", label: "ADD, THEN CARRY", giver: "1028", partner: "1028", dir: "add", giverName: "MULTIPLICAND", partnerName: "PRODUCT", then: "carry",
    note: "Each cage keeps its own figure; a cage passing 9 → 0 is warned. Carriage acts on the warnings afterwards, a chain at a time." },
  { key: "sub", label: "SUBTRACT WITHOUT CARRIAGE", giver: "4900", partner: "0089", dir: "sub", giverName: "DIVISOR, PLACED", partnerName: "REMAINDER", then: "prevent",
    note: "The third band of the division: 89 less 4900. Cages passing 0 → 9 are warned. Executing the borrows would send one out of the top: the chart writes “Carriage prevented” instead." },
];

export function Primitives() {
  const [k, setK] = useState(0);
  const [n, setN] = useState(0);
  const [carried, setCarried] = useState(false);
  const p = PRIMS[k], cages = 5;
  const g = toWheel(p.giver, cages), b = toWheel(p.partner, cages);
  const w = rows(g, b, n, p.dir), done = n === 9;
  const carry = done && p.then === "carry" ? carriage(w, p.dir) : null;
  const shown = carried && carry?.rounds.length ? carry.rounds[carry.rounds.length - 1] : w.fig;
  const hod = done && p.then === "prevent" ? hodCage(w) : -1;
  return <figure className="av-prims">
    <figcaption className="record-voice">THE NINE ROWS · ONE TOOTH A ROW, EVERY CAGE AT ONCE</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="Primitive">
      {PRIMS.map((x, i) => <button key={x.key} type="button" role="radio" aria-checked={k === i} className={k === i ? "is-on" : undefined}
        onClick={() => { setK(i); setN(0); setCarried(false); }}><span>{x.label}</span></button>)}
    </div>
    <WheelRow label={p.giverName} fig={giverAfter(g, n)}/>
    <WheelRow label={p.partnerName} fig={shown} warn={carried ? undefined : w.warn} mark={hod >= 0 ? hod : undefined}/>
    <div className="av-controls">
      <label><span className="record-voice">ROW {n} OF 9</span><input type="range" min={0} max={9} value={n} onChange={e => { setN(Number(e.target.value)); setCarried(false); }} aria-label="Row"/></label>
      <button type="button" onClick={() => { setN(Math.min(9, n + 1)); setCarried(false); }} disabled={done}>NEXT ROW</button>
      {p.then === "carry" && <button type="button" disabled={!done || carried || !carry?.rounds.length} onClick={() => setCarried(true)}>CARRY</button>}
    </div>
    <p className="av-verdict" aria-live="polite">
      {!done ? `${n} of nine rows: ${p.dir === "add" ? "forward" : "back"} one tooth wherever the giver still has teeth.` :
        p.then === "carry" ? (carried ? `Carried: ${showWheel(shown)}. ${carry?.rounds.length} round${carry?.rounds.length === 1 ? "" : "s"} of carriage.` : `After nine rows: ${showWheel(w.fig)}, with ${w.warn.filter(Boolean).length} warning${w.warn.filter(Boolean).length === 1 ? "" : "s"} waiting. Press CARRY.`) :
        p.then === "prevent" ? <>After nine rows: <b>{showWheel(w.fig)}</b>. {hod >= 0 ? <>The marked cage is warned with only unwarned zeros above it, so a borrow would leave the top (H-OD, this project’s rule): <b>carriage prevented</b>, as the chart writes 06189.</> : "No warned cage stands under only zeros: the borrows can be made."}</> :
        `After nine rows the retaining wheel holds ${showWheel(w.fig)}; the giver stands at zero.`}
    </p>
    <p className="dv-note">{p.note} A dot marks a warning.</p>
  </figure>;
}

/* ── 3. The chart beside the run ─────────────────────────────────────────── */

const WAYS: { way: Way; label: string }[] = [
  { way: "prevent", label: "CARRIAGE PREVENTED" },
  { way: "restore", label: "SUBTRACT AND RESTORE" },
  { way: "feel", label: "COMPARE FIRST" },
];

function runOf(op: "div" | "sqrt", way: Way) {
  const c = CHARTS[op];
  return run(op, c.a, c.d, c.setup, way, "subtract");
}

export function ChartBesideRun() {
  const [op, setOp] = useState<"div" | "sqrt">("div");
  const [way, setWay] = useState<Way>("prevent");
  const [i, setI] = useState(0);
  const c = CHARTS[op];
  const r = useMemo(() => runOf(op, way), [op, way]);
  const al = useMemo(() => alignChart(r.states, [...c.states]), [r, c]);
  const n = r.states.length, at = Math.min(i, n - 1);
  const [what, value] = r.states[at];
  const band = al.at[at];
  const want = band ? c.states[band - 1] : undefined;
  const cages = c.setup.cages;
  const prev = at === 0 ? toWheel(c.a, cages) : toWheel(r.states[at - 1][1], cages);
  const m = /^subtract (\d+)/.exec(what);
  const sw = m ? subNoCarry(prev, toWheel(m[1], cages)) : null;
  const hod = sw && / carriage prevented/.test(what) ? hodCage({ fig: sw[0], warn: sw[1] }) : -1;
  const reset = () => setI(0);
  return <figure className="av-run">
    <figcaption className="record-voice">BABBAGE’S STATES BESIDE THE RECONSTRUCTED RUN · STEP THROUGH</figcaption>
    <div className="av-toggles">
      <div className="engine-tabs" role="radiogroup" aria-label="Chart">
        {(["div", "sqrt"] as const).map(o => <button key={o} type="button" role="radio" aria-checked={op === o} className={op === o ? "is-on" : undefined} onClick={() => { setOp(o); reset(); }}>
          <span className="record-voice">{CHARTS[o].sheets}</span><span>{o === "div" ? "9889 ÷ 49" : "√40601"}</span></button>)}
      </div>
      <div className="engine-tabs" role="radiogroup" aria-label="How each figure ends">
        {WAYS.map(x => <button key={x.way} type="button" role="radio" aria-checked={way === x.way} className={way === x.way ? "is-on" : undefined} onClick={() => { setWay(x.way); reset(); }}><span>{x.label}</span></button>)}
      </div>
    </div>
    <ol className="av-strip" aria-label="The run's states">
      {r.states.map(([, v], k) => <li key={k}><button type="button" className={`${k === at ? "is-on" : ""} ${al.at[k] ? "is-hit" : ""} ${/carriage prevented|runs up/.test(r.states[k][0]) ? "is-over" : ""}`} onClick={() => setI(k)} aria-label={`State ${k + 1}: ${v}`}>{k + 1}</button></li>)}
    </ol>
    <p className="av-what"><span className="record-voice">STATE {at + 1} OF {n}</span>{what}</p>
    <WheelRow label="THE RUN" kind="run" fig={toWheel(value, cages)} compare={want}/>
    {want ? <WheelRow label={`THE CHART, STATE ${band}`} kind="chart" fig={toWheel(want, cages)}/> : <p className="av-miss">No chart state in order matches this one{(c.states as readonly string[]).includes(value) ? "" : `: ${value} is not on the sheets`}.</p>}
    {sw && <WheelRow label="ROWS DONE, BEFORE CARRIAGE" fig={sw[0]} warn={sw[1]} mark={hod >= 0 ? hod : undefined}/>}
    {hod >= 0 && <p className="av-prevented"><span className="engine-kind engine-kind-record">RECORD</span> “Carriage prevented” is written on this band of the chart. <span className="engine-kind engine-kind-model">MODEL</span> H-OD reads the marked cage: warned, with only unwarned zeros above.</p>}
    <div className="av-controls">
      <button type="button" onClick={() => setI(Math.max(0, at - 1))} disabled={at === 0}>← BACK</button>
      <button type="button" onClick={() => setI(Math.min(n - 1, at + 1))} disabled={at === n - 1}>NEXT →</button>
      <span className="av-score" aria-live="polite"><b>{al.hits} of {c.states.length}</b> chart states written, in order · result {r.result.join(", ")}, remainder {r.remainder}</span>
    </div>
    <p className="dv-note">Figures and first alignment supplied ({c.setup.figures} figures, {cages} cages): the digit counting is not rebuilt. {op === "div" ? "The chart’s twelfth band, a final step, is not compared." : "The root’s starting rows are not scored."} The chart values are an AI agent’s transcription, unchecked by a person.</p>
  </figure>;
}

/* ── 4. Twelve subtractions, and H-OD ────────────────────────────────────── */

export function TwelveSubtractions() {
  const rowsOf = (op: "div" | "sqrt") => {
    const c = CHARTS[op], r = runOf(op, "prevent"), cages = c.setup.cages;
    return r.states.flatMap(([what], k) => {
      const m = /^subtract (\d+)/.exec(what);
      if (!m) return [];
      const prev = k === 0 ? toWheel(c.a, cages) : toWheel(r.states[k - 1][1], cages);
      const [fig, warn] = subNoCarry(prev, toWheel(m[1], cages));
      const hod = hodCage({ fig, warn }) >= 0;
      return [{ op, k: k + 1, from: showWheel(prev), sub: m[1].padStart(cages, "0"), hod, chart: (PREVENTED_ON_CHART[op] as readonly number[]).includes(k + 1) }];
    });
  };
  const all = [...rowsOf("div"), ...rowsOf("sqrt")];
  const agree = all.filter(x => x.hod === x.chart).length;
  return <figure className="av-twelve">
    <figcaption className="record-voice">EVERY SUBTRACTION OF THE TWO CHARTS · H-OD’S DECISION AGAINST WHAT IS WRITTEN</figcaption>
    <div className="babbage-deck-out"><table>
      <thead><tr><th className="record-voice">CHART</th><th className="record-voice">STATE</th><th className="record-voice">FROM</th><th className="record-voice">SUBTRACT</th><th className="record-voice">H-OD</th><th className="record-voice">THE CHART</th></tr></thead>
      <tbody>{all.map(x => <tr key={`${x.op}${x.k}`} className={x.chart ? "is-over" : undefined}>
        <td>{x.op === "div" ? "÷ 49" : "√"}</td><td>{x.k}</td><td>{x.from}</td><td>{x.sub}</td>
        <td>{x.hod ? "overshoots" : "borrows made"}</td><td>{x.chart ? "“Carriage prevented”" : "—"}</td></tr>)}</tbody>
    </table></div>
    <p className="av-verdict"><b>{agree} of {all.length}</b> agree. The decisions are computed on this page from the wheels; the right-hand column is the transcription.</p>
  </figure>;
}

/** Try any two numbers: the rows, the warnings, H-OD's cage, and the comparison made afterwards. */
export function TryHOD() {
  const [a, setA] = useState("00089");
  const [b, setB] = useState("04900");
  const ok = /^\d{1,6}$/.test(a) && /^\d{1,6}$/.test(b);
  const cages = Math.max(a.length, b.length);
  const R = toWheel(a, cages), S = toWheel(b, cages);
  const w: Wheels = ok ? (() => { const [fig, warn] = subNoCarry(R, S); return { fig, warn }; })() : { fig: [], warn: [] };
  const cage = ok ? hodCage(w) : -1;
  return <figure className="av-hod">
    <figcaption className="record-voice">TRY H-OD · ANY TWO NUMBERS, UP TO SIX FIGURES</figcaption>
    <div className="mill-inputs">
      <label>REMAINDER <input inputMode="numeric" value={a} onChange={e => setA(e.target.value.trim())}/></label>
      <label>SUBTRAHEND, PLACED <input inputMode="numeric" value={b} onChange={e => setB(e.target.value.trim())}/></label>
    </div>
    {!ok ? <p className="babbage-deck-idle">Refused: write each as up to six figures.</p> : <>
      <WheelRow label="AFTER THE NINE ROWS" fig={w.fig} warn={w.warn} mark={cage >= 0 ? cage : undefined}/>
      <p className="av-verdict" aria-live="polite">H-OD: <b>{cage >= 0 ? "overshoots — prevent carriage" : "make the borrows"}</b>. Checked afterwards with ordinary arithmetic: {Number(a)} {Number(a) < Number(b) ? "<" : "≥"} {Number(b)} {(cage >= 0) === (Number(a) < Number(b)) ? "✓" : "✗"}.</p>
    </>}
  </figure>;
}

/* ── 5. Three ways, scored ───────────────────────────────────────────────── */

export function WaysScored() {
  const data = (["div", "sqrt"] as const).map(op => ({ op, ways: WAYS.map(x => { const r = runOf(op, x.way); return { ...x, hits: alignChart(r.states, [...CHARTS[op].states]).hits, r }; }) }));
  return <figure className="av-ways">
    <figcaption className="record-voice">WHICH WAY WRITES THE CHARTS? · RUN NOW, ON THIS PAGE</figcaption>
    {data.map(d => <div key={d.op} className="av-ways-op">
      <p className="record-voice">{d.op === "div" ? "DIVISION, F/021–024" : "SQUARE ROOT, F/026–029"} · OF {CHARTS[d.op].states.length} STATES</p>
      {d.ways.map(x => <div key={x.way} className="av-bar">
        <span className="av-bar-label">{x.label}</span>
        <span className="av-bar-track"><span className="av-bar-fill" style={{ width: `${(100 * x.hits) / CHARTS[d.op].states.length}%` }}/></span>
        <b>{x.hits}</b>
        <span className="av-bar-note">{x.r.counts.operations} states · {x.r.counts.teeth} teeth · {x.r.counts.carriage} carriage turns</span>
      </div>)}
    </div>)}
    <p className="dv-note">All three end with the right figures here. Counts are events of this model, not times. The trial on a subsidiary axis (March 1835) is not modelled.</p>
  </figure>;
}

/* ── 6. What is proved, and on what ──────────────────────────────────────── */

const LADDER: { claim: string; status: "PROVED" | "PROVED IF H-OD" | "NOT CHECKED" | "OPEN"; on: string; names: string[] }[] = [
  { claim: "Give off and retain, an addition band, a step, the counter", status: "PROVED", on: "figures 0–9; the addition within capacity", names: ["give_off_retain", "add_band", "step_band", "add_loop"] },
  { claim: "Multiplication ends with the product", status: "PROVED", on: "the product fits the cages", names: ["multiply_correct"] },
  { claim: "Subtraction and addition without carriage restore every wheel; borrows give the difference or the tens’ complement", status: "PROVED", on: "figures 0–9", names: ["overshoot_path", "no_overshoot_exact"] },
  { claim: "H-OD is the comparison of the two numbers", status: "PROVED", on: "figures 0–9; the warnings come from the tooth turns", names: ["overshoot_iff", "warnings_from_teeth"] },
  { claim: "Division and square root give the right figures and remainder", status: "PROVED IF H-OD", on: "the decision is H-OD; a valid alignment; enough cages; figures and alignment supplied; per-figure termination proved for division", names: ["divide_correct_HOD", "sqrt_correct_HOD", "figure_terminates_HOD"] },
  { claim: "The Python and Lean controllers are one program", status: "NOT CHECKED", on: "Lean takes each row cage by cage, Python in sequence; the match is argued, not proved or checked by a run", names: [] },
  { claim: "Babbage’s mill of January 1836 decided overshoots this way", status: "OPEN", on: "no source read supports H-OD as his mechanism", names: [] },
];

export function ProofLadder() {
  const [i, setI] = useState(4);
  const x = LADDER[i];
  return <figure className="av-ladder">
    <figcaption className="record-voice">FROM WHEELS TO THE MILL · CHOOSE A RUNG</figcaption>
    <ol className="av-rungs">{LADDER.map((r, k) => <li key={r.claim}>
      <button type="button" aria-pressed={i === k} className={`${i === k ? "is-on" : ""} av-rung-${r.status.replace(/[^A-Z]/g, "").toLowerCase()}`} onClick={() => setI(k)}>
        <span className="record-voice">{r.status}</span><span>{r.claim}</span>
      </button></li>)}</ol>
    <p className="av-verdict" aria-live="polite"><b>{x.status}.</b> On: {x.on}.{x.names.length ? <> {x.names.map((n, k) => <Fragment key={n}>{k ? ", " : ""}<a className="babbage-lean" href={leanHref(n)}>{n}</a></Fragment>)}</> : null}</p>
  </figure>;
}
