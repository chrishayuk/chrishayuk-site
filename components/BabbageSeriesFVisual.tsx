"use client";

import { useMemo, useState } from "react";
import { F021, PERSISTENCE, PLATFORMS, boltedTo, predict, tally, verdict, type Prediction, type Reading } from "@/lib/babbage-series-f-visual";

/**
 * "Babbage's 1836 Mechanical Notation", re-edited: figures to try beside
 * Babbage's sheets. The data are in lib/babbage-series-f-visual.ts, from the
 * analytical-engine repository at fa29a6a, and checked in
 * tests/babbage-series-f-visual.test.ts.
 */

const fig = (x: number) => `${x > 0 ? "+" : "−"}${String(Math.abs(x)).replace(/^0/, "")}`;

/* ── 1. The twelve platforms of 5 January 1836 ───────────────────────────── */

export function PlatformTable() {
  const [k, setK] = useState(3);
  const parts = boltedTo(k);
  const H = 120, Z = 60, S = 46, W = 12 * 40 + 20;
  return <figure className="sf-platforms">
    <figcaption className="record-voice">F/013’S TWELVE PLATFORMS · PICK ONE, AND SEE WHAT F/021 BOLTS TO IT</figcaption>
    <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label="The twelve platforms of F/013 and their signed lifts">
      <line x1={0} x2={W} y1={Z} y2={Z} className="sf-zero"/>
      {Object.entries(PLATFORMS).map(([n, v]) => {
        const x = 10 + (+n - 1) * 40 + 20, y = Z - v * S;
        return <g key={n} className={`sf-plat${+n === k ? " is-on" : ""}`} onClick={() => setK(+n)} role="button" tabIndex={0} aria-label={`Platform ${n}, ${fig(v)}`}
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setK(+n); } }}>
          <rect x={x - 16} y={Math.min(Z, y)} width={32} height={Math.abs(y - Z)}/>
          <text x={x} y={H + 18} textAnchor="middle">{n}</text>
          <text x={x} y={v > 0 ? y - 4 : y + 12} textAnchor="middle" className="sf-plat-fig">{fig(v)}</text>
        </g>;
      })}
    </svg>
    <p className="cv-say" aria-live="polite">Platform {k} moves {PLATFORMS[k] > 0 ? "up" : "down"} by {String(Math.abs(PLATFORMS[k])).replace(/^0/, "")}. {parts.length
      ? <>On F/021, a fresh “B {k}” is written over {parts.map((p, i) => <span key={i}>{i ? (i === parts.length - 1 ? " and " : ", ") : ""}<strong>{p.part}</strong> in band {p.band}</span>)}: the reading says each moves {PLATFORMS[k] > 0 ? "up" : "down"} by {String(Math.abs(PLATFORMS[k])).replace(/^0/, "")} in that band’s first row.</>
      : <>F/021 writes no “B {k}”.</>}</p>
    <p className="cv-note">The figures are F/013’s heads. <span className="record-voice">RECORD</span> No held-out sheet heads its platforms, so every prediction takes direction and lift from this table. <span className="record-voice">MODEL</span></p>
  </figure>;
}

/* ── 2. One sheet, two readings ──────────────────────────────────────────── */

const said = (p: Prediction) => p.kind === "moves" ? `${p.lift > 0 ? "↑" : "↓"} ${String(Math.abs(p.lift)).replace(/^0/, "")}` : p.kind === "still" ? "still" : "moves ?";

export function TwoReadings() {
  const [reading, setReading] = useState<Reading>("persistent");
  const [shown, setShown] = useState(false);
  const preds = useMemo(() => F021.map(c => predict(c, reading)), [reading]);
  const t = useMemo(() => tally(F021, reading), [reading]);
  return <figure className="sf-readings">
    <figcaption className="record-voice">F/021, FOUR BANDS · CHOOSE A READING, SEE ITS FROZEN PREDICTIONS, THEN READ THE SHEET</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="The reading">
      {(["stateless", "persistent"] as const).map(r => <button key={r} type="button" role="radio" aria-checked={reading === r} className={reading === r ? "is-on" : undefined} onClick={() => { setReading(r); setShown(false); }}>
        <span className="record-voice">{r === "stateless" ? "A LABEL IS ONE ORDER" : "A BOLT PERSISTS (THE NOTE’S READING)"}</span>
        <span>{r === "stateless" ? "A part moves only in a band where a fresh “B k” is written" : "“B k” bolts the part to platform k until a U; while bolted it moves with k"}</span>
      </button>)}
    </div>
    <div className="cv-controls">
      <button type="button" onClick={() => setShown(s => !s)} aria-pressed={shown}>{shown ? "HIDE THE SHEET" : "READ THE SHEET"}</button>
      <span className="record-voice">{shown ? "EACH CELL: THE LABEL · THE PREDICTION · THE READER’S ROW-1 MARK" : "EACH CELL: THE LABEL · THE PREDICTION (MOVES ? = THE WAY NOT KNOWN)"}</span>
    </div>
    <div className="sf-grid-wrap"><table className="sf-grid">
      <thead><tr><th className="record-voice">PART</th>{[1, 2, 3, 4].map(b => <th key={b} className="record-voice">BAND {b}</th>)}</tr></thead>
      <tbody>{F021.map((c, i) => <tr key={c.name}>
        <th>{c.name}</th>
        {c.bands.map((b, j) => {
          const p = preds[i][j], v = verdict(p, b.seen);
          return <td key={j} className={shown ? `sf-${v}` : undefined} title={p.kind === "moves" ? `with platform ${p.platform}` : p.why}>
            <span className="sf-label">{b.label || "·"}</span>
            <span className="sf-pred">{said(p)}</span>
            {shown && <span className="sf-seen">{b.seen ? `↑ ${b.seen.figure}` : "nothing"}</span>}
          </td>;
        })}
      </tr>)}</tbody>
    </table></div>
    {shown
      ? <p className="cv-say" aria-live="polite">On this sheet, {reading === "persistent" ? "a bolt that persists" : "a label as one order"}: <strong>{t.hit} right, {t.miss} wrong</strong> of {t.hit + t.miss}. {reading === "stateless" ? "Its misses are ap, ′P, ′g, T2 and T3 moving again with no label, in the bands after their B, and the bare B’s of T2 and T3 in band 1." : "Its two misses are the bare B’s of T2 and T3 in band 1: v2 predicted no motion for a bare B, and on the ten sheets every one moved (0 of 37)."}</p>
      : <p className="cv-say" aria-live="polite">Each cell: the label written in that band, then what the reading predicted for row 1.</p>}
    <p className="cv-note">The predictions are the frozen ones (v2) for the two readings the test compared, M0 and M1, applied to the eleven columns of F/021 that carry a B or U label; its never-labelled columns are left out, and F/021 is one sheet of ten, chosen because its crops are shown here. A prediction of motion counts as right if an arrow goes the predicted way; every such arrow here also carries F/013’s lift, one written without its point (g, band 3: “6”). Labels from the inputs note; marks from a reader shown neither rules nor predictions, an AI agent; neither checked by a person. The test is the scored result, on all ten sheets. <span className="record-voice">RECORD</span></p>
  </figure>;
}

/* ── 3. The comparison that matters, on all ten sheets ───────────────────── */

export function PersistenceScore() {
  const [conv, setConv] = useState<"cropped" | "empty">("cropped");
  const s = PERSISTENCE[conv];
  const bar = (n: number, of: number) => <span className="sf-bar" aria-hidden="true"><span style={{ width: `${100 * n / of}%` }}/></span>;
  return <figure className="sf-score">
    <figcaption className="record-voice">PARTS BOLTED EARLIER, WITH NO LABEL OF THEIR OWN · THE SECOND HELD-OUT TEST</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="Cells where the paper ends inside row 1">
      {(["cropped", "empty"] as const).map(k => <button key={k} type="button" role="radio" aria-checked={conv === k} className={conv === k ? "is-on" : undefined} onClick={() => setConv(k)}>
        <span className="record-voice">{k === "cropped" ? "PAPER’S EDGE: UNSCORED" : "PAPER’S EDGE: NOT MOVING"}</span>
        <span>{k === "cropped" ? "Cells where the paper ends inside row 1 left out" : "Those cells counted as showing no arrow"}</span>
      </button>)}
    </div>
    <dl className="sf-score-rows">
      <div><dt><span className="record-voice">A BOLT PERSISTS</span></dt><dd>{bar(s.moved, s.cases)}<strong>{s.moved} / {s.cases}</strong></dd></div>
      <div><dt><span className="record-voice">ONLY A FRESH LABEL MOVES</span></dt><dd>{bar(s.still, s.cases)}<strong>{s.still} / {s.cases}</strong></dd></div>
    </dl>
    <ul className="sf-design">{s.byDesign.map(([d, m, n]) => <li key={d}><span className="record-voice">{d.toUpperCase()}</span> moved {m} of {n}</li>)}</ul>
    <p className="cv-say" aria-live="polite">Of the {PERSISTENCE.direction[0]} that moved, every one went the way F/013 gives the platform bolted earlier; {PERSISTENCE.lift[0]} of the {PERSISTENCE.lift[1]} with a figure by its lift. Released parts that moved: none of {conv === "cropped" ? PERSISTENCE.released.cropped[1] : PERSISTENCE.released.empty[1]}.</p>
    <p className="cv-note">Both conventions are reported because the choice was made after the transcription was seen. Three of the parts that did not move sit under U labels the list of labels had missed; they are scored as failures, as frozen. <span className="record-voice">RECORD</span></p>
  </figure>;
}
