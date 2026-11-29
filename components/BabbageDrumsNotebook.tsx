import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures, StudySequence } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { AssumptionsPanel, CounterPanel, LeverPanel, MatrixPanel, MediaPanel } from "./BabbageDrumPanels";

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

/** The note: the drums, the first cards and July 1836, with four runs to step through and the assumptions to change. */
export function BabbageDrumsNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Conditional/>} chapters={[
    { label: "The great drum", children: <>{act(0)}</> },
    { label: "Store and mill drums", children: <>
      {act(1)}
      <StudySequence label="WHAT ORDERED THE ENGINE, BY DATE" steps={[
        { label: "JULY 1835", value: "the great drum", detail: "Steps once per operation; “backs and recommences” after the last." },
        { label: "16 FEB 1836", value: "store and mill drums", detail: "The great central drum given up; “much greater extent to the drums”." },
        { label: "7 MAR 1836", value: "+ a repeated operation", detail: "An operation “terminated … after a given ⟨variable⟩ number of repetitions”." },
        { label: "30 JUNE 1836", value: "cards", detail: "“a substitute for the Drums”; on 10 July they “recommence with the first”." },
        { label: "31 JULY 1836", value: "card sets, or a lever", detail: "One set passed once, twice, three times; which mechanism, unresolved." },
      ]} note="Dates and words from an AI agent’s readings of the Scribbling Books, unchecked by a person."/>
    </> },
    { label: "The physical limits of program storage", kind: "evidence", children: <>
      {act(2)}
      <StudyMeasures label="VOL II P 129, JUNE 1836: BABBAGE’S ARITHMETIC" items={[
        { label: "A STUD", value: "1 INCH", detail: "“Suppose each stud … is one inch long”" },
        { label: "SUPPOSED", value: "200 × 4", detail: "200 operations on each variable, four variables" },
        { label: "TRACK", value: "800 INCHES", detail: "for one [?axis]" },
        { label: "ROUND ONE CIRCLE", value: "≈ 255 IN", detail: "about 6.5 m across (π as 22/7)" },
        { label: "HIS ANSWER", value: "A SPIRAL", detail: "64 turns on drums 4 inches across; “Let Drums be 30 inches high”. Low-legibility lines: a person should check them." },
      ]} note="Babbage draws no conclusion on the page. That the size bears on the change to cards is this note’s interpretation."/>
    </> },
    { label: "The change to cards", children: <>{act(3)}</> },
    { label: "Entries dated a year late", kind: "evidence", children: <>
      {act(4)}
      <div className="babbage-deck-out drum-scroll"><table>
        <thead><tr><th>N/003 ENTRY</th><th>CORRECTED DATE</th><th>EVIDENCE</th><th>CERTAINTY</th></tr></thead>
        <tbody>
          <tr><td>Barrels, May (racks and central wheels)</td><td>21 May and 18 June 1835</td><td>Vol XIII history</td><td>dated source</td></tr>
          <tr><td>Barrels, Aug (“Each variable to have a barrel”)</td><td>late July 1835</td><td>Vol XIII history, undated, between entries of 27 and 31 July; drums already replaced by Aug 1836</td><td>placed by position</td></tr>
          <tr><td>Barrels, Oct (preventing incompatible cases)</td><td>24 Oct 1835</td><td>Vol XIII history</td><td>dated source</td></tr>
          <tr><td>Selectors, June (adjustable snail; “snail” a probable reading on N/003)</td><td>23 June 1835</td><td>Vol XIII history</td><td>dated source</td></tr>
          <tr><td>Carriage, June (circular chain)</td><td>June 1835</td><td>order of the history’s carriage notes</td><td>probable</td></tr>
          <tr><td>Carriage, July (superposition of motion)</td><td>18 June – 24 July 1835</td><td>Vol XIII p 119</td><td>dated source</td></tr>
          <tr><td>General Plans, April</td><td>undetermined</td><td>needs A/033 (21 Apr 1836)</td><td>open</td></tr>
        </tbody>
      </table></div>
    </> },
    { label: "July 1836: one series, four sheets", children: <>
      {act(5)}
      <StudySequence label="THE SAME SERIES, FOUR WAYS" steps={[
        { label: "F/061x · 26 JULY", value: "straight through", detail: "Two mills, no passes; “40 × 39 / 2 = 780 × 4 = 3120”." },
        { label: "F/062x · MARKED “1” · 29 JULY", value: "a 9-card unit, k − 1 times", detail: "Read as No 1. The passes appear first here." },
        { label: "F/063x · 29 JULY", value: "straight through", detail: "Two mills. Whether it came before or after No 1 is not established." },
        { label: "F/064x · NO 5 · 31 JULY", value: "one pass, 1, 2, 3 times", detail: "Written once, twice and three times, with a fourth group cut off at row 24 by the foot of the sheet. “To page 178”: the sets or the lever. Which, unresolved." },
      ]} note="No mark on F/061x–F/063x, nor No 5’s strokes, decides between the sets, the lever and a barrel; No 5 alone draws a plate with holes."/>
    </> },
    { label: "The same program on two media", kind: "operate", children: <>{act(6)}<MediaPanel/></> },
    { label: "An instruction that changes its address", kind: "operate", children: <>
      {act(7)}
      <StudyMeasures label="NO 5, FOUR COEFFICIENTS: THREE QUESTIONS KEPT APART" items={[
        { label: "SETS (1836-07)", value: "19 CARDS", detail: "deck 9 + K(K+1)/2; saving a constant factor, at most 9" },
        { label: "THE LEVER (1836-07-L)", value: "9 CARDS", detail: "whatever K" },
        { label: "WRITTEN OUT", value: "74 CARDS", detail: "90 card times, the blanks left out" },
        { label: "A 12-CARD DRUM CYCLE", value: "12 PER COEFF.", detail: "Another algorithm; the great drum of 1835 accepts it" },
      ]} note="Schedule compression, minimum program size and expressiveness are three questions. The sets answer the first; they add nothing to the third (proved)."/>
      <LeverPanel/>
    </> },
    { label: "General computation without explicit branching", kind: "operate", children: <>{act(8)}<Conditional/><CounterPanel/></> },
    { label: "How a run ends", children: <>{act(9)}</> },
    { label: "December 1837, and where the input stands", kind: "evidence", children: <>{act(10)}</> },
    { label: "Not one question but several", kind: "evidence", children: <>
      {act(11)}
      <div className="babbage-deck-out drum-scroll"><table>
        <thead><tr><th>DIMENSION</th><th>WHAT THE DATED DESIGNS SHOW</th><th>STANDING</th></tr></thead>
        <tbody>{DIMENSIONS.map(d => <tr key={d.dim}><th>{d.dim.toUpperCase()}</th><td>{d.shows}</td><td>{d.status}</td></tr>)}</tbody>
      </table></div>
    </> },
    { label: "The dated models side by side", kind: "operate", children: <><MatrixPanel/></> },
    { label: "Change the assumptions", kind: "operate", children: <><AssumptionsPanel/></> },
    { label: "Bromley’s super barrels", children: <>{act(12)}</> },
    { label: "How it was checked", children: <>{act(13)}{act(14)}</> },
    { label: "What this does not show", children: <>{act(15)}{act(16)}</> },
  ]}/>;
}
