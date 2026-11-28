import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { BabbageMillSimulator } from "./BabbageMillSimulator";

const F018 = "https://collection.sciencemuseumgroup.org.uk/documents/aa110000502";
const CREDIT = "SCIENCE MUSEUM GROUP COLLECTION";

/** The note: Babbage's multiplication without table, from chart to figure wheels to a controller. */
export function BabbageMillNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="babbage-notebook" chapters={[
    { label: "A multiplication on two sheets", children: <>
      <figure className="babbage-excerpt">
        <img src="/media/notebook/babbage/f018-band3.jpg" width={2000} height={726} loading="lazy"
          alt="The heads of the multiplicand and product groups of Babbage’s chart, and its third band, rows 1 to 16. Axis A Cir has a long down arrow through rows 1 to 9; beside it the stepped shafts of figure wheels N.o 1 (up, marked Figs) and N.o 2 (down, marked Zeros). The words Give off and retain stand across the multiplicand group, Add to N.os one across the product group, with a stepped shaft up in the product’s N.o 1. In row 13 an up arrow marked Carry, and Zeros in the second carriage column. In row 14, 1028 under Figures upon Axis A and 002056 under Figures upon Axis B. Labels U6, U4, U3, B5, U3, B2, B3 in row 15, with short up arrows and figures in row 16."/>
        <figcaption className="record-voice">BAB/F/018, MULTIPLICATION WITHOUT TABLE, 11 JANUARY 1836, THE HEADS AND THE THIRD BAND: 1028 ADDED A SECOND TIME, 002056 · {CREDIT} · <a href={F018}>THE SHEET ↗</a></figcaption>
      </figure>
      {act(0)}
    </> },
    { label: "Figure wheels, one tooth at a time", kind: "evidence", children: <>
      {act(1)}
      <StudyMeasures label="THE FIVE PRODUCTS BABBAGE WROTE AFTER BAND 1" items={[
        { label: "FROM THE MARKS", value: "4 / 5", detail: "The last band has no shafts." },
        { label: "WITH THE LAST BAND’S WORDS", value: "5 / 5" },
        { label: "WITHOUT THE CAGE HIGHER", value: "2 / 5" },
        { label: "WITHOUT CARRIAGE", value: "1 / 5", detail: "8 + 8 needs it in band 3." },
      ]} note="Rules committed before the run; the answers were known. Not a blind test."/>
    </> },
    { label: "The bolting chooses the wheel", kind: "evidence", children: <>
      {act(2)}
      <StudyMeasures label="VER BOLTED TO PLATFORM 5: N.º 1 GIVES OFF; TO 6: N.º 2" items={[
        { label: "WHICH WHEEL, HELD-OUT SHEETS", value: "6 / 6", detail: "Only where the rule names a wheel and the marks show one." },
        { label: "WHICH WHEEL, SEEN", value: "5 / 5" },
        { label: "WHETHER IT GIVES OFF", value: "21 / 29", detail: "As frozen (unseen cases). Afterwards, against giving off alone: 28 / 34; 33 / 34 with D-C re-read." },
        { label: "WHICH WAY A STEP GOES", value: "UNTESTED" },
      ]} note="A correlation between labels and marks, not a mechanism."/>
    </> },
    { label: "The multiplier sets the bands", kind: "operate", children: <>
      {act(3)}
      <StudyMeasures label="BANDS FOR 1028 × 201, AND BABBAGE’S OWN TIMES" items={[
        { label: "THE CONTROLLER, PROVED", value: "6", detail: "p + Σ dᵢ: 3 figures, digits summing to 3." },
        { label: "THE CHART, 11 JAN 1836", value: "6", detail: "Bands of 16 rows." },
        { label: "5 DEC 1835", value: "S + n = 6", detail: "“turns whose Cycle is 16”." },
        { label: "31 DEC 1835", value: "1 + p + S = 7", detail: "One turn more; what it is, is open." },
      ]} note="The controller and its count were made before either passage was read: p 24’s time was transcribed after the proof, for another question; p 46 had only been skimmed at preview. Retrospective, not a blind test."/>
      <BabbageMillSimulator/>
    </> },
    { label: "A schedule that repeats itself", kind: "evidence", children: <>{act(4)}</> },
    { label: "Numbers the chart never held", kind: "evidence", children: <>
      {act(5)}
      <StudyMeasures label="EVERY BAND CHECKED, NOT ONLY THE ANSWER" items={[
        { label: "EXHAUSTIVE", value: "110,000", detail: "Multiplicands 0–999 × multipliers of one or two figures." },
        { label: "RANDOM", value: "2,000", detail: "Up to twenty figures each, seed 1836." },
        { label: "FAILURES", value: "0" },
        { label: "PROVED", value: "A LEAN MODEL", detail: "Of the controller, for all whole numbers within the wheels’ capacity; bands p + Σ dᵢ." },
      ]} note="Correctness of the controller, not evidence about the engine of 1836."/>
    </> },
    { label: "What is not reconstructed", children: <>{act(6)}{act(7)}</> },
    { label: "What this does not show", children: <>{act(8)}{act(9)}</> },
  ]}/>;
}
