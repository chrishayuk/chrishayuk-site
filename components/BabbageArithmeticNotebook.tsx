import type { PublicationRecord } from "@/lib/types";
import { StudyMeasures } from "@chrishayuk/hause/components/exhibition/Study";
import { NotebookEntry } from "./NotebookEntry";
import { Acts } from "./Acts";
import { BabbageArithmeticMill } from "./BabbageArithmeticMill";

/** The note: Babbage's three January 1836 operations on one set of primitives, with the mill to run. */
export function BabbageArithmeticNotebook({ record }: { record: PublicationRecord }) {
  const act = (index: number) => <Acts acts={[record.body[index]]} anchored offset={index} staticRefusals/>;
  return <NotebookEntry record={record} className="babbage-notebook" chapters={[
    { label: "Three charts in one week", children: <>{act(0)}</> },
    { label: "A few primitives", kind: "evidence", children: <>{act(1)}</> },
    { label: "One loop for division and square root", kind: "evidence", children: <>
      {act(2)}
      <StudyMeasures label="THE SHARED LOOP AGAINST THE CHARTS" items={[
        { label: "DIVISION, F/021–024", value: "11 / 11", detail: "States compared through the last restore; the twelfth band, a final step, is not compared." },
        { label: "SQUARE ROOT, F/026–029", value: "11 / 11", detail: "Scored states." },
        { label: "RANDOM OPERANDS", value: "3,000 / 3,000", detail: "Checked afterwards; seed 1836." },
        { label: "SUPPLIED", value: "FIGURES, ALIGNMENT", detail: "The digit counting is not rebuilt." },
      ]} note="A computational hypothesis, written knowing the charts."/>
    </> },
    { label: "“Carriage prevented”", kind: "evidence", children: <>{act(3)}</> },
    { label: "Three ways to stop a figure", kind: "operate", children: <>
      {act(4)}
      <StudyMeasures label="WHICH STRATEGY WRITES THE DIVISION CHART’S STATES?" items={[
        { label: "CARRIAGE PREVENTED", value: "11 / 11" },
        { label: "SUBTRACT AND RESTORE", value: "8 / 11", detail: "Leaves tens’ complements (95189) where the chart writes 06189." },
        { label: "COMPARE FIRST", value: "5 / 11", detail: "Never makes the failed subtraction." },
        { label: "TRIAL ON A SUBSIDIARY AXIS", value: "NOT MODELLED", detail: "Babbage’s method 3, 13 March 1835." },
      ]} note="All three are correct on 3,000 random operands when equal numbers are subtracted; they differ in the states they write."/>
      <BabbageArithmeticMill/>
    </> },
    { label: "What is proved", kind: "evidence", children: <>{act(5)}</> },
    { label: "Correctness is not implementation", children: <>{act(6)}{act(7)}</> },
    { label: "What this does not show", children: <>{act(8)}{act(9)}</> },
  ]}/>;
}
