"use client";

import { Fragment, useEffect, useState, type ReactElement } from "react";
import { KINDS, LADDER, NOTES, STAGES, leanUrl, type Kind, type Stage } from "@/lib/babbage-engine";
import { CROPS } from "@/lib/babbage-engine-crops";
import { INPUTS, assumptions, leanUrl as drumsLean, type Switches } from "@/lib/babbage-drums";

const noteHref = (id: string) => `/notebook/${NOTES.find(n => n.id === id)?.slug}`;
const noteShort = (id: string) => NOTES.find(n => n.id === id)?.short || id;

/** Small drawings of each design, in the notebook's ink. */
export function Glyph({ g, size = 28 }: { g: Stage["glyph"]; size?: number }) {
  const d: Record<Stage["glyph"], ReactElement> = {
    drum: <><rect x="5" y="6" width="18" height="16" rx="2"/><path d="M5 10h18M5 18h18"/><circle cx="9" cy="14" r="1.2"/><circle cx="15" cy="14" r="1.2"/><circle cx="12" cy="8" r="1"/><circle cx="18" cy="20" r="1"/></>,
    drums: <><rect x="3" y="8" width="9" height="12" rx="1.5"/><rect x="16" y="8" width="9" height="12" rx="1.5"/><circle cx="14" cy="4" r="2.4"/><path d="M14 6.4v1.6"/></>,
    repeat: <><path d="M7 14a7 7 0 1 1 3 5.7"/><path d="M5 17l2.2 3.2 3-2.4"/><text x="14" y="17" textAnchor="middle" fontSize="7">n</text></>,
    cards: <><rect x="5" y="4" width="15" height="20" rx="1"/><rect x="8" y="6" width="15" height="20" rx="1"/><circle cx="12" cy="11" r="1"/><circle cx="17" cy="11" r="1"/><circle cx="12" cy="16" r="1"/><circle cx="19" cy="21" r="1"/></>,
    sets: <><rect x="4" y="9" width="6" height="10" rx="1"/><rect x="11" y="9" width="6" height="10" rx="1"/><path d="M20 14h4M22 6c4 0 4 16 0 16H6"/></>,
    wheels: <><circle cx="9" cy="14" r="5"/><circle cx="20" cy="14" r="4"/><path d="M9 7v2M9 19v2M2 14h2M14 14h1"/><text x="9" y="16.5" textAnchor="middle" fontSize="6">3</text></>,
    branch: <><path d="M4 14h8M12 14l8-7M12 14l8 7"/><circle cx="12" cy="14" r="2"/><path d="M18 5l2.5 2-2.5 2M18 19l2.5 2-2.5 2"/></>,
    mill: <><rect x="7" y="3" width="14" height="22" rx="2"/><path d="M7 9h14M7 14h14M7 19h14"/><text x="14" y="8" textAnchor="middle" fontSize="5">2</text><text x="14" y="13" textAnchor="middle" fontSize="5">0</text><text x="14" y="18" textAnchor="middle" fontSize="5">1</text></>,
    chart: <><rect x="3" y="5" width="22" height="18"/><path d="M3 10h22M3 15h22M3 20h22M10 5v18M17 5v18"/></>,
    program: <><path d="M5 5h18v18H5z"/><path d="M8 10h6M8 14h10M8 18h8"/></>,
    print: <><path d="M7 3h11l4 4v18H7z"/><path d="M10 10h9M10 14h9M10 18h6"/></>,
  };
  return <svg className="engine-glyph" viewBox="0 0 28 28" width={size} height={size} aria-hidden="true" focusable="false">{d[g]}</svg>;
}

function Crop({ name }: { name?: string }) {
  const c = name ? CROPS[name] : undefined;
  if (!c) return null;
  return <figure className="engine-crop">
    <img src={`/media/notebook/babbage-engine/${c.file}`} alt={`${c.shelfmark}: ${c.shows}`} width={c.width} height={c.height} loading="lazy"/>
    <figcaption className="record-voice">{c.shelfmark.toUpperCase()} · {c.credit || "SCIENCE MUSEUM GROUP COLLECTION"}{c.url ? <> · <a href={c.url}>{c.credit ? "THE SOURCE" : "THE SCANS"} ↗</a></> : null}{c.credit ? null : " · READ BY AN AI AGENT, UNCHECKED"}</figcaption>
  </figure>;
}

function KindTag({ kind }: { kind: Kind }) {
  return <span className={`engine-kind engine-kind-${kind}`}>{KINDS.find(k => k.kind === kind)!.short}</span>;
}

/** Nine years on one axis. 1839–1841 are folded: no design of them is in the collection. */
const LANES: { key: Stage["lane"]; label: string }[] = [
  { key: "arithmetic", label: "THE MILL" }, { key: "control", label: "WHAT ORDERS IT" }, { key: "programs", label: "PROGRAMS" }, { key: "published", label: "PUBLISHED" },
];
const X0 = 150, X1 = 960, FOLD = 1838.7, RESUME = 1842.2, END = 1843.8, START = 1834.7;
const xOf = (t: number) => {
  const span = (FOLD - START) + (END - RESUME) + 0.35;
  const u = t <= FOLD ? t - START : (FOLD - START) + 0.35 + (t - RESUME);
  return X0 + (X1 - X0) * u / span;
};

export function EngineTimeline() {
  const [at, setAt] = useState(2);
  const s = STAGES[at];
  const row = (lane: Stage["lane"]) => 40 + LANES.findIndex(l => l.key === lane) * 52;
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest?.(".engine-timeline")) return;
      if (e.key === "ArrowRight") setAt(i => Math.min(STAGES.length - 1, i + 1));
      if (e.key === "ArrowLeft") setAt(i => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const years = [1835, 1836, 1837, 1838, 1843];
  return <figure className="engine-timeline">
    <figcaption className="record-voice">THE DATED DESIGNS, 1834–1843 · CHOOSE ONE</figcaption>
    <div className="engine-timeline-scroll">
      <svg viewBox="0 0 1000 250" role="group" aria-label="Timeline of the engine’s designs">
        {LANES.map(l => <g key={l.key}><text className="engine-lane" x="10" y={row(l.key) + 4}>{l.label}</text><path className="engine-rule" d={`M${X0 - 10} ${row(l.key)}H${X1 + 20}`}/></g>)}
        {years.map(y => <g key={y}><path className="engine-tick" d={`M${xOf(y)} 20V228`}/><text className="engine-year" x={xOf(y) + 3} y="244">{y}</text></g>)}
        <g className="engine-fold"><path d={`M${xOf(FOLD) + 6} 18l-6 108 6 108`}/><path d={`M${xOf(FOLD) + 14} 18l-6 108 6 108`}/><text x={xOf(FOLD) + 2} y="14">1839–41</text></g>
        {STAGES.map((st, i) => <g key={st.id} className={`engine-mark${i === at ? " is-on" : ""}`} transform={`translate(${xOf(st.at) - 17.5} ${row(st.lane) - 17.5}) scale(1.25)`}
          onClick={() => setAt(i)} role="button" tabIndex={0} aria-label={`${st.date}: ${st.title}`} aria-pressed={i === at}
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setAt(i); } }}>
          <rect x="-3" y="-3" width="34" height="34" rx="4"/><Glyph g={st.glyph}/>
        </g>)}
      </svg>
    </div>
    <div className="engine-step">
      <button type="button" onClick={() => setAt(Math.max(0, at - 1))} disabled={at === 0}>← EARLIER</button>
      <span className="record-voice">{at + 1} / {STAGES.length}</span>
      <button type="button" onClick={() => setAt(Math.min(STAGES.length - 1, at + 1))} disabled={at === STAGES.length - 1}>LATER →</button>
    </div>
    <article className="engine-stage" aria-live="polite">
      <header><Glyph g={s.glyph} size={40}/><div><p className="record-voice">{s.date} · {s.source}</p><h4>{s.title}</h4></div></header>
      {s.crops?.map(c => <Crop key={c} name={c}/>)}
      <dl>
        <div className="engine-strip engine-strip-record"><dt><KindTag kind="record"/></dt><dd>{s.record}</dd></div>
        {s.model && <div className="engine-strip engine-strip-model"><dt><KindTag kind="model"/></dt><dd>{s.model}</dd></div>}
        {s.proof && <div className="engine-strip engine-strip-proof"><dt><KindTag kind="proof"/></dt><dd>{s.proof.note} {s.proof.names.map((n, k) => <Fragment key={n}>{k ? ", " : ""}<a className="babbage-lean" href={leanUrl(s.proof!.module)}>{n}</a></Fragment>)}</dd></div>}
        {s.open && <div className="engine-strip engine-strip-open"><dt><KindTag kind="open"/></dt><dd>{s.open}</dd></div>}
      </dl>
      <p className="engine-stage-notes">{s.notes.map(id => <a key={id} className="text-link" href={noteHref(id)}>{noteShort(id)} ↗</a>)}</p>
    </article>
  </figure>;
}

/** How the next card is chosen, design by design: schematic, not a model run. */
type Step = { card: number; note: string; end?: string };
type Regime = { key: string; date: string; label: string; detail: string; cards: string[]; seq: () => Step[] };
const REGIMES: Regime[] = [
  { key: "drum", date: "1835 – 36", label: "A drum", detail: "One step per operation; after the last, “backs and recommences”. Nothing in the drum ends it; how a run was stopped is not on the pages read.", cards: ["+", "×", "−", "÷"],
    seq: () => [...Array.from({ length: 12 }, (_, i): Step => ({ card: i % 4, note: i % 4 === 3 ? "last step: the drum backs and recommences" : `step ${i % 4 + 1}` })), { card: 0, note: "… and so on, without end", end: "never ends" }] },
  { key: "repeat", date: "7 Mar 1836", label: "A repeated operation", detail: "One operation done “a given ⟨variable⟩ number” of times, then the cycle goes on. Here the number is 3; where it comes from, the page does not say.", cards: ["+", "× ×3", "−", "÷"],
    seq: () => { const out: Step[] = []; for (let c = 0; c < 2; c++) { out.push({ card: 0, note: "step 1" }); for (let r = 1; r <= 3; r++) out.push({ card: 1, note: `repeated: ${r} of 3` }); out.push({ card: 2, note: "step 3" }, { card: 3, note: "last step: back to the first" }); } out.push({ card: 0, note: "… without end", end: "never ends" }); return out; } },
  { key: "sets", date: "31 Jul 1836", label: "Card sets", detail: "A set of cards passes once, then twice, then three times, as No 5 is written. The run is still a fixed sequence: it could be written out card by card. That it ends when the sets are used up is the model’s choice; how a run ended is not found.", cards: ["a", "b", "c", "next"],
    seq: () => { const out: Step[] = []; for (let p = 1; p <= 3; p++) { for (let k = 1; k <= p; k++) for (let c = 0; c < 3; c++) out.push({ card: c, note: `pass ${p}: set ${k} of ${p}` }); out.push({ card: 3, note: `pass ${p} done` }); } out.push({ card: 3, note: "the schedule is used up", end: "a fixed sequence (its end a modelling choice)" }); return out; } },
  { key: "backing", date: "Dec 1837", label: "Counted backing", detail: "The last card backs to the first; wheels count the backings. When the count runs out, the last card is passed and, in the model, the run halts.", cards: ["+", "×", "−", "back"],
    seq: () => { const out: Step[] = []; for (let w = 3; w >= 1; w--) { for (let c = 0; c < 3; c++) out.push({ card: c, note: `wheels read ${w}` }); out.push({ card: 3, note: w > 1 ? `back to the first; wheels ${w} → ${w - 1}` : "wheels read 0: pass the last card" }); } out.push({ card: 3, note: "halts", end: "halts" }); return out; } },
  { key: "choose", date: "1842 – 43", label: "A result chooses", detail: "A result of the mill decides which way the cards go. In this sketch the cards go back while V₁₀ is positive and on when it is not; Note G is read in two ways, and its own program is in the Note G note.", cards: ["V₁₀ − 1", "×", "+", "V₁₀ > 0 ?"],
    seq: () => { const out: Step[] = []; for (let v = 2; v >= 0; v--) { out.push({ card: 0, note: `V₁₀ becomes ${v}` }, { card: 1, note: "" }, { card: 2, note: "" }, { card: 3, note: v > 0 ? `V₁₀ = ${v} > 0: back` : "V₁₀ = 0: go on" }); } out.push({ card: 3, note: "halts", end: "halts, when a result says so" }); return out; } },
];

export function NextCard() {
  const [k, setK] = useState(0);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const r = REGIMES[k], seq = r.seq(), step = seq[Math.min(i, seq.length - 1)];
  useEffect(() => {
    if (!play) return;
    if (i >= seq.length - 1) { setPlay(false); return; }
    const t = window.setTimeout(() => setI(i + 1), 650);
    return () => window.clearTimeout(t);
  }, [play, i, seq.length]);
  const choose = (n: number) => { setK(n); setI(0); setPlay(false); };
  const W = 520, cw = 92, gap = 26, x = (c: number) => 30 + c * (cw + gap);
  const last = i >= seq.length - 1;
  return <figure className="engine-next">
    <figcaption className="record-voice">HOW THE NEXT CARD IS CHOSEN · A SCHEMATIC OF EACH READING, NOT A RUN OF A MODEL</figcaption>
    <div className="engine-tabs" role="radiogroup" aria-label="Design">
      {REGIMES.map((g, n) => <button key={g.key} type="button" role="radio" aria-checked={n === k} className={n === k ? "is-on" : ""} onClick={() => choose(n)}><span className="record-voice">{g.date}</span>{g.label}</button>)}
    </div>
    <p className="engine-next-detail">{r.detail}</p>
    <svg viewBox={`0 0 ${W} 170`} className="engine-next-svg" aria-label={`${r.label}: ${step.note}`}>
      {r.cards.map((c, n) => <g key={n} className={`engine-card${n === step.card ? " is-on" : ""}`}>
        <rect x={x(n)} y="40" width={cw} height="64" rx="3"/>
        <circle cx={x(n) + 14} cy="54" r="3"/><circle cx={x(n) + cw - 14} cy="90" r="3"/>
        <text x={x(n) + cw / 2} y="78" textAnchor="middle">{c}</text>
        {n < r.cards.length - 1 && <path className="engine-arrow" d={`M${x(n) + cw + 3} 72h${gap - 8}`}/>}
      </g>)}
      {(r.key === "drum" || r.key === "repeat") && <path className="engine-back" d={`M${x(3) + cw / 2} 108v26H${x(0) + cw / 2}v-26`}/>}
      {r.key === "sets" && <path className="engine-back" d={`M${x(2) + cw / 2} 108v26H${x(0) + cw / 2}v-26`}/>}
      {r.key === "backing" && <><path className="engine-back" d={`M${x(3) + cw / 2} 108v26H${x(0) + cw / 2}v-26`}/><text className="engine-small" x={(x(0) + x(3) + cw) / 2} y="150" textAnchor="middle">counted on the wheels</text></>}
      {r.key === "choose" && <><path className="engine-back" d={`M${x(3) + cw / 2} 108v26H${x(0) + cw / 2}v-26`}/><path className="engine-arrow" d={`M${x(3) + cw + 3} 72h18`}/><text className="engine-small" x={(x(0) + x(3) + cw) / 2} y="150" textAnchor="middle">only while V₁₀ &gt; 0</text></>}
      {r.key === "repeat" && <path className="engine-loop" d={`M${x(1) + 20} 40c0-26 52-26 52 0`}/>}
      <text className="engine-small" x={x(step.card) + cw / 2} y="28" textAnchor="middle">▼</text>
    </svg>
    <p className="engine-next-state" aria-live="polite"><span className="record-voice">STEP {Math.min(i, seq.length - 1) + 1} / {seq.length}</span> {step.note}{last && step.end ? <strong> — {step.end}.</strong> : null}</p>
    <div className="engine-step">
      <button type="button" onClick={() => { setPlay(false); setI(0); }} disabled={i === 0}>↺ RESET</button>
      <button type="button" onClick={() => { if (last) setI(0); setPlay(!play); }}>{play ? "PAUSE" : last ? "PLAY AGAIN" : "PLAY"}</button>
      <button type="button" onClick={() => { setPlay(false); setI(Math.min(seq.length - 1, i + 1)); }} disabled={last}>STEP →</button>
    </div>
  </figure>;
}

/** The dated designs against each other, with the switches the results depend on. */
export function Ladder() {
  const [s, set] = useState<Switches>({ store: true, modelD: true, input: "both" });
  const lines = assumptions(s);
  return <figure className="engine-ladder">
    <figcaption className="record-voice">HOW POWERFUL WAS EACH DESIGN? · CHANGE THE ASSUMPTIONS</figcaption>
    <p className="record-voice drum-replay">A TABLE OF THE REPOSITORY’S PROVED RESULTS, LOOKED UP BY THE SWITCHES. NOTHING IS PROVED OR EXECUTED IN THE PAGE.</p>
    <div className="engine-switches">
      <label><input type="checkbox" checked={s.store} onChange={e => set({ ...s, store: e.target.checked })}/><span><strong>Counts from the store</strong> Off: from number cards. 7 March 1836 does not say.</span></label>
      <label><input type="checkbox" checked={s.modelD} onChange={e => set({ ...s, modelD: e.target.checked })}/><span><strong>Model D</strong> A failed operation ends the run. No page states it.</span></label>
      <fieldset><legend className="record-voice">WHERE DECEMBER 1837’S INPUT STANDS</legend>{INPUTS.map(o => <label key={o.key}><input type="radio" name="engine-input" checked={s.input === o.key} onChange={() => set({ ...s, input: o.key })}/><span><strong>{o.label}</strong></span></label>)}</fieldset>
    </div>
    <ol className="engine-rungs">
      {LADDER.map(r => {
        const got: { status: string; text: string; names: string[]; href: (name: string) => string }[] = r.fixed
          ? [(f => ({ ...f, href: () => leanUrl(f.module) }))(r.fixed(s.modelD, s.store))]
          : r.topics.map(t => { const l = lines[t]; return { status: l.status, text: l.text, names: l.names, href: drumsLean }; });
        return <li key={r.design} className="engine-rung">
          <div className="engine-rung-head"><Glyph g={r.glyph} size={34}/><div><p className="record-voice">{r.date}</p><h4>{r.design}</h4><p className="engine-ends">Ends: {r.ends}</p></div></div>
          <div className="engine-rung-body">{got.map((g, n) => <p key={n}><span className={`babbage-status babbage-status-${g.status.toLowerCase().replace(/ /g, "-")}`}>{g.status}</span> {g.text}{g.names.length ? <> {g.names.map((nm, j) => <Fragment key={nm}>{j ? ", " : ""}<a className="babbage-lean" href={g.href(nm)}>{nm}</a></Fragment>)}</> : null}</p>)}</div>
        </li>;
      })}
    </ol>
    <p className="babbage-explorer-note">PROVED: a Lean theorem of the repository, for an idealised model with unbounded numbers and store. OPEN: not settled. NOT EXAMINED: a combination not covered. DOES NOT HOLD: the stronger statement fails, by the theorem named. ARGUED: an argument, not a proof.</p>
  </figure>;
}
