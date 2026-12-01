import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";

/** Attention taken apart with Q-LM as the instrument: where it learned to look, and the name it found but did not copy. */
export function AttentionReconstructionNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="qsystems-notebook" chapters={[
    { label: "What you can reproduce today", kind: "operate", children: <>{act(0)}</> },
    { label: "Building to understand", children: <>{act(1)}</> },
    { label: "Finding is not reading", children: <>{act(2)}</> },
    { label: "Learning where to look", kind: "evidence", children: <>
      {act(3)}
      <StudyMeasures label="THE REFIT-MATCHED CONTROL AT 100K, BITS PER WORD" items={[
        { label: "UNIFORM ATTENTION, READOUT REFITTED THREE MORE TIMES", value: "4.7547", detail: "From 4.8069 with refits alone." },
        { label: "BC, BANDS PLUS CONTENT", value: "4.6474" },
        { label: "BC − U(REFIT3)", value: "−0.107", detail: "[−0.121, −0.093]. About a third of the published −0.160 was extra readout optimisation." },
      ]} note="docs/tables/u100k-refit3.json. Lower is better. Every figure is a development result."/>
    </> },
    { label: "How far back to look", kind: "evidence", children: <>
      {act(4)}
      <StudyMeasures label="THE LEARNED DISTANCE PREFERENCE ON BC-100K" items={[
        { label: "DISTANCE 1", value: "+0.71" },
        { label: "DISTANCE 2–3", value: "+0.58" },
        { label: "DISTANCE 4–7", value: "−0.13" },
        { label: "DISTANCE 8 OR MORE", value: "−1.16" },
      ]} note="An observation on one model, unaffected by the control. Distance carries about 71% of the matched gain: a ratio of matched contrasts, not a registered reading."/>
    </> },
    { label: "Does it write better?", kind: "evidence", children: <>{act(5)}</> },
    { label: "The name it did not copy", kind: "evidence", children: <>
      {act(6)}
      <StudyMeasures label="NAME-RECALL-002: ONE STAGE CHANGED AT A TIME, THE EARLIER NAME RANKED FIRST" items={[
        { label: "NONE", value: "2.2%", detail: "Specific push +0.03." },
        { label: "DISTANCE REMOVED", value: "1.9%", detail: "Specific push +0.05 (n.s.; attention on the name doubles)." },
        { label: "100% OF THE ATTENTION ON THE NAME", value: "5.6%", detail: "Specific push +0.44 [+0.004, +0.905]." },
        { label: "AN ORACLE READ FOR THAT NAME (NOT A LEARNED MECHANISM)", value: "35.2%", detail: "Specific push +4.69." },
      ]} note="docs/results/name-recall-002.md. The registered reading and the results document’s reading are both reported."/>
    </> },
    { label: "Inside a transformer", kind: "evidence", children: <>{act(7)}</> },
    { label: "What remains unknown", children: <>{act(8)}</> },
    { label: "What this does not show", children: <>{act(9)}{act(10)}</> },
  ]}/>;
}
