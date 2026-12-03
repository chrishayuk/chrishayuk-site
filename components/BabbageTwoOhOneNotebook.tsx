import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { Backwards, ChanceGrid, PathExplorer, Sensitivity, ThreeCalculations } from "./BabbageTwoOhOneVisual";
import { Pages, Question, Strips } from "./BabbageDrumsVisual";
import { FOLIOS } from "@/lib/babbage-201-visual";
import { TCROPS } from "@/lib/babbage-201-crops";

/** What the note can and cannot say, stated before the chapters. */
function Status() {
  return <aside className="drum-conditional" aria-label="What kind of result this is">
    <p className="record-voice">AN OPEN QUESTION · THE ANSWER SO FAR: INCONCLUSIVE</p>
    <p>The three calculations are Babbage’s. Running them figure by figure is ordinary arithmetic, done the way his charts do it. Whether he chose 201 for what it makes the mill do is a hypothesis, formed after the charts were decoded; a survey of his other examples can neither confirm nor rule it out.</p>
    <p className="record-voice">THE READINGS ARE AN AI AGENT’S, FROM THE SCIENCE MUSEUM GROUP’S IMAGES.</p>
  </aside>;
}

/** The note, re-edited: the three calculations first, then the paths, then the survey and its limits. */
export function BabbageTwoOhOneNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    {FOLIOS[key].question ? <Question text={FOLIOS[key].question}/> : null}
    {tryIt}
    {FOLIOS[key].crops.length ? <Pages keys={FOLIOS[key].crops} crops={TCROPS}/> : null}
    {act(i)}
    <Strips folio={FOLIOS[key]}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" chapters={[
    { label: "201, three times in five days", kind: "evidence", children: page("three", 0, <><ThreeCalculations/><Status/></>) },
    { label: "What 2, 0 and 1 make the mill do", kind: "operate", children: page("paths", 1, <>
      <p className="mv-howto">Each figure of the answer is how many times the chart repeats an addition or a subtraction. In a multiplication, a “step” moves the product one place up, ready for the next figure. Press a preset, or type your own numbers, and watch which paths light up.</p>
      <PathExplorer/>
    </>) },
    { label: "Built backwards from 201?", kind: "evidence", children: page("backwards", 2, <Backwards/>) },
    { label: "How rare is a number like 201?", kind: "operate", children: page("survey", 3, <ChanceGrid/>) },
    { label: "999999, a different kind of example", kind: "evidence", children: page("nines", 4, <PathExplorer start={4}/>) },
    { label: "The count depends on one example", kind: "operate", children: page("sensitivity", 5, <Sensitivity/>) },
    { label: "What would settle it", children: page("corpus", 6) },
    { label: "What this does not show", children: <>{act(7)}{act(8)}{act(9)}</> },
  ]}/>;
}
