import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { BabbageMillSimulator } from "./BabbageMillSimulator";
import { RecoverMultiplier } from "./BabbageMillVisual";
import { Pages, Question, Strips } from "./BabbageDrumsVisual";
import { FOLIOS, LEAN_HREFS } from "@/lib/babbage-mill-visual";
import { MCROPS } from "@/lib/babbage-mill-crops";

/** What the evidence is, stated before the chapters. */
function Evidence() {
  return <aside className="drum-conditional" aria-label="What the results rest on">
    <p className="record-voice">THREE SHEETS, HELD-OUT SHEETS AND BABBAGE’S NOTEBOOKS · WHEELS TURNED TOOTH BY TOOTH · A CONTROLLER PROVED IN LEAN</p>
    <p>The chart and its products are Babbage’s. Reading its marks as figure wheels is a model, with its rules written down before the run. The controller that counts the additions is this project’s, built before Babbage’s own description of the method was read; that it multiplies correctly, for every pair of whole numbers that fits the wheels, is proved for a Lean model of it.</p>
    <p className="record-voice">THE TRANSCRIPTIONS ARE AN AI AGENT’S.</p>
  </aside>;
}

/** The note, re-edited: on every folio, what Babbage wrote, the question it raises, something to try, then what can be established. */
export function BabbageMillNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    {FOLIOS[key].crops.length ? <Pages keys={FOLIOS[key].crops} crops={MCROPS}/> : null}
    <Question text={FOLIOS[key].question}/>
    {tryIt}
    {act(i)}
    <Strips folio={FOLIOS[key]} lean={LEAN_HREFS}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Evidence/>} chapters={[
    { label: "Where is the multiplier?", kind: "operate", children: page("missing", 0, <RecoverMultiplier/>) },
    { label: "Figure wheels, one tooth at a time", kind: "evidence", children: page("wheels", 1,
      <StudyMeasures label="THE FIVE PRODUCTS BABBAGE WROTE AFTER BAND 1" items={[
        { label: "FROM THE MARKS", value: "4 / 5", detail: "The last band has no shafts." },
        { label: "WITH THE LAST BAND’S WORDS", value: "5 / 5" },
        { label: "WITHOUT THE CAGE HIGHER", value: "2 / 5" },
        { label: "WITHOUT CARRIAGE", value: "1 / 5", detail: "8 + 8 needs it in band 3." },
      ]} note="Rules committed before the run; the answers were known. Not a blind test."/>) },
    { label: "The bolting chooses the wheel", kind: "evidence", children: page("bolting", 2,
      <StudyMeasures label="VER BOLTED TO PLATFORM 5: N.º 1 GIVES OFF; TO 6: N.º 2" items={[
        { label: "WHICH WHEEL, HELD-OUT SHEETS", value: "6 / 6", detail: "Only where the rule names a wheel and the marks show one." },
        { label: "WHICH WHEEL, SEEN", value: "5 / 5" },
        { label: "WHETHER IT GIVES OFF", value: "21 / 29", detail: "As frozen (unseen cases). Afterwards, against giving off alone: 28 / 34; 33 / 34 with D-C re-read." },
        { label: "WHICH WAY A STEP GOES", value: "UNTESTED" },
      ]} note="A correlation between labels and marks, not a mechanism."/>) },
    { label: "The multiplier sets the bands", kind: "operate", children: page("recipe", 3, <>
      <p className="mv-howto">Choose a preset, then press BAND → and watch the counter K: it is turned back one tooth before each addition, and when it runs up, the next band steps.</p>
      <BabbageMillSimulator/>
    </>) },
    { label: "A schedule that repeats itself", kind: "evidence", children: page("schedule", 4) },
    { label: "Numbers the chart never held", kind: "evidence", children: page("beyond", 5,
      <StudyMeasures label="EVERY BAND CHECKED, NOT ONLY THE ANSWER" items={[
        { label: "EXHAUSTIVE", value: "110,000", detail: "Multiplicands 0–999 × multipliers of one or two figures." },
        { label: "RANDOM", value: "2,000", detail: "Up to twenty figures each, seed 1836." },
        { label: "FAILURES", value: "0" },
        { label: "PROVED", value: "A LEAN MODEL", detail: "Of the controller, for all whole numbers within the wheels’ capacity; bands p + Σ dᵢ." },
      ]} note="Correctness of the controller, not evidence about the engine of 1836."/>) },
    { label: "What is not reconstructed", children: <>{act(6)}<Strips folio={FOLIOS.unknowns} lean={LEAN_HREFS}/>{act(7)}</> },
    { label: "What this does not show", children: <>{act(8)}{act(9)}</> },
  ]}/>;
}
