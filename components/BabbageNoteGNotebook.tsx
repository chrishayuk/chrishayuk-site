import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { BabbageDeckRunner } from "./BabbageDeckRunner";
import { NoteGChooser } from "./NoteGChooser";
import { Pages, Question, Strips } from "./BabbageDrumsVisual";
import { TableStepper, TwoCourses } from "./BabbageNoteGVisual";
import { ADD_1843, ADD_1843_B, NOTE_G_CORRECTED, NOTE_G_PRINTED, NOTE_G_READING_B } from "@/lib/babbage-note-g-decks";
import { FOLIOS, LEAN_HREFS } from "@/lib/babbage-note-g-visual";
import { NCROPS } from "@/lib/babbage-note-g-crops";

const FILES = "/demos/babbage-1843";

/** What the evidence is, stated before the chapters. */
function Evidence() {
  return <aside className="drum-conditional" aria-label="What the results rest on">
    <p className="record-voice">A PLATE AND A FEW SENTENCES, READ TWO WAYS · DECKS RUN · THEOREMS IN LEAN</p>
    <p>That a result of the engine chooses between two courses is printed in Note G. What the two courses are is a reading, and both readings are built. Lovelace’s program is run as decks on a reconstruction of the engine’s control; that the engine is general under each reading (under Reading B, with Babbage’s backing card of December 1837) is proved in Lean, given Minsky’s theorem, which is cited.</p>
    <p className="record-voice">THE TRANSCRIPTIONS ARE AN AI AGENT’S, UNCHECKED BY A PERSON.</p>
  </aside>;
}

/** The note, re-edited: on every folio, what Lovelace or Babbage wrote, the question it raises, something to try, then what can be established. */
export function BabbageNoteGNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  const page = (key: string, i: number, tryIt?: ReactNode) => <>
    {FOLIOS[key].crops.length ? <Pages keys={FOLIOS[key].crops} crops={NCROPS}/> : null}
    <Question text={FOLIOS[key].question}/>
    {tryIt}
    {act(i)}
    <Strips folio={FOLIOS[key]} lean={LEAN_HREFS}/>
  </>;
  return <NotebookEntry record={record} className="babbage-notebook" introduction={<Evidence/>} chapters={[
    { label: "The one place a result chooses", children: page("courses", 0) },
    { label: "Two readings of one sentence", kind: "operate", children: page("readings", 1, <TwoCourses/>) },
    { label: "Lovelace’s table, as printed", kind: "evidence", children: page("printed", 2, <>
      <TableStepper/>
      <BabbageDeckRunner files={FILES} label="NOTE G AS PRINTED, n = 4: B7 SHOULD BE −1/30" deck={NOTE_G_PRINTED} show={["v24", "v10"]}
        note="Each card is one operation of the table, with the number of the operation in a comment above it. Only the arrangement with the backing a result makes effective accepts the deck."/>
    </>) },
    { label: "Three changes of three kinds", kind: "evidence", children: page("changes", 3, <>
      <TableStepper stages start="all"/>
      <StudyMeasures label="WHAT EACH CHANGE IS" items={[
        { label: "OPERATION 4", value: "AN ERROR", detail: "Printed V5 ÷ V4; the plate’s own statement of results gives (2n − 1)/(2n + 1), that is V4 ÷ V5. Reported before (Wikipedia, secondary)." },
        { label: "OPERATION 21", value: "AN ADAPTATION", detail: "B5 from V23 on the second pass, as the text says. Six cards not in the table, because this machine cannot advance a variable card." },
        { label: "OPERATION 24", value: "A CONVENTION", detail: "B7 is minus the sum; the table leaves signs aside (p. 727)." },
      ]} note="Operation 4 alone gives −1/2; with Operation 24 as well, 1/2; with Operation 21 instead, 1/30; all three, −1/30."/>
      <BabbageDeckRunner files={FILES} label="NOTE G WITH THE THREE CHANGES, READING A, n = 4" deck={NOTE_G_CORRECTED} show={["v24", "v10"]}
        note="Each change is marked CORRECTION in the deck, with its reason."/>
    </>) },
    { label: "Reading B fits the smallest cases", kind: "evidence", children: page("smallest", 4, <>
      <TwoCourses withN startN={1}/>
      <BabbageDeckRunner files={FILES} label="NOTE G UNDER READING B, n = 4: A COUNTED REPETITION, FORWARD COURSES AT 7 AND 12" deck={NOTE_G_READING_B} show={["v24", "v10"]}
        note="set v10 after Operation 12 puts n − 2 on the wheels; back op13 counted repeats the cycle. Only the Reading B arrangement accepts the deck."/>
    </>) },
    { label: "Reading A: one card is enough", kind: "evidence", children: page("readingA", 5,
      <BabbageDeckRunner files={FILES} label="A COUNTER MACHINE THAT ADDS 3 TO 2, WITH ONLY THE NEW BACKING" deck={ADD_1843} show={["v5"]}
        note="Counter 0 is v5. Each flag is a cycle a result ends; the whole deck backs while 1 − [halted] is greater than zero, then gives off the counters. Every older arrangement refuses it."/>) },
    { label: "Reading B: with the backing of 1837", kind: "evidence", children: page("readingB", 6,
      <BabbageDeckRunner files={FILES} label="THE SAME MACHINE, WITH FORWARD COURSES AND BACK ALWAYS" deck={ADD_1843_B} show={["v5"]}
        note="Each flag is F := 0; ahead if the counter is zero; F := 1. The loop is back step always, passed over by a forward course once the machine has halted."/>) },
    { label: "What Rojas already showed", children: page("rojas", 7) },
    { label: "Run it yourself", kind: "operate", children: <>
      <NoteGChooser/>
      {act(9)}
    </> },
    { label: "How it was checked", children: <>{act(8)}</> },
    { label: "What this does not show", children: <>{act(10)}{act(11)}</> },
  ]}/>;
}
