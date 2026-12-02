import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { BabbageArithmeticMill } from "./BabbageArithmeticMill";
import { Pages, Question, Strips } from "./BabbageDrumsVisual";
import { ChartBesideRun, ChartWeek, Primitives, ProofLadder, TryHOD, TwelveSubtractions, WaysScored } from "./BabbageArithmeticVisual";
import { FOLIOS, LEAN_HREFS } from "@/lib/babbage-arithmetic-visual";
import { ACROPS } from "@/lib/babbage-arithmetic-crops";

/** The condition, attached wherever the division and root results are summarised. */
function Conditional() {
  return <aside className="drum-conditional" aria-label="The condition on the division and square root results">
    <p className="record-voice">CORRECT FOR THE MODELS · DIVISION AND ROOT CONDITIONAL ON H-OD</p>
    <p>The arithmetic is proved for Lean models of the controllers. Multiplication is correct as long as the numbers fit. Division and square root are correct <strong>if</strong> overshoots are decided by H-OD, a rule this project proposes, not one read in any source.</p>
    <p>Whether Babbage’s mill of January 1836 decided overshoots this way, or at all before the borrows, is not known.</p>
    <p className="record-voice">THE MANUSCRIPT READINGS ARE AN AI AGENT’S.</p>
  </aside>;
}

/** The note, re-edited: on every folio, what Babbage wrote, the question it raises, something to try, then what can be established. */
export function BabbageArithmeticNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    <Pages keys={FOLIOS[key].crops} crops={ACROPS}/>
    <Question text={FOLIOS[key].question}/>
    {tryIt}
    {act(i)}
    <Strips folio={FOLIOS[key]} lean={LEAN_HREFS}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Conditional/>} chapters={[
    { label: "Three charts in one week", kind: "operate", children: page("charts", 0, <ChartWeek/>) },
    { label: "A few primitives", kind: "operate", children: page("primitives", 1, <Primitives/>) },
    { label: "One loop for division and square root", kind: "operate", children: page("loop", 2, <>
      <ChartBesideRun/>
      <StudyMeasures label="THE SHARED LOOP AGAINST THE CHARTS" items={[
        { label: "DIVISION, F/021–024", value: "11 / 11", detail: "States compared through the last restore; the twelfth band, a final step, is not compared." },
        { label: "SQUARE ROOT, F/026–029", value: "11 / 11", detail: "Scored states." },
        { label: "RANDOM OPERANDS", value: "3,000 / 3,000", detail: "Checked afterwards; seed 1836." },
        { label: "SUPPLIED", value: "FIGURES, ALIGNMENT", detail: "The digit counting is not rebuilt." },
      ]} note="A computational hypothesis, written knowing the charts."/>
    </>) },
    { label: "“Carriage prevented”", kind: "operate", children: page("prevented", 3, <><TwelveSubtractions/><TryHOD/></>) },
    { label: "Three ways to stop a figure", kind: "operate", children: page("ways", 4, <><WaysScored/><BabbageArithmeticMill/></>) },
    { label: "What is proved", kind: "evidence", children: page("proved", 5, <><Conditional/><ProofLadder/></>) },
    { label: "Correctness is not implementation", children: <>{act(6)}{act(7)}</> },
    { label: "What this does not show", children: <>{act(8)}{act(9)}</> },
  ]}/>;
}
