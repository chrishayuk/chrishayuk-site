"use client";

import { Fragment, useEffect, useState } from "react";
import data from "@/public/demos/babbage-punched-card/before-punched-card.json";
import { assumptions, leanUrl, INPUTS, type Fixture, type Switches } from "@/lib/babbage-drums";
import { LATE, SIZES, type Folio, type Kind } from "@/lib/babbage-drums-visual";
import { DCROPS, type DCrop } from "@/lib/babbage-drums-crops";

const F = data as unknown as Fixture;
const SHORT: Record<Kind, string> = { record: "RECORD", model: "MODEL", proof: "PROOF", open: "OPEN" };

/** What Babbage wrote: the crops of his pages, with their sources. */
export function Pages({ keys, crops = DCROPS }: { keys: string[]; crops?: Record<string, DCrop> }) {
  const cs = keys.map(k => crops[k]).filter(Boolean);
  if (!cs.length) return null;
  return <div className="dv-pages">{cs.map(c => <figure key={c.file} className={`dv-page${c.height > c.width ? " is-tall" : ""}`}>
    <img src={c.src} alt={`${c.shelfmark}: ${c.shows}`} width={c.width} height={c.height} loading="lazy"/>
    <figcaption><span className="dv-page-words">{c.shows}</span><span className="record-voice">{c.shelfmark.toUpperCase()} · {c.credit || "SCIENCE MUSEUM GROUP COLLECTION"}{c.url ? <> · <a href={c.url}>THE SCANS ↗</a></> : null}</span></figcaption>
  </figure>)}<p className="record-voice dv-pages-note">TRANSCRIPTIONS BY AN AI AGENT, UNCHECKED BY A PERSON</p></div>;
}

export function Question({ text }: { text: string }) {
  return <p className="dv-question"><span className="record-voice">THE QUESTION</span>{text}</p>;
}

/** What can be established, kind by kind. */
export function Strips({ folio, lean }: { folio: Folio; lean?: Record<string, string> }) {
  return <dl className="dv-strips">{folio.strips.map((s, i) => <div key={i} className={`dv-strip dv-strip-${s.kind}`}>
    <dt><span className={`engine-kind engine-kind-${s.kind}`}>{SHORT[s.kind]}</span></dt>
    <dd>{s.text}{s.names?.length ? <> {s.names.map((n, k) => <Fragment key={n}>{k ? ", " : ""}<a className="babbage-lean" href={lean?.[n] ?? leanUrl(n)}>{n}</a></Fragment>)}</> : null}</dd>
  </div>)}</dl>;
}

function Replay() {
  return <p className="record-voice drum-replay">A REPLAY OF THE REPOSITORY’S OWN RUN (EXAMPLES/BEFORE_PUNCHED_CARD.RS), SHIPPED AS DATA. NOTHING IS EXECUTED IN THE PAGE.</p>;
}

/** The great drum, turning: one column of studs per step, read when the operation ends; after the last, back to the first. */
export function DrumCycle() {
  const m = F.media[0];
  const L = m.length, steps = m.drum;
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    if (i >= steps.length - 1) { setPlay(false); return; }
    const t = window.setTimeout(() => setI(i + 1), 700);
    return () => window.clearTimeout(t);
  }, [play, i, steps.length]);
  const s = steps[i];
  const col = (s.card - 1) % L;
  const given = steps.slice(0, i + 1).map(x => x.result).filter(Boolean) as string[];
  const cols = m.drum.slice(0, L).map(x => x.text);
  const W = 560, cx = 150, r = 92;
  return <figure className="dv-drum">
    <figcaption className="record-voice">THE GREAT DRUM, TURNING · {m.title.toUpperCase()}</figcaption>
    <Replay/>
    <svg viewBox={`0 0 ${W} 250`} className="dv-drum-svg" aria-label={`Step ${s.step}: ${s.text}`}>
      <ellipse className="dv-drum-end" cx={cx} cy={36} rx={r} ry={16}/>
      <path className="dv-drum-body" d={`M${cx - r} 36V214M${cx + r} 36V214`}/>
      <ellipse className="dv-drum-end" cx={cx} cy={214} rx={r} ry={16}/>
      {cols.map((c, k) => {
        const a = ((k - col) / L) * Math.PI * 2;
        const x = cx + Math.sin(a) * r * 0.86, front = Math.cos(a) > 0;
        return <g key={k} className={`dv-stud-col${k === col ? " is-on" : ""}${front ? "" : " is-back"}`}>
          {[0, 1, 2, 3].map(j => <rect key={j} x={x - 4} y={62 + j * 34 + (k % 2) * 8} width={8} height={14} rx={2}/>)}
        </g>;
      })}
      <path className="dv-reader" d={`M${cx} 22V228`}/>
      <text className="dv-small" x={cx} y="244" textAnchor="middle">the reading line</text>
      <g transform="translate(280 30)">
        {cols.map((c, k) => <text key={k} className={`dv-step${k === col ? " is-on" : ""}`} x="0" y={20 + k * 30}>{k + 1}. {c}</text>)}
        <path className="dv-back" d={`M-10 ${20 + (L - 1) * 30 - 4}h-12V${16}h12`}/>
        <text className="dv-small" x="0" y={20 + L * 30 + 4}>after step {L}: “backs and recommences”</text>
      </g>
    </svg>
    <p className="dv-drum-state" aria-live="polite"><span className="record-voice">STEP {s.step} · TURN {s.cycle}</span> {s.text}{s.result ? <> — gives off <strong>{s.result}</strong></> : null}</p>
    <p className="dv-drum-out"><span className="record-voice">GIVEN OFF SO FAR</span> {given.length ? given.join(", ") : "nothing yet"}{i === steps.length - 1 ? " … and on, without end: the model stops the run here from outside, an observation limit, not a mechanism." : ""}</p>
    <div className="engine-step">
      <button type="button" onClick={() => { setPlay(false); setI(0); }} disabled={i === 0}>↺ RESET</button>
      <button type="button" onClick={() => { if (i >= steps.length - 1) setI(0); setPlay(!play); }}>{play ? "PAUSE" : "TURN THE DRUM"}</button>
      <button type="button" onClick={() => { setPlay(false); setI(Math.min(steps.length - 1, i + 1)); }} disabled={i >= steps.length - 1}>STEP →</button>
    </div>
  </figure>;
}

/** Vol II p 129: how long the track of studs is, and what it does to a drum. */
export function StudsSizing() {
  const [ops, setOps] = useState(200);
  const [vars, setVars] = useState(4);
  const inches = ops * vars;
  const across = inches * 7 / 22;
  const turns = inches / (22 / 7 * 4);
  const person = 67; // inches, for scale
  const scale = 180 / Math.max(across, person);
  return <figure className="dv-studs">
    <figcaption className="record-voice">VOL II P 129, JUNE 1836 · CHANGE BABBAGE’S SUPPOSITION</figcaption>
    <div className="dv-studs-controls">
      <label><span className="record-voice">OPERATIONS ON EACH VARIABLE</span><input type="range" min={25} max={400} step={25} value={ops} onChange={e => setOps(+e.target.value)}/><strong>{ops}</strong></label>
      <label><span className="record-voice">VARIABLES ON AN AXIS</span><input type="range" min={1} max={8} value={vars} onChange={e => setVars(+e.target.value)}/><strong>{vars}</strong></label>
    </div>
    <svg viewBox="0 0 560 220" className="dv-studs-svg" aria-label={`${inches} inches of studs: a circle about ${Math.round(across)} inches across, or ${Math.round(turns)} turns on a drum 4 inches across`}>
      <circle className="dv-ring" cx={110} cy={110} r={across * scale / 2}/>
      <g transform={`translate(${110 + across * scale / 2 + 14} ${110 + person * scale / 2})`} className="dv-person"><path d={`M0 0v${-person * scale * 0.45}M0 ${-person * scale * 0.45}l-${person * scale * 0.12} ${person * scale * 0.2}M0 ${-person * scale * 0.45}l${person * scale * 0.12} ${person * scale * 0.2}M0 0l-${person * scale * 0.1} 0M0 ${-person * scale * 0.85}v${person * scale * 0.4}`}/><circle cx="0" cy={-person * scale * 0.92} r={person * scale * 0.08}/></g>
      <text className="dv-small" x={110} y={208} textAnchor="middle">one circle: ≈ {Math.round(across)} in across ({(across * 0.0254).toFixed(1)} m), a person for scale</text>
      <g transform="translate(390 20)">
        {Array.from({ length: Math.min(40, Math.round(turns)) }, (_, k) => <path key={k} className="dv-spiral" d={`M0 ${k * (150 / Math.min(40, Math.round(turns)))}c20 6 60 6 80 0`}/>)}
        <rect className="dv-drum-outline" x="0" y="-4" width="80" height="158" rx="6"/>
      </g>
      <text className="dv-small" x={430} y={194} textAnchor="middle">a spiral: ≈ {Math.round(turns)} turns</text>
      <text className="dv-small" x={430} y={208} textAnchor="middle">on a drum 4 in across</text>
    </svg>
    <p className="dv-studs-sum"><strong>{ops} × {vars} = {inches} inches</strong> of studs at one inch each. {ops === 200 && vars === 4 ? "Babbage’s own numbers: 800 inches; he works the circle at about 255 inches across, and, on a low-legibility reading, the spiral at 64 turns." : "Babbage’s were 200 and 4."}</p>
    <p className="dv-note">The circle and spiral are computed from his suppositions with π as 22/7, as he took it. The spiral lines are a low-legibility reading to be checked by a person; that the size bears on the change to cards is an interpretation.</p>
  </figure>;
}

/** No 5 written four ways, and one other algorithm. */
export function SizeBars() {
  const max = Math.max(...SIZES.map(s => s.cards));
  return <figure className="dv-bars">
    <figcaption className="record-voice">NO 5, FOUR COEFFICIENTS: HOW MANY CARDS?</figcaption>
    <ol>{SIZES.map(s => <li key={s.label} className={s.unit === "card times" ? "is-times" : ""}><span className="dv-bar-label">{s.label}</span><span className="dv-bar" style={{ width: `${(s.cards / max) * 100}%` }}><strong>{s.cards}</strong></span><span className="dv-bar-note">{s.cards} {s.unit} · {s.note}</span></li>)}</ol>
    <p className="dv-note">The first bar counts card times; the others count cards in a deck. Schedule compression (the four No 5 rows) is not minimum program size (another algorithm, the 12-card drum cycle; no shorter drum deck is shown not to exist), and neither is expressiveness: the sets add none.</p>
  </figure>;
}

const ENDINGS: { key: string; title: string; who: string; text: string; glyph: string }[] = [
  { key: "halt", title: "Normal halting", who: "December 1837 decks", text: "Passing the last card. A drum never does it, nor its first-card deck. A December 1837 deck with no backing card does, after one pass — one pass, not the answer of the machine it stands for.", glyph: "M6 14h14M16 9l5 5-5 5M24 6v16" },
  { key: "trap", title: "A trap (Model D)", who: "a hypothetical termination", text: "A failed operation, such as 1 ÷ 0, read as the end, with the store as the result. A project assumption; no page states it.", glyph: "M5 22L14 6l9 16zM14 12v5M14 19v1" },
  { key: "error", title: "An error", who: "a failure without Model D", text: "What the run gave off before it is kept; the store at the failure is not a result.", glyph: "M7 7l14 14M21 7L7 21" },
  { key: "table", title: "An endless table", who: "the drums, 1835–36", text: "A drum that never halts is not thereby incapable: the job of the formulae on the 1835–36 pages is a table — x³ by differences, x′ = a + bx — and its results are what it gives off.", glyph: "M4 14c4-8 8-8 10 0s6 8 10 0" },
  { key: "limit", title: "An observation limit", who: "the model’s, not Babbage’s", text: "To show a table at all, the model stops a run from outside after so many results or steps. Not a mechanism: how Babbage’s runs stopped is not found.", glyph: "M6 6h16v16H6zM10 10h8v8h-8z" },
];

export function Endings() {
  const [on, setOn] = useState(0);
  return <figure className="dv-ends">
    <figcaption className="record-voice">FIVE WAYS A RUN CAN END · CHOOSE ONE</figcaption>
    <div className="dv-ends-row" role="radiogroup" aria-label="Endings">{ENDINGS.map((e, k) => <button type="button" role="radio" aria-checked={k === on} key={e.key} className={k === on ? "is-on" : ""} onClick={() => setOn(k)}>
      <svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true"><path d={e.glyph}/></svg><span>{e.title}</span></button>)}</div>
    <div className="dv-ends-detail" aria-live="polite"><p className="record-voice">{ENDINGS[on].who.toUpperCase()}</p><p>{ENDINGS[on].text}</p></div>
  </figure>;
}

/** Where n stands, drawn: the July 1836 side and December 1837, with the reviewed verdict for each convention. */
export function InputStand() {
  const [s, set] = useState<Switches>({ store: true, modelD: false, input: "both" });
  const line = assumptions(s)[5];
  const inStore = s.input !== "wheels", onWheels = s.input !== "store";
  const Box = ({ x, title, wheels }: { x: number; title: string; wheels: boolean }) => <g transform={`translate(${x} 20)`}>
    <text className="dv-small" x="0" y="0">{title}</text>
    <rect className="dv-box" x="0" y="12" width="210" height="120" rx="4"/>
    <text className="dv-small" x="12" y="34">STORE</text>
    {[0, 1, 2, 3].map(k => <g key={k}><rect className="dv-col" x={12 + k * 46} y="42" width="36" height="46"/><text className="dv-small" x={30 + k * 46} y="100" textAnchor="middle">v{k}</text></g>)}
    {inStore && <text className="dv-n" x="30" y="72" textAnchor="middle">n</text>}
    {wheels && <><text className="dv-small" x="12" y="122">WHEELS</text><circle className="dv-wheel" cx="96" cy="117" r="11"/><circle className="dv-wheel" cx="124" cy="117" r="11"/>{onWheels && <text className="dv-n" x="110" y="122" textAnchor="middle">n</text>}</>}
  </g>;
  return <figure className="dv-input">
    <figcaption className="record-voice">WHERE THE INPUT STANDS · CHOOSE A CONVENTION</figcaption>
    <div className="engine-switches">
      <fieldset><legend className="record-voice">THE INPUT n</legend>{INPUTS.map(o => <label key={o.key}><input type="radio" name="dv-input" checked={s.input === o.key} onChange={() => set({ ...s, input: o.key })}/><span><strong>{o.label}</strong> {o.detail}</span></label>)}</fieldset>
      <label><input type="checkbox" checked={s.store} onChange={e => set({ ...s, store: e.target.checked })}/><span><strong>Counts from the store</strong> Off: from number cards.</span></label>
      <label><input type="checkbox" checked={s.modelD} onChange={e => set({ ...s, modelD: e.target.checked })}/><span><strong>Model D</strong> A failed operation ends the run; no page states it.</span></label>
    </div>
    <svg viewBox="0 0 520 170" className="dv-input-svg" aria-hidden="true">
      <Box x={10} title="JULY 1836: A FIXED SCHEDULE" wheels={false}/>
      <Box x={290} title="DECEMBER 1837: COMBINATORIAL WHEELS" wheels={true}/>
    </svg>
    <p className="dv-input-verdict" aria-live="polite"><span className={`babbage-status babbage-status-${line.status.toLowerCase().replace(/ /g, "-")}`}>{line.status}</span> {line.text} {line.names.map((n, k) => <Fragment key={n}>{k ? ", " : ""}<a className="babbage-lean" href={leanUrl(n)}>{n}</a></Fragment>)}</p>
    <p className="dv-note">The verdicts are the repository’s results at aec7f6c (proved, argued, or not examined, as marked), looked up by the switches; nothing is proved in the page. In (a) and (b) the July 1836 side reads n in v0; in (c) it never sees n.</p>
  </figure>;
}

/** N/003: six 1835 events written on the 1836 sheet. */
export function YearLate() {
  const x = (t: number) => 40 + (t - 1835) * 300;
  const sorted = [...LATE].sort((a, b) => a.at - b.at);
  return <figure className="dv-late">
    <figcaption className="record-voice">N/003, THE HISTORY SHEET FOR 1836: SIX ENTRIES BELONG A YEAR EARLIER</figcaption>
    <svg viewBox="0 0 640 230" aria-label="Six entries of the 1836 history sheet moved to their dated 1835 places">
      <text className="dv-small" x="40" y="16">ON THE 1836 SHEET</text>
      <path className="engine-rule" d="M40 30H340"/>
      <text className="dv-small" x="40" y="222">DATED, 1835</text>
      <path className="engine-rule" d="M40 200H340"/>
      {["Jan", "Apr", "Jul", "Oct"].map((mo, k) => <g key={mo}><text className="dv-small" x={x(1835 + k * 0.25)} y="46" opacity=".55">{mo}</text><text className="dv-small" x={x(1835 + k * 0.25)} y="192" opacity=".55">{mo}</text></g>)}
      {sorted.map((e, k) => {
        const ly = 64 + k * 22;
        return <g key={e.entry}>
          <circle className="dv-late-from" cx={x(e.sheetAt)} cy={30} r="4"/>
          <path className={`dv-late-arrow${e.certainty === "dated source" ? "" : " is-probable"}`} d={`M${x(e.sheetAt)} 34L${x(e.at)} 196`}/>
          <circle className="dv-late-to" cx={x(e.at)} cy={200} r="4"/>
          <path className="dv-late-lead" d={`M${x(e.at)} ${ly}H354`}/>
          <text className="dv-small dv-late-label" x="360" y={ly + 4}>{e.entry} → {e.actual}</text>
        </g>;
      })}
    </svg>
    <ol className="dv-late-list">{sorted.map(e => <li key={e.entry}><strong>{e.entry}</strong>, {e.says}: {e.actual} — {e.evidence} ({e.certainty}).</li>)}</ol>
    <p className="dv-note">About a year earlier, each: the upper dots are the sheet’s months, the lower the dated pages’. Solid: dated in a source. Dashed: probable, or placed by position. No date the models rely on changes.</p>
  </figure>;
}
