import type { PublicationRecord } from "./types.ts";

/** An open investigation: Babbage's January 1836 charts of multiplication,
 * division and square root all have the result 201. Did he choose operands to
 * exercise the mill's control? The survey of his worked examples, its
 * sensitivity analysis and its limits. Not a finding about his testing
 * methodology. Every number is from the linked repository, as of BLOB. */
const REPO = "https://github.com/chrishayuk/analytical-engine";
const BLOB = `${REPO}/blob/7d8e681`;
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";

export const babbage201Record: PublicationRecord = {
  id: "N-BABBAGE-201",
  slug: "why-did-babbage-keep-using-the-number-201",
  kind: "notebook",
  title: "Why Did Babbage Keep Using the Number 201?",
  dek: "In one week of January 1836 Babbage multiplied by 201, divided to a quotient of 201 and extracted a root of 201. Its figures drive three different paths through the mill. A survey of his other worked examples is inconclusive; admitting a root of 999999 weakens it further.",
  abstract: "An open question, not a result. Babbage’s charts of 11, 13 and 15 January 1836 (BAB/F/018–029) multiply 1028 by 201, divide 9889 by 49 (quotient 201) and extract the square root of 40601 (root 201). In each, the figure 2 takes the repetition twice, 0 not at all and 1 once: three control paths of the same operation. Did he choose the operands to exercise them? A survey of every set of operands found in his notations and Scribbling Books of 1835–1839 finds two independent mechanical examples whose figures can be determined (F/001’s multiplier 1021, and the January cluster counted once): both mix 0, 1 and a figure above 1, against 1 of 6 hand-worked examples of three or more figures. Fisher’s exact test gives p ≈ 0.11, for a hypothesis formed after its two supporting observations were seen. A worked root pasted on F/007 (April 1835), root 999999 (inferred), takes the maximum nine repetitions at every figure; if it is admitted as a mechanical observation, which is undetermined, the count is 2 of 3 and p ≈ 0.29. The contrast is confounded with date, operation and length. The note documents an inconclusive result and two possible testing strategies, varied paths and maximum repetition, neither shown to be intended.",
  created: "2026-11-29",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "201 THREE TIMES → THREE PATHS → THE SURVEY → THE COUNTS → 999999 → WHAT IT CANNOT SHOW",
  concepts: ["source-authority", "verification"],
  related: ["N-BABBAGE-ARITHMETIC", "N-BABBAGE-MILL", "N-BABBAGE-SERIES-F"],
  media: [],
  body: [
    { kind: "observation", label: "01 / 201, THREE TIMES IN FIVE DAYS", text: "Multiplication without table, 11 January 1836: “1028 × 201” on the cover of F/018. Division without table, 13 January: “Divide 9889 by 49” on the cover of F/021; the quotient is 201, remainder 40. Square root, 15 January: no radicand on the cover, but the table starts from 040601, whose root is 201, remainder 200. Earlier, on F/001 (about 1835), Babbage wrote “Multiply a, b, c, d, by 1021.” No other occurrence of 1028, 9889 or 40601 was found in anything transcribed; 201 recurs once, as the tail of 043201 in a signed addition of 1839, probably by chance.", references: [
      { label: "BAB/F/018, Multiplication without table (Science Museum Group)", url: `${SMG}/aa110000502` },
      { label: "BAB/F/021, Division without table, sheet 1 of 4 (Science Museum Group)", url: `${SMG}/aa110000505` },
      { label: "The hypothesis as opened, before the survey", url: `${BLOB}/docs/h-201.md` },
    ] },
    { kind: "observation", label: "02 / WHAT 2, 0 AND 1 MAKE THE MILL DO", text: "In multiplication by repeated addition, each figure of the multiplier sets how many times the multiplicand is added before a step: 2 adds twice, 0 steps with no addition, 1 adds once. In division and square root by repeated subtraction, each figure of the result is how many subtractions succeed before one overshoots and is undone: 2 succeeds twice, 0 overshoots at once, 1 succeeds once. So 201 drives the repetition more than once, not at all, and exactly once, in all three operations. Carriage and overshoot do not distinguish it: almost any multiplication carries, and every figure of a division ends with one overshoot whatever its value. The figure 0 is the path an ordinary example tends to miss.", references: [
      { label: "The survey, §3.6", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "03 / BACKWARDS FROM 201?", text: "9889 is 49 × 201 + 40, and 40601 is 201² + 200. That is consistent with Babbage having chosen 201 and built the division and the root from it. It is also simply what any division or root whose answer is 201 looks like, so the arithmetic does not show how he selected them. He did build a traced division backwards in March 1835, multiplying out 2314 × 436 before tracing the division of the product: the practice existed. Whether he used it in January 1836 is not recorded. The three January examples are counted here as one observation, because they share their result and fall within five days, not because of how they were made.", references: [
      { label: "The March 1835 working (Vol XIII pp 22–24)", url: `${BLOB}/sources/notes/carriage-drawings-and-chart-method-1834-1836.md` },
    ] },
    { kind: "observation", label: "04 / THE SURVEY", text: "Every set of operands for multiplication, division or square root found in the transcribed notations and Scribbling Books of 1835–1839, and in the covers of later notations: 25 rows, 13 distinct sets whose controlling figures can be determined. Prediction, written before the survey but after the January sheets suggested it: the operands of the mechanical notations will mix a figure above 1, a 0 and a 1 more often than hand-worked examples. Among controlling numbers of three or more figures, the mechanical side has 2 of 2 (1021; 201), where random figures would give about 0.11 hits; the hand-worked side has 1 of 6 (10225, from a division of December 1835), about what chance would give (0.49 hits). Fisher’s exact test: p ≈ 0.11. Multiplication alone: 2 of 2 against 0 of 2.", references: [
      { label: "The survey: every row, the counts, the confounds", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "05 / 999999, THE OTHER KIND OF TEST", text: "Pasted on the cover of F/007, “Ex.ⁿ of Sq.ʳ Root, 8 April 1835”, is a hand working of a square root by subtraction of odd numbers: 19981, 19983 … 19997 subtracted, then “19999 Sign changes”, “Added”; the same with 199981 … and 1999981 …, ending in zeros. The odd numbers give the root as 999999 and the radicand as 999998000001 — inferred, because the start of the working is not on the part read. Every figure is 9: each stage takes the largest possible number of subtractions before its overshoot. If any of these examples was chosen as a test, they test different things: 1021 and 201 vary the control path, 999999 takes the maximum repetition. Neither is shown to have been chosen as a test.", references: [
      { label: "The F/007 reading (survey §1, row 3a)", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "06 / THE COUNT DEPENDS ON ONE EXAMPLE", text: "The survey first counted 999999 as hand-worked. It is the one example that fails the prediction, so it cannot be left off the mechanical side without an independent reason, and none is decisive. For admitting it: it is pasted on a mechanical notation of the same operation, from the same weeks, and may be the example the chart was drawn for. Against: it is a hand working, not a chart; F/007’s own operand was not read; its root is inferred. Admitted, the mechanical count is 2 of 3 and Fisher’s p ≈ 0.29; random figures would give about 0.29 hits among the three. Counting a slip in Babbage’s own writing (he wrote the quotient 10225 as 11225, which has no 0) moves p to 0.04 or 0.11, depending on 999999. No version is evidence of intention: the smallest p needs two choices that both favour the hypothesis, and every test here is of a hypothesis formed after its supporting observations.", references: [
      { label: "The sensitivity analysis (survey §3.8)", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "07 / WHAT THE CORPUS CANNOT SEPARATE", text: "Every mechanical example with known operands dates from April 1835 to January 1836; the hand-worked examples run to 1839, through two redesigns. The tables of the later notations, from March 1836 on, were not read for operands — only the title regions of eight of their covers, which carry none; from 1838 those covers name cases in words (“Standard Case”, “36 variations”), and whether the sheets also carry numerical examples is not known. The hand-worked side comes from notebook pages read for other questions. The one passage found in which Babbage says how to choose test values, on 27 July 1836, is about verifying a set of cards against a known answer — “assuming such constants that the coeff. of the series may all be some very simple numbers” — not about exercising the mill.", references: [
      { label: "The corpus and its limits (survey §3.9, §5, §6)", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "connection", text: "The survey, every row and every reading, is in the repository.", links: [
      { href: `${BLOB}/docs/h-201-survey.md`, label: "The survey" },
      { href: `${BLOB}/docs/h-201.md`, label: "The hypothesis and its status" },
      { href: "/notebook/reconstructing-babbages-1836-arithmetic-processor", label: "The arithmetic the three charts perform" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "That Babbage chose 201, 1021 or 999999 as tests, or chose them for what they make the mill do. Small numbers with a zero are also easy to work and check.",
      "That the January division and root were constructed backwards from 201. Their arithmetic is consistent with it.",
      "A difference between mechanical and hand-worked examples. Two or three observations cannot establish one, and the comparison is confounded with date, operation and length.",
      "That the readings are final. They are by a coding agent (an AI model) from the Science Museum Group’s images; no person has verified them.",
    ], principle: "Report the inconclusive result as found; do not drop the example that does not fit." },
    { kind: "question", text: "Did Babbage choose worked examples for what they would make the mill do?", status: "OPEN", detail: "Open here: the operands in the tables of the later notations (F/034 on), the operand of F/007’s own chart, and any page in which Babbage says why he chose an example." },
  ],
  sources: [
    { title: "Babbage Papers, BAB/F/018–029: Multiplication, division and square root without table, 11–15 January 1836, Science Museum Group", url: `${SMG}/aa110000502`, note: "Covers of F/018 and F/021 read for their operands; the square root’s radicand decoded from the table." },
    { title: "Babbage Papers, BAB/F/007: Extraction of square root, 8 April 1835, with a pasted working, Science Museum Group", url: `${SMG}/aa110000014`, note: "The link is to Series F; the cover image 216/388 was read at full resolution in part." },
    { title: "Babbage Papers, Scribbling Books Vols. II–IV (BAB/S/1/02–04), Science Museum Group", url: `${SMG}/aa110001323`, note: "The hand-worked examples, 1835–1839; the link is to Vol. II." },
    { title: "C. Hay, analytical-engine (GitHub)", url: REPO, note: "The survey, its readings and its counts." },
  ],
};
