"use client";

import { useMemo, useState } from "react";
import { axisSteps, towerPasses, traceCards, TRACE_DECK, type Arrangement, type RunUp } from "@/lib/babbage-control-visual";

/**
 * "Where Babbage's 1836 count comes from", re-edited: figures to try beside
 * Babbage's pages. Each follows a rule of the repository's machine
 * (docs/semantics.md at a9093f5), computed in lib/babbage-control-visual.ts and
 * checked in tests/babbage-control-visual.test.ts. The decks themselves run in
 * the repository's own machine, compiled for the browser, in the deck runners
 * below these figures.
 */

/* ── 1. The axis of 7 March 1836 ─────────────────────────────────────────── */

const AXIS_EVENT: Record<string, string> = {
  set: "the number of repetitions put on the axis",
  subtract: "unity subtracted, before the operation",
  operate: "the operation",
  "run-up": "unity subtracted from 000: a running up, and the operation is suspended",
};

export function AxisCount() {
  const [n, setN] = useState(3);
  const [source, setSource] = useState<"card" | "store">("card");
  const [i, setI] = useState(0);
  const steps = useMemo(() => axisSteps(n), [n]);
  const s = steps[Math.min(i, steps.length - 1)];
  const ops = steps.slice(0, i + 1).filter(x => x.event === "operate").length;
  return <figure className="cv-axis">
    <figcaption className="record-voice">THE AXIS OF 7 MARCH 1836 · STEP IT, THEN SAY WHERE THE NUMBER CAME FROM</figcaption>
    <div className="cv-controls">
      <label><span className="record-voice">REPETITIONS</span>
        <input type="range" min={1} max={6} value={n} onChange={e => { setN(+e.target.value); setI(0); }} aria-label="The number of repetitions"/> <strong>{n}</strong></label>
      <button type="button" onClick={() => setI(k => Math.min(k + 1, steps.length - 1))} disabled={i >= steps.length - 1}>STEP</button>
      <button type="button" onClick={() => setI(0)}>RESET</button>
    </div>
    <div className="cv-axis-row">
      <span className="record-voice">AXIS</span>
      <span className={`cv-axis-wheels${s.event === "run-up" ? " is-runup" : ""}`} aria-label={`The axis reads ${s.axis}`}>{[...s.axis].map((d, k) => <span key={k}>{d}</span>)}</span>
      <span className="record-voice cv-axis-ops">OPERATIONS DONE: {ops}</span>
    </div>
    <p className="cv-say" aria-live="polite">{AXIS_EVENT[s.event]}{s.event === "run-up" ? `, after ${n} operations.` : "."}</p>
    <div className="engine-tabs" role="radiogroup" aria-label="Where the number comes from">
      {(["card", "store"] as const).map(k => <button key={k} type="button" role="radio" aria-checked={source === k} className={source === k ? "is-on" : undefined} onClick={() => setSource(k)}>
        <span className="record-voice">{k === "card" ? "READING A" : "READING B"}</span>
        <span>{k === "card" ? "From a number card, fixed when the deck was written" : "Taken from the store, a number the engine computed"}</span>
      </button>)}
    </div>
    <p className="cv-note">{source === "card"
      ? `The ${n} is fixed before the engine starts. The same card gives the same count every time it is read.`
      : `The ${n} was left in the store by earlier cards. Next time it may be larger, and larger again: the count can grow with the computation.`}
      {" "}The page allows both. <span className="record-voice">OPEN</span></p>
    <p className="cv-note">The three-figure axis running up to 999 is an illustration; that n on the axis gives n operations is the model’s rule 3. <span className="record-voice">MODEL</span></p>
  </figure>;
}

/* ── 2. The tower deck under the two readings ────────────────────────────── */

export function TowerReadings() {
  const [reading, setReading] = useState<"store" | "card">("store");
  const [c, setC] = useState(4);
  const [n, setN] = useState(4);
  const passes = useMemo(() => towerPasses(n, reading, c), [n, reading, c]);
  const shown = (p: { value: bigint | null; figures: number }) => p.figures < 0 ? "too large to compute here" : p.value === null ? `a number of ${p.figures.toLocaleString("en-GB")} figures` : p.value.toLocaleString("en-GB");
  return <figure className="cv-tower">
    <figcaption className="record-voice">ONE DECK, TWO READINGS · EACH PASS: v1 ← 1 MULTIPLIED BY 2, “COUNT” TIMES</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="Where the repetition count comes from">
      {(["store", "card"] as const).map(k => <button key={k} type="button" role="radio" aria-checked={reading === k} className={reading === k ? "is-on" : undefined} onClick={() => setReading(k)}>
        <span className="record-voice">{k === "store" ? "MODEL B · FROM THE STORE" : "MODEL A · FROM A NUMBER CARD"}</span>
        <span>{k === "store" ? "The count is v1, the last pass’s result" : "The nearest Model A deck: the count c from a number card"}</span>
      </button>)}
    </div>
    <div className="cv-controls">
      <label><span className="record-voice">PASSES (THE WHEELS)</span>
        <input type="range" min={1} max={5} value={n} onChange={e => setN(+e.target.value)} aria-label="Passes"/> <strong>{n}</strong></label>
      {reading === "card" && <label><span className="record-voice">COUNT ON THE CARD</span>
        <input type="range" min={1} max={8} value={c} onChange={e => setC(+e.target.value)} aria-label="The count on the card"/> <strong>{c}</strong></label>}
    </div>
    <ol className="cv-passes">
      {passes.map((p, k) => <li key={k}><span className="record-voice">PASS {k + 1}</span><span>v1 = {shown(p)}</span></li>)}
    </ol>
    <p className="cv-say" aria-live="polite">{reading === "store"
      ? `2↑↑${n}: 2 raised to itself ${n} times. Each pass raises 2 to the number the last pass made.`
      : `2^${c} on every pass. A count fixed on a card cannot grow with the computation; the theorem says no deck of this reading gives 2↑↑n for every n.`}</p>
    <p className="cv-note">{reading === "store"
      ? "The deck is the repository’s tower-halting. This figure computes its v1 in ordinary arithmetic; the deck runner below runs the cards themselves."
      : "Model A does not admit tower-halting as written: its count is read from the store, not from a number card. This is the same cards with the count from a number card instead, computed here in ordinary arithmetic; no theorem or test runs this deck."} <span className="record-voice">MODEL</span></p>
  </figure>;
}

/* ── 3. The cards of December 1837 and 30 May 1838 ───────────────────────── */

export function CardTrace() {
  const [arr, setArr] = useState<Arrangement>("1837");
  const [w, setW] = useState(3);
  const [target, setTarget] = useState(0);
  const [runUp, setRunUp] = useState<RunUp>("zero");
  const [withB, setWithB] = useState(false);
  const [i, setI] = useState(0);
  const t = useMemo(() => traceCards({ arrangement: arr, w, target, runUp, withB, limit: 60 }), [arr, w, target, runUp, withB]);
  const reset = () => setI(0);
  const step = t.steps[Math.min(i, t.steps.length - 1)];
  const done = i >= t.steps.length - 1;
  const deck = withB ? TRACE_DECK : TRACE_DECK.slice(0, 6);
  const eff = arr === "1837" ? 0 : target;
  const ending = t.end === "halts" ? `Halts by passing its last card. The repeated group passed ${t.passes.join(", ")} times.`
    : t.end === "error" ? "Ends in an error: a counted backing with no number on the wheels (an idealisation; the pages do not say)."
    : `Runs on: still going after ${t.steps.length} cards, the group passing ${t.passes.join(", ")}${t.passes.length ? ", …" : ""} times. It never halts by passing its last card.`;
  return <figure className="cv-trace">
    <figcaption className="record-voice">THE CARDS OF PP 161–162 · STEP THROUGH THEM</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="The date">
      {(["1837", "1838"] as const).map(k => <button key={k} type="button" role="radio" aria-checked={arr === k} className={arr === k ? "is-on" : undefined} onClick={() => { setArr(k); reset(); }}>
        <span className="record-voice">{k === "1837" ? "DECEMBER 1837" : "30 MAY 1838"}</span>
        <span>{k === "1837" ? "Backing to the first card only" : "Backing to any card"}</span>
      </button>)}
    </div>
    <ol className="cv-cards" aria-label="The deck">
      {deck.map((card, k) => <li key={k} className={`cv-card cv-card-${card.kind}${step.card === k ? " is-on" : ""}${k === eff ? " is-target" : ""}`}>
        <span className="cv-card-name">{card.name}</span>
        <span className="record-voice">{card.kind === "op" ? `GROUP ${card.group}` : card.kind === "counted" ? "COUNTED BACKING" : card.kind === "set" ? "COMBINATORIAL" : "(b) ALWAYS BACKS"}</span>
      </li>)}
    </ol>
    <div className="cv-controls">
      <label><span className="record-voice">ON THE WHEELS</span>
        <input type="range" min={1} max={5} value={w} onChange={e => { setW(+e.target.value); reset(); }} aria-label="The number on the wheels"/> <strong>{w}</strong></label>
      {arr === "1838" && <label><span className="record-voice">K BACKS TO</span>
        <select value={target} onChange={e => { setTarget(+e.target.value); reset(); }} aria-label="The card K backs to">
          {[0, 1, 2].map(k => <option key={k} value={k}>{TRACE_DECK[k].name}</option>)}
        </select></label>}
      <label><input type="checkbox" checked={withB} onChange={e => { setWithB(e.target.checked); reset(); }}/> Card (b)</label>
      <label><span className="record-voice">THE WHEELS RUN UP</span>
        <select value={runUp} onChange={e => { setRunUp(e.target.value as RunUp); reset(); }} aria-label="When the wheels run up">
          <option value="zero">at 0: n passes (the reading used)</option>
          <option value="minus-one">at −1: n + 1 passes (the other)</option>
        </select></label>
    </div>
    <div className="cv-controls">
      <button type="button" onClick={() => setI(k => Math.min(k + 1, t.steps.length - 1))} disabled={done}>STEP</button>
      <button type="button" onClick={() => setI(t.steps.length - 1)} disabled={done}>TO THE END</button>
      <button type="button" onClick={reset}>RESET</button>
      <span className="record-voice">CARD {i + 1} OF {t.steps.length}{t.end === "runs on" ? "+" : ""} · WHEELS {String(step.wheels)}</span>
    </div>
    <p className="cv-say" aria-live="polite">{step.note}.</p>
    {done && <p className="cv-end">{ending}</p>}
    <p className="cv-note">Card S puts the next count on the wheels, one more each time (“usually having their first difference constant”, p 162). It stands in the constant group, after K, so no count is set inside the group it counts. When the wheels run up is a reading: Babbage wrote on 8 June 1838 “reduced to zero or to −1 (runs up)”; no theorem depends on the choice. <span className="record-voice">MODEL</span></p>
  </figure>;
}
