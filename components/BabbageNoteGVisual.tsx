"use client";

import { useId, useMemo, useState } from "react";
import { EXPECTED, LOVELACE_P730, ROWS, STAGES, groups, runTable, show, type Reading, type Step } from "@/lib/babbage-note-g-visual";

/**
 * "Two readings of Ada Lovelace's Note G", re-edited: figures to try beside
 * the plate and the text. The table run is lib/babbage-note-g-visual.ts, which
 * tests/babbage-note-g-visual.test.ts checks column for column against the
 * repository's machine running its decks (a9a0b50).
 */

const sub = (k: number) => String(k).replace(/\d/g, d => "₀₁₂₃₄₅₆₇₈₉"[+d]);
const fmt = (s: string) => s.replace("-", "−");

/* ── 1. Step through Lovelace's table ─────────────────────────────────────── */

export function TableStepper({ stages = false, start = "printed" }: { stages?: boolean; start?: string }) {
  const [stage, setStage] = useState(start);
  const [i, setI] = useState(0);
  const n = 4;
  const st = STAGES.find(s => s.key === stage)!;
  const run = useMemo(() => runTable(n, "A", st.changes), [st]);
  const steps = run.steps;
  const step: Step = steps[i];
  const end = i === steps.length - 1;
  const counts = useMemo(() => {
    const c: Record<number, number> = {};
    for (const s of steps.slice(0, i + 1)) if (s.kind === "op") c[s.op] = (c[s.op] ?? 0) + 1;
    return c;
  }, [steps, i]);
  const row = step.kind === "op" ? ROWS[step.op - 1] : null;
  const changed = step.kind === "op" ? [...step.wrote, ...step.zeroed] : [];
  const cols = [10, 11, 13, 24];
  const pick = (k: string) => { setStage(k); setI(0); };
  return <figure className="lg-stepper">
    <figcaption className="record-voice">{stages ? "APPLY THE CHANGES, ONE KIND AT A TIME · n = 4 · B₇ SHOULD BE −1/30" : "LOVELACE’S TABLE, AS PRINTED · n = 4 · STEP THROUGH IT"}</figcaption>
    {stages && <div className="engine-tabs" role="radiogroup" aria-label="Which changes">
      {STAGES.map(s => <button key={s.key} type="button" role="radio" aria-checked={stage === s.key} className={stage === s.key ? "is-on" : undefined} onClick={() => pick(s.key)}>
        <span className="record-voice">{s.label}</span><span>V₂₄ = {fmt(s.result)}</span>
      </button>)}
    </div>}
    <ol className="lg-rows" aria-label="The 25 operations; a figure is the number of times each has been done">
      {ROWS.map(r => <li key={r.op} className={`${step.kind === "op" && step.op === r.op ? "is-on" : ""}${counts[r.op] ? " is-done" : ""}${r.op === 13 || r.op === 24 ? " lg-break" : ""}`}>
        <button type="button" onClick={() => { const k = steps.findIndex(s => s.kind === "op" && s.op === r.op); if (k >= 0) setI(k); }} aria-label={`Operation ${r.op}`}>
          <span>{r.op}</span>{counts[r.op] ? <small>{counts[r.op] > 1 ? `×${counts[r.op]}` : "✓"}</small> : null}
        </button>
      </li>)}
    </ol>
    <div className="cv-controls">
      <button type="button" onClick={() => setI(0)} disabled={i === 0}>START</button>
      <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>◀ BACK</button>
      <button type="button" onClick={() => setI(Math.min(steps.length - 1, i + 1))} disabled={end}>STEP ▶</button>
      <button type="button" onClick={() => setI(steps.length - 1)} disabled={end}>TO THE END</button>
      <span className="record-voice">STEP {i + 1} OF {steps.length}</span>
    </div>
    <div className="lg-now" aria-live="polite">
      {row && step.kind === "op" ? <>
        <p className="lg-plate"><span className="record-voice">THE PLATE · OPERATION {row.op}{step.pass ? ` · PASS ${step.pass}` : ""}</span>
          <span className="lg-row"><b>{row.sign}</b> {row.acted} <span aria-hidden="true">→</span> {row.receiving} <span className="lg-stmt">{row.statement}</span></span></p>
        {row.op === 4 && stage !== "printed" && <p className="lg-change"><span className="record-voice">CHANGED</span> run as ²V₄ ÷ ²V₅: the statement of results says (2n − 1)/(2n + 1)</p>}
        {row.op === 21 && st.changes.op21 && <p className="lg-change"><span className="record-voice">CHANGED</span> takes its factor from V{sub(21 + step.pass)}, one column further on each pass, as the text says; six cards not in the table do it</p>}
        {row.op === 24 && st.changes.op24 && <p className="lg-change"><span className="record-voice">CHANGED</span> run as ⁰V₂₄ − ⁴V₁₃: B₇ is minus the sum; the table leaves signs aside</p>}
      </> : step.kind === "course" ? <p className="lg-plate"><span className="record-voice">AFTER OPERATION {step.after} · NOT A ROW OF THE TABLE</span><span className="lg-row">{step.text}</span></p> : null}
      <dl className="lg-cols">
        {cols.map(c => <div key={c} className={changed.includes(c) ? "is-changed" : undefined}>
          <dt>V{sub(c)}</dt><dd>{show(step.store[c] ?? { n: BigInt(0), d: BigInt(1) })}</dd>
        </div>)}
      </dl>
    </div>
    <p className="cv-say" aria-live="polite">{end
      ? <>The run ends with <strong>V₂₄ = {fmt(st.result)}</strong>{st.result === "-1/30" ? <>: B₇, as it should be.</> : <>, where B₇ is −1/30.</>} The cycle 13 to 23 passed {run.passes} times, n − 2.</>
      : <>The repetition is done as Reading A: after Operation 23 the cards back to 13 while V₁₀ is greater than zero.</>}</p>
    <p className="cv-note">The plate’s rows as transcribed, an AI agent’s reading of one printed copy, unchecked by a person. Each operation is run on exact fractions, with B₁, B₃, B₅ given on V₂₁ to V₂₃ as the table assumes; columns the table restores to zero are zeroed after their operation. This figure runs a small interpreter written for this page, not the repository’s machine; the deck runners below run that machine, compiled to WebAssembly. The tests run both on the same decks and compare every column of the final store, for n = 1 to 5 and every version shown: a differential test, not a proof that the two are the same. <span className="record-voice">MODEL</span></p>
  </figure>;
}

/* ── 2. The two courses ──────────────────────────────────────────────────── */

const BOXES = [
  { g: "(1…7)", x: 10 }, { g: "(8…12)", x: 150 }, { g: "(13…23)", x: 290 }, { g: "(24, 25)", x: 430 },
];

function Flow({ reading }: { reading: Reading }) {
  const W = 540, Y = 70, H = 36, w = 100;
  const mk = `lg-arr-${reading}-${useId().replace(/:/g, "")}`;
  return <svg viewBox={`0 0 ${W} 180`} role="img" aria-label={reading === "A"
    ? "Reading A: the groups in order; after 23 the cards back to 13 while V10 is greater than zero; operations 7 and 12 have no forward course"
    : "Reading B: forward courses from 7 and 12 to 24 when V10 is zero; the repetition of 13 to 23 counted n − 2 times"}>
    <defs><marker id={mk} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
    {BOXES.map((b, k) => <g key={b.g}>
      <rect x={b.x} y={Y} width={w} height={H} className="lg-box"/>
      <text x={b.x + w / 2} y={Y + 23} textAnchor="middle" className="lg-box-t">{b.g}</text>
      {k < 3 && <line x1={b.x + w} y1={Y + H / 2} x2={BOXES[k + 1].x - 2} y2={Y + H / 2} className="lg-edge" markerEnd={`url(#${mk})`}/>}
    </g>)}
    {reading === "A" ? <>
      <path d={`M ${290 + w - 10} ${Y + H} C ${290 + w - 10} ${Y + H + 40}, ${300} ${Y + H + 40}, ${300} ${Y + H + 2}`} className="lg-edge lg-cond" markerEnd={`url(#${mk})`}/>
      <text x={340} y={Y + H + 52} textAnchor="middle" className="lg-edge-t">back while V₁₀ &gt; 0 (a result decides)</text>
      <text x={60} y={Y - 10} textAnchor="middle" className="lg-edge-t lg-muted">7: no forward course</text>
      <text x={200} y={Y - 10} textAnchor="middle" className="lg-edge-t lg-muted">12: no forward course</text>
    </> : <>
      <path d={`M ${100} ${Y} C ${100} ${Y - 55}, ${470} ${Y - 55}, ${470} ${Y - 2}`} className="lg-edge lg-cond" markerEnd={`url(#${mk})`}/>
      <path d={`M ${240} ${Y} C ${240} ${Y - 32}, ${460} ${Y - 32}, ${460} ${Y - 2}`} className="lg-edge lg-cond" markerEnd={`url(#${mk})`}/>
      <text x={285} y={Y - 44} textAnchor="middle" className="lg-edge-t">ahead to 24 if V₁₀ = 0 (a result decides)</text>
      <path d={`M ${290 + w - 10} ${Y + H} C ${290 + w - 10} ${Y + H + 40}, ${300} ${Y + H + 40}, ${300} ${Y + H + 2}`} className="lg-edge" markerEnd={`url(#${mk})`}/>
      <text x={340} y={Y + H + 52} textAnchor="middle" className="lg-edge-t">back, counted n − 2 times (count from Operation 12)</text>
    </>}
  </svg>;
}

export function TwoCourses({ withN = false, startN = 4 }: { withN?: boolean; startN?: number }) {
  const [reading, setReading] = useState<Reading>("A");
  const [n, setN] = useState(startN);
  const a = useMemo(() => runTable(n, "A"), [n]);
  const b = useMemo(() => runTable(n, "B"), [n]);
  const lines: [string, string[], string, string | null][] = [
    ["LOVELACE, p 730", LOVELACE_P730[n - 1], "", null],
    ["READING A", groups(a), show(a.store[10]), show(a.store[20 + n])],
    ["READING B", groups(b), show(b.store[10]), show(b.store[20 + n])],
  ];
  const lov = LOVELACE_P730[n - 1].join(" ");
  return <figure className="lg-courses">
    <figcaption className="record-voice">{withN ? "CHOOSE A NUMBER · WHICH GROUPS OF OPERATIONS DOES EACH READING PASS?" : "ONE SENTENCE, TWO ARRANGEMENTS OF THE CARDS · CHOOSE A READING"}</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="The reading">
      {(["A", "B"] as const).map(r => <button key={r} type="button" role="radio" aria-checked={reading === r} className={reading === r ? "is-on" : undefined} onClick={() => setReading(r)}>
        <span className="record-voice">READING {r}</span>
        <span>{r === "A" ? "The test ends the repetition: a backing a result makes effective" : "The repetition is counted; the test only steps forward"}</span>
      </button>)}
    </div>
    <Flow reading={reading}/>
    {withN && <>
      <div className="engine-tabs lg-n" role="radiogroup" aria-label="Which Number">
        {[1, 2, 3, 4, 5].map(k => <button key={k} type="button" role="radio" aria-checked={n === k} className={n === k ? "is-on" : undefined} onClick={() => setN(k)}>
          <span className="record-voice">n = {k}</span><span>B{sub(2 * k - 1)} = {fmt(EXPECTED[k - 1])}</span>
        </button>)}
      </div>
      <table className="lg-paths"><thead><tr><th/><th className="record-voice">GROUPS PASSED</th><th className="record-voice">V₁₀ AT THE END</th><th className="record-voice">B{sub(2 * n - 1)}</th></tr></thead>
        <tbody>{lines.map(([who, gs, v10, res]) => <tr key={who} className={who === `READING ${reading}` ? "is-on" : undefined}>
          <th className="record-voice">{who}</th>
          <td>{gs.map((g, k) => <span key={k} className="lg-chip">{g}</span>)}{res !== null && <span className="lg-match">{gs.join(" ") === lov ? "as her list" : "more than her list"}</span>}</td>
          <td>{v10 || "—"}</td><td>{res ?? "—"}</td>
        </tr>)}</tbody></table>
      <p className="cv-say" aria-live="polite">{n <= 2
        ? <>For n = {n} Lovelace’s list stops before {n === 1 ? "(8…12)" : "(13…23)"}. Reading B takes the forward course at Operation {n === 1 ? 7 : 12}; Reading A cannot, runs on through operations the engine would skip, and ends with V₁₀ = {show(a.store[10])}. Both still give {fmt(EXPECTED[n - 1])}.</>
        : <>For n = {n} both readings pass the groups her list gives, the cycle {n - 2} time{n > 3 ? "s" : ""}, and end with V₁₀ = 0.</>}</p>
    </>}
    <p className="cv-note">Both arrangements run Lovelace’s table with the three changes. Under Reading B, where the count comes from is not in the text; here a combinatorial card puts Operation 12’s result, n − 2, on the wheels. Her lists on p 730 are read from the page, an AI agent’s reading; the groups each reading passes are counted from a run of this page’s interpreter, tested against the repository’s machine. <span className="record-voice">MODEL</span></p>
  </figure>;
}
