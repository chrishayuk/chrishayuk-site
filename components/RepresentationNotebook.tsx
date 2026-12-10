import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import Link from "next/link";

/** The representation note: word vectors from the company words keep, the same word in two jobs, and a name whose
 * name-specific information is in its vector and contributes, but is overwhelmed. Every figure is from study 02's results documents. */
export function RepresentationNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="qsystems-notebook" chapters={[
    { label: "Where the last note ended", children: <>{act(0)}</> },
    { label: "The company a word keeps", kind: "operate", children: <>
      {act(1)}
      <p className="qsystems-play-link record-voice"><Link href="/demos/representation?panel=company">OPEN THE STUDY ↗</Link><span>Add a line, “the wug chased the ball”, and click wug. Then change it to “wug ran to the park”.</span></p>
      <StudyMeasures label="EIGHT SENTENCES, WINDOW ±2, THREE DIMENSIONS" items={[
        { label: "CAT", value: "dog", detail: "Its nearest word." },
        { label: "LILY", value: "tom" },
        { label: "THE WUG CHASED THE BALL", value: "dog, cat", detail: "0.959 each; rug next at 0.957." },
        { label: "WUG RAN TO THE PARK", value: "park, lily, tom" },
      ]} note="Computed in your browser by the study’s JavaScript, checked against embeddings.py’s output."/>
    </> },
    { label: "What my model learned", kind: "evidence", children: <>
      {act(2)}
      <StudyMeasures label="Q-LM’S WORD VECTORS: THE NEAREST WORDS, BY COSINE" items={[
        { label: "CAT", value: "dog 0.954", detail: "bird, bear, rabbit, mouse." },
        { label: "LILY", value: "sue 0.957", detail: "tim, max, mia, anna: other names." },
        { label: "PLAY", value: "sit 0.787", detail: "draw, write, sleep, travel: all verbs." },
      ]} note="The published checkpoint fr, 8,525 words, 64 numbers each. Six words chosen before the run; all six are in the results."/>
    </> },
    { label: "The same word, two jobs", kind: "evidence", children: <>
      {act(3)}
      <StudyMeasures label="“PLAY”, THE ROLE’S SIMILARITY" items={[
        { label: "WORD VECTORS, ANY TWO", value: "1.000", detail: "One vector per word." },
        { label: "SHE WANTED TO PLAY / AFTER THE PLAY", value: "−0.033", detail: "Different jobs." },
        { label: "SHE WANTED TO PLAY / EVERY DAY THEY PLAY", value: "0.996", detail: "The same job." },
        { label: "SIX WORDS, CHOSEN BEFORE", value: "6 / 6", detail: "Different jobs less similar than the same job. The rule asked for 4." },
      ]} note="E2, its protocol frozen before the run. The role is a hidden Markov model’s running guess, not a neural network."/>
      <p className="qsystems-play-link record-voice"><Link href="/demos/representation?panel=play">OPEN THE PANEL ↗</Link><span>Switch between the word vector and the role, for each of the six words.</span></p>
    </> },
    { label: "Did it fix Lily?", kind: "evidence", children: <>
      {act(4)}
      <StudyMeasures label="54 NAMES, 5 SENTENCES: THE EARLIER NAME’S PUSH BEYOND OTHER NAMES" items={[
        { label: "THE FIRST VERSION", value: "+0.028", detail: "[−0.078, +0.137]; top name in most sentences for 1 of 54." },
        { label: "THE MODEL NOW", value: "+0.017", detail: "[−0.101, +0.138]; 1 of 54." },
        { label: "ALL ATTENTION FORCED ONTO THE NAME", value: "0 / 54", detail: "The model now. The push rises to +0.49 but the name still trails." },
      ]} note="E3, the same test as the last note, unchanged. Contributions to the prediction score, in logits."/>
    </> },
    { label: "Similar is not the same", kind: "evidence", children: <>
      {act(5)}
      <StudyMeasures label="THE 54 NAME VECTORS" items={[
        { label: "COSINE TO THE AVERAGE NAME", value: "0.91", detail: "The median. Very similar." },
        { label: "DEVIATION’S LENGTH ÷ VECTOR’S LENGTH", value: "0.29 / 0.41 / 1.00", detail: "Minimum, median, maximum (teddy). A ratio of lengths, not of information." },
        { label: "INDEPENDENT DIRECTIONS", value: "53", detail: "Spanned by the 54 centred vectors: the most possible, since they sum to zero." },
      ]} note="E6, its protocol frozen before the run."/>
    </> },
    { label: "Represented is not used", kind: "evidence", children: <>
      {act(6)}
      <StudyMeasures label="THE READ’S PUSH, RANKED AMONG THE 54 NAMES (NOT THE FULL PREDICTION)" items={[
        { label: "LILY’S DEVIATION ALONE", value: "lily 2nd", detail: "Of 54 names." },
        { label: "LILY’S WHOLE VECTOR", value: "lily 26th", detail: "Of 54; the read favours max." },
        { label: "DEVIATION’S PUSH, ALL 54", value: "+0.49", detail: "[+0.33, +0.67] logits for the right name. First for 3 of 54." },
        { label: "THE SHARED PART’S SPREAD", value: "0.94", detail: "Logits, across names; max favoured most. First for 0 of 54." },
      ]} note="E6. The deviation contributes, and is overwhelmed. A contributing mechanism, not a full account of name recall."/>
      <p className="qsystems-play-link record-voice"><Link href="/demos/representation?panel=identity">OPEN THE PANEL ↗</Link><span>Pick any of the 54 names and read it back.</span></p>
    </> },
    { label: "What comes next", children: <>{act(7)}</> },
    { label: "Run it yourself", kind: "operate", children: <>{act(8)}</> },
    { label: "What this does not show", children: <>{act(9)}{act(10)}</> },
  ]}/>;
}
