import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { EngineTimeline, Glyph, Ladder, NextCard } from "./BabbageEnginePanels";
import { KINDS, MEASURES, NOTES, OPEN_QUESTIONS, STAGES } from "@/lib/babbage-engine";
import { CROPS } from "@/lib/babbage-engine-crops";

const href = (id: string) => `/notebook/${NOTES.find(n => n.id === id)!.slug}`;
const short = (id: string) => NOTES.find(n => n.id === id)!.short;

/** The standing qualifications, at the head of the collection. */
function Standing() {
  return <aside className="engine-standing" aria-label="How to read this collection">
    <p className="record-voice">HOW TO READ THIS COLLECTION</p>
    <ul className="engine-kinds-inline">{KINDS.map(k => <li key={k.kind}><span className={`engine-kind engine-kind-${k.kind}`}>{k.short}</span> {k.text}</li>)}</ul>
  </aside>;
}

function Kinds() {
  return <div className="engine-kinds">{KINDS.map(k => <article key={k.kind} className={`engine-kind-card engine-kind-card-${k.kind}`}>
    <p className="record-voice">{k.label}</p><p>{k.text}</p>
  </article>)}</div>;
}

/** Each note as a door: when, what it found, and what to try in it. */
function Doors() {
  const glyph = (id: string) => STAGES.find(s => s.notes[0] === id || s.notes.includes(id))?.glyph || "print";
  const thumb = (id: string) => { const k = NOTES.find(n => n.id === id)?.thumb; return k ? CROPS[k] : undefined; };
  return <ol className="engine-doors">{NOTES.map((n, i) => {
    const t = thumb(n.id);
    return <li key={n.id} className="engine-door">
      <a href={href(n.id)} className="engine-door-link">
        <span className="engine-door-visual">{t ? <img src={`/media/notebook/babbage-engine/${t.file}`} alt="" width={t.width} height={t.height} loading="lazy"/> : <Glyph g={glyph(n.id)} size={56}/>}</span>
        <span className="record-voice engine-door-meta">{String(i + 1).padStart(2, "0")} · {n.when}{n.draft ? " · WORKING DRAFT" : ""}</span>
        <span className="engine-door-title">{n.short} ↗</span>
      </a>
      <p>{n.find}</p>
      <p className="engine-door-foot"><span className={`engine-kind engine-kind-${n.kind}`}>{KINDS.find(k => k.kind === n.kind)!.short}</span>{n.try && <span className="record-voice">TRY: {n.try.toUpperCase()}</span>}</p>
    </li>;
  })}</ol>;
}

function Open() {
  return <ol className="engine-open">{OPEN_QUESTIONS.map(q => <li key={q.q}><span className="engine-kind engine-kind-open">OPEN</span> <span>{q.q}</span> <a className="text-link" href={href(q.note)}>{short(q.note)} ↗</a></li>)}</ol>;
}

/** The collection's entry: the timeline first, then what ordered the engine, the mill, the ladder of power, the notes and what is open. */
export function BabbageEngineNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="babbage-notebook engine-notebook" introduction={<Standing/>} chapters={[
    { label: "Nine years, one machine", kind: "operate", children: <><EngineTimeline/>{act(0)}</> },
    { label: "Four kinds of claim", children: <><Kinds/>{act(1)}</> },
    { label: "What ordered the engine", kind: "operate", children: <><NextCard/>{act(2)}</> },
    { label: "The mill", kind: "evidence", children: <>
      <StudyMeasures label="MEASURED AGAINST THE SHEETS" items={MEASURES.map(m => ({ value: m.value, label: m.label, detail: m.detail }))}
        note="Counts from this project’s models run against the AI agent’s transcriptions of the sheets. The arithmetic models were written knowing the charts; the Series F predictions were frozen first."/>
      {act(3)}
    </> },
    { label: "How powerful was each design?", kind: "operate", children: <><Ladder/>{act(4)}</> },
    { label: "The notes", children: <><Doors/></> },
    { label: "What is open", kind: "evidence", children: <><Open/>{act(9)}</> },
    { label: "Run it, check it", children: <>{act(5)}{act(6)}{act(7)}</> },
    { label: "What this does not show", children: <>{act(8)}</> },
  ]}/>;
}
