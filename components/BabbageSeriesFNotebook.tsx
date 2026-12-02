import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures, StudySequence } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { SeriesFSimulator } from "./SeriesFSimulator";
import { Pages, Question, Strips } from "./BabbageDrumsVisual";
import { PersistenceScore, PlatformTable, TwoReadings } from "./BabbageSeriesFVisual";
import { FOLIOS } from "@/lib/babbage-series-f-visual";
import { FCROPS } from "@/lib/babbage-series-f-crops";

/** What the evidence is, stated before the chapters. */
function Evidence() {
  return <aside className="drum-conditional" aria-label="What the results rest on">
    <p className="record-voice">A READING OF THE LABELS, TESTED ON SHEETS HELD OUT FROM IT · NO THEOREM</p>
    <p>What B and U stand for is not written on the sheets. That “B k” bolts a part to travelling platform k is a reading.</p>
    <p>It was built from the multiplication sheets. Its predictions were committed, and only then were the arrows of ten other sheets read. The evidence is that test, not a proof.</p>
    <p className="record-voice">THE TRANSCRIPTIONS ARE AN AI AGENT’S.</p>
  </aside>;
}

/** The note, re-edited: on every folio, what Babbage wrote, the question it raises, something to try, then what can be established. */
export function BabbageSeriesFNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    <Pages keys={FOLIOS[key].crops} crops={FCROPS}/>
    <Question text={FOLIOS[key].question}/>
    {tryIt}
    {act(i)}
    <Strips folio={FOLIOS[key]}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Evidence/>} chapters={[
    { label: "A chart of every moving part", children: page("chart", 0) },
    { label: "Bolted to a travelling platform", kind: "operate", children: page("platforms", 1, <PlatformTable/>) },
    { label: "Two tests on held-out sheets", kind: "evidence", children: page("tests", 2, <StudySequence label="FREEZE THE PREDICTION, THEN READ THE SHEET" steps={[
      { label: "dc3bf1d", value: "THE RULES", detail: "Committed before the labels, platform heads or motions of the held-out sheets had been read." },
      { label: "1833752", value: "THE PROTOCOL", detail: "How each rule is scored, every miss listed." },
      { label: "64ca93e · 1732e2f", value: "THE PREDICTIONS", detail: "v1 with the inputs, and v2: one revision of the program, before any part’s arrow was read. Both scored." },
      { label: "cdb7aac", value: "THE ARROWS READ, AND SCORED", detail: "Every column of every band, by a reader shown neither rules nor predictions." },
      { label: "AFTER", value: "A REVIEW OF THE SCORER", detail: "It reproduced every count; the first comparison of the models was rescored as frozen." },
    ]} note="Commits of the analytical-engine repository, in the order its history records them."/>) },
    { label: "A fresh B moves its part", kind: "evidence", children: page("fresh", 3, <>
      <TwoReadings/>
      <StudyMeasures label="A FRESH “B k”, ON TEN HELD-OUT SHEETS" items={[
        { label: "MOVED", value: "173 / 173" },
        { label: "THE WAY F/013 GIVES PLATFORM k", value: "168 / 173" },
        { label: "BY F/013’S LIFT", value: "145 / 150", detail: "Where a figure is written." },
        { label: "RETURNED THE OTHER WAY", value: "123 / 124" },
      ]} note="Division without a table (4 sheets), square root (4), the ordinary cycle, the notation of carriage."/>
    </>) },
    { label: "And it stays bolted", kind: "evidence", children: page("persists", 4, <PersistenceScore/>) },
    { label: "What failed", kind: "evidence", children: page("failed", 5, <StudyMeasures label="WHAT THE READING DOES NOT EXPLAIN" items={[
      { label: "A BARE B", value: "37 MOVED", detail: "Predicted still; mostly by 0.45 or 0.3, outside the platform table." },
      { label: "NO LABEL YET", value: "102 MOVED", detail: "70 in columns never labelled on their sheet, 32 labelled only later. A rule that unlabelled parts stay still fails." },
      { label: "CARRIAGE", value: "THE OTHER WAY", detail: "Mid-band “B 7” goes up where F/013’s platform 7 goes down." },
      { label: "RETURN TIMING", value: "UNTESTED", detail: "Whether a part returns with its platform: no held-out sheet numbers its platform columns." },
    ]} note="Each is left unknown in the simulator, not filled in."/>) },
    { label: "Step through the simulator", kind: "operate", children: page("sim", 6, <SeriesFSimulator/>) },
    { label: "How it was checked", children: <>{act(7)}{act(8)}</> },
    { label: "What this does not show", children: <>{act(9)}{act(10)}</> },
  ]}/>;
}
