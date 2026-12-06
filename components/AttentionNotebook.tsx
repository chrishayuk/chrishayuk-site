import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import Link from "next/link";

/** The attention note: attention built by hand, made to learn, taken apart, and the same two changes made inside GPT-2. */
export function AttentionNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="qsystems-notebook" chapters={[
    { label: "Why build it again", children: <>{act(0)}</> },
    { label: "Finding is not reading", kind: "operate", children: <>
      {act(1)}
      <p className="qsystems-play-link record-voice"><Link href="/demos/attention?panel=toy">OPEN THE STUDY ↗</Link><span>Click Lily to change the value. Then click the third card’s key, and watch which change moves the weights.</span></p>
      <StudyMeasures label="THREE FACTS, THE QUERY “NAME”" items={[
        { label: "AS IT STARTS", value: "96.5%", detail: "Of the weight on the second card. Read: Lily." },
        { label: "VALUE CHANGED TO MAX", value: "96.5%", detail: "The weights do not move. Read: Max." },
        { label: "THIRD KEY CHANGED TO NAME", value: "49.5% / 49.5%", detail: "Two keys match. Read: a blend of Lily and brown." },
      ]} note="Computed in your browser by the study’s Rust, compiled to WebAssembly; the same numbers as attention_by_hand.py."/>
    </> },
    { label: "Four lines", children: <>{act(2)}</> },
    { label: "Making it learn", children: <>{act(3)}</> },
    { label: "Distance did most of the work", kind: "evidence", children: <>
      {act(4)}
      <StudyMeasures label="SURPRISE ON UNSEEN SENTENCES, BITS PER TOKEN, LOWER IS BETTER" items={[
        { label: "READ EVERYTHING EQUALLY", value: "4.7547", detail: "Uniform attention, its prediction table refitted as often as the others’." },
        { label: "LEARN HOW FAR BACK TO LOOK", value: "4.6790", detail: "−0.076 against uniform [−0.088, −0.063]." },
        { label: "LEARN CONTENT AND DISTANCE", value: "4.6474", detail: "−0.107 against uniform [−0.121, −0.093]." },
        { label: "UNIFORM, BEFORE MATCHING", value: "4.8069", detail: "About a third of the gain first reported was extra fitting of the table." },
      ]} note="ATTENTION-SCALE-001 and its refit-matched control. The first version: word vectors from 100,000 TinyStories sentences, attention and table fitted on 15,000. Development results."/>
    </> },
    { label: "What it read", kind: "evidence", children: <>
      {act(5)}
      <StudyMeasures label="“THE DOG WANTED TO PLAY WITH THE CAT, SO THE DOG RAN TO THE”" items={[
        { label: "ATTENTION", value: "ran 33.41%", detail: "Then to 30.98% and dog 20.30%." },
        { label: "PARK, WITH THE READ", value: "9.88%", detail: "The top prediction." },
        { label: "PARK, WITHOUT THE READ", value: "0.07%", detail: "Recomputed with the read set to zero; the top word becomes little, 8.39%." },
      ]} note="The first version, through the published Python package qlm-engine 0.2.1."/>
    </> },
    { label: "The name it did not copy", kind: "evidence", children: <>
      {act(6)}
      <StudyMeasures label="WHAT THE READ ADDS TO EACH NAME’S SCORE" items={[
        { label: "LILY", value: "+2.59", detail: "In the sentence, eleven words back." },
        { label: "TIM", value: "+2.60", detail: "Not in the sentence." },
        { label: "TIMMY", value: "+2.51", detail: "Not in the sentence." },
        { label: "54 NAMES, 5 SENTENCES", value: "+0.028", detail: "The read’s push on the earlier name beyond other names, [−0.078, +0.137]." },
      ]} note="Contributions to the prediction score, not probabilities. NAME-RECALL-001, frozen before it ran."/>
    </> },
    { label: "Is looking enough?", kind: "evidence", children: <>
      {act(7)}
      <StudyMeasures label="THE EARLIER NAME RANKED FIRST, ONE STAGE CHANGED AT A TIME" items={[
        { label: "NOTHING CHANGED", value: "2.2%" },
        { label: "DISTANCE REMOVED", value: "1.9%", detail: "The attention on the name doubles." },
        { label: "ALL ATTENTION ON THE NAME", value: "5.6%", detail: "Specific push +0.44 [+0.004, +0.905]." },
        { label: "AN IDEAL READ FOR THE NAME", value: "35.2%", detail: "An oracle, not a learned mechanism." },
      ]} note="NAME-RECALL-002. By its registered rule the forced arm counts, so routing “suffices”; the results document records why the author reads it otherwise."/>
    </> },
    { label: "Prediction is not writing", kind: "evidence", children: <>
      {act(8)}
      <StudyMeasures label="A LATER VERSION, ITS PREDICTION TABLE GIVEN TWICE THE DATA" items={[
        { label: "SURPRISE, BITS PER TOKEN", value: "4.1611 → 4.0819", detail: "On development stories, with story memory. Improved." },
        { label: "STORY SCORE, AUTOMATIC JUDGE", value: "6.171 → 6.171", detail: "121 story openings, 8 samples each. Lower is better. Unchanged." },
      ]} note="One automatic language-model judge, not people. Development results."/>
    </> },
    { label: "The same changes inside GPT-2", kind: "evidence", children: <>
      {act(9)}
      <StudyMeasures label="GPT-2 SMALL: FIVE INDUCTION HEADS, FIFTY SEQUENCES EACH" items={[
        { label: "VALUES CHANGED, FIVE INDUCTION HEADS", value: "32 / 50", detail: "Answers switched, on random-token sequences. On lists of ordinary words: 8 of 50." },
        { label: "VALUES CHANGED, FIVE RANDOM HEADS", value: "0 / 50" },
        { label: "KEYS CHANGED, ONE HEAD", value: "0 / 50", detail: "Its attention moved in all 50; the answer was kept in all 50." },
        { label: "KEYS CHANGED, ALL FIVE", value: "17 / 50", detail: "Answers that followed the decoy." },
      ]} note="Run with LARQL 0.5.0 on larql/gpt2. The snake example is a selected successful case."/>
      <p className="qsystems-play-link record-voice"><Link href="/demos/attention?panel=gpt2">OPEN THE GPT-2 PANEL ↗</Link><span>A recording of these runs: change what five heads read, or where one looks.</span></p>
    </> },
    { label: "What came next", kind: "evidence", children: <>
      {act(10)}
      <StudyMeasures label="THE SAME DEVELOPMENT SENTENCES, BITS PER TOKEN" items={[
        { label: "THE FIRST VERSION", value: "4.6474" },
        { label: "TRANSFORMER, ONE HEAD", value: "4.4717", detail: "One layer, attention only, 6,000 training steps." },
        { label: "THE MODEL NOW", value: "4.4106", detail: "−0.061 against the one-head transformer [−0.087, −0.035]. Not an attention-only comparison." },
        { label: "TRANSFORMER, FOUR HEADS", value: "4.1763", detail: "Ahead by 0.234 [0.206, 0.263]." },
      ]} note="Development data, read many times; not a sealed test. A candidate for confirmation, not a finding."/>
    </> },
    { label: "Run it yourself", kind: "operate", children: <>{act(11)}</> },
    { label: "What this does not show", children: <>{act(12)}{act(13)}</> },
  ]}/>;
}
