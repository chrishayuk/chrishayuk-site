import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { StudySequence } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { AssumptionsPanel, CounterPanel, LeverPanel, MatrixPanel, MediaPanel } from "./BabbageDrumPanels";
import { DrumCycle, Endings, InputStand, Pages, Question, SizeBars, Strips, StudsSizing, YearLate } from "./BabbageDrumsVisual";
import { FOLIOS } from "@/lib/babbage-drums-visual";

/** The conditional theorem, with its assumptions attached, wherever it is summarised on the page. */
function Conditional() {
  return <aside className="drum-conditional" aria-label="The conditional theorem and its assumptions">
    <p className="record-voice">THE CENTRAL RESULT IS CONDITIONAL · drum_trap_iff</p>
    <p>A drum of March 1836 is ended by a trap exactly when a given counter machine halts, with its counters in the store, <strong>if</strong> (1) repetition counts are read from the store, one reading of a page of 7 March 1836 that is historically ambiguous; (2) a failed operation ends the run (Model D, a project assumption no page states); (3) numbers and store are unbounded; and, for universality, (4) Minsky’s theorem, cited. A theorem about an idealised reconstruction, not a claim that Babbage designed a universal computer in March 1836.</p>
    <p className="record-voice">THE MANUSCRIPT READINGS ARE AN AI AGENT’S, UNCHECKED BY A PERSON.</p>
  </aside>;
}

const DIMENSIONS: { dim: string; shows: string; status: string }[] = [
  { dim: "Program representation", shows: "Studs or teeth set on drums (1835 – June 1836) → punched cards (from 30 June 1836).", status: "Stated (Vol II pp 60, 146; history image 86)" },
  { dim: "Program capacity", shows: "Mechanically constrained: p 129 needs 800 inches of studs for 200 operations on four variables, and, on a low-legibility reading, winds them as a spiral → exchangeable sequences, “almost unbounded”.", status: "800 inches stated (p 129); the spiral a low-legibility reading, to be checked by a person; the link to the cards an interpretation" },
  { dim: "Instruction reuse", shows: "None at drum level → one first set passed once, twice, three times (card sets, 31 July 1836).", status: "Stated (p 179); modelled, both candidates" },
  { dim: "Addressing", shows: "Fixed columns → an address that depends on the pass (the lever, an alternative reconstruction).", status: "Proved separation only for the whole store as input" },
  { dim: "Repetition", shows: "One operation repeated a given number of times (7 March 1836) → a group of cards (July 1836) → counted backing to the first card (December 1837).", status: "Stated; where the 1836 count comes from is open" },
  { dim: "Control flow", shows: "Fixed sequences (drums 1835–36, cards 1836–38); inside an operation, the mill’s barrels respond to results by Nov–Dec 1835, when division repeats “untill a running up” (Vol II pp 14–15, 46–47) → a result of the mill choosing the cards (the published accounts, 1842–43).", status: "Not found at drum level; stated in 1842–43" },
  { dim: "Computational power", shows: "Different formal classes under different assumptions: general under the store reading with Model D; growth separations with normal halting and the input on the wheels; none shown for the sets.", status: "Proved under the stated assumptions; the fixed-width comparison argued, not proved; some open" },
  { dim: "Termination", shows: "Normal halting (December 1837 decks); trap endings, hypothetical (Model D); errors, a failure without Model D; endless tables (the drums); the observation limit (the model’s stop).", status: "Kept apart; how Babbage’s runs stopped is not found" },
];

/** The note, re-edited: on every folio, what Babbage wrote, the question it raises, something to try, then what can be established. */
export function BabbageDrumsNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    <Pages keys={FOLIOS[key].crops}/>
    <Question text={FOLIOS[key].question}/>
    {tryIt}
    {act(i)}
    <Strips folio={FOLIOS[key]}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Conditional/>} chapters={[
    { label: "The great drum", kind: "operate", children: page("drum", 0, <DrumCycle/>) },
    { label: "Store and mill drums", children: page("drums", 1, <StudySequence label="WHAT ORDERED THE ENGINE, BY DATE" steps={[
        { label: "JULY 1835", value: "the great drum", detail: "Steps once per operation; “backs and recommences” after the last." },
        { label: "16 FEB 1836", value: "store and mill drums", detail: "The great central drum given up; “much greater extent to the drums”." },
        { label: "7 MAR 1836", value: "+ a repeated operation", detail: "An operation “terminated … after a given ⟨variable⟩ number of repetitions”." },
        { label: "30 JUNE 1836", value: "cards", detail: "“a substitute for the Drums”; on 10 July they “recommence with the first”." },
        { label: "31 JULY 1836", value: "card sets, or a lever", detail: "One set passed once, twice, three times; which mechanism, unresolved." },
      ]} note="Dates and words from an AI agent’s readings of the Scribbling Books, unchecked by a person."/>) },
    { label: "The physical limits of program storage", kind: "operate", children: page("studs", 2, <StudsSizing/>) },
    { label: "The change to cards", kind: "operate", children: page("cards", 3, <MediaPanel/>) },
    { label: "Entries dated a year late", kind: "evidence", children: page("late", 4, <YearLate/>) },
    { label: "Once, twice, three times", kind: "operate", children: page("july", 5, <><SizeBars/><LeverPanel/></>) },
    { label: "General computation without explicit branching", kind: "operate", children: page("general", 6, <><Conditional/><CounterPanel/></>) },
    { label: "How a run ends", kind: "operate", children: page("ends", 7, <Endings/>) },
    { label: "Where the input stands", kind: "operate", children: page("input", 8, <InputStand/>) },
    { label: "Not one question but several", kind: "evidence", children: <>
      {act(9)}
      <div className="babbage-deck-out drum-scroll"><table>
        <thead><tr><th>DIMENSION</th><th>WHAT THE DATED DESIGNS SHOW</th><th>STANDING</th></tr></thead>
        <tbody>{DIMENSIONS.map(d => <tr key={d.dim}><th>{d.dim.toUpperCase()}</th><td>{d.shows}</td><td>{d.status}</td></tr>)}</tbody>
      </table></div>
    </> },
    { label: "The dated models side by side", kind: "operate", children: <><MatrixPanel/></> },
    { label: "Change the assumptions", kind: "operate", children: <><AssumptionsPanel/></> },
    { label: "Bromley’s super barrels", children: page("bromley", 10) },
    { label: "How it was checked", children: <>{act(11)}{act(12)}</> },
    { label: "What this does not show", children: <>{act(13)}{act(14)}</> },
  ]}/>;
}
