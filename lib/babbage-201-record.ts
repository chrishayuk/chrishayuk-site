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
  dek: "In one week of January 1836 Babbage multiplied by 201, divided to 201 and took a square root that came out at 201. Its figures send the mill down three paths. Was it a test? His other examples cannot say; admitting a root of 999999 weakens the count.",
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
    { kind: "observation", label: "01 / 201, THREE TIMES IN FIVE DAYS", text: "Three different calculations, two days apart each, and the same answer every time. They are charts for Babbage’s Analytical Engine: diagrams, in his mechanical notation, of how its mill, the part that did the arithmetic, would carry out a sum. On 11 January 1836 Babbage charted a multiplication by 201; on the 13th a division whose quotient is 201; on the 15th a square root whose root is 201. 201 is neither round nor famous. Nothing on the sheets says why he used it. Earlier, about 1835, he had written “Multiply a, b, c, d, by 1021”, another small number with a 0 and a 1 in it.", references: [
      { label: "BAB/F/018, Multiplication without table (Science Museum Group)", url: `${SMG}/aa110000502` },
      { label: "BAB/F/021, Division without table, sheet 1 of 4 (Science Museum Group)", url: `${SMG}/aa110000505` },
      { label: "The hypothesis as opened, before the survey", url: `${BLOB}/docs/h-201.md` },
    ] },
    { kind: "observation", label: "02 / WHAT 2, 0 AND 1 MAKE THE MILL DO", text: "Run any of the three and the figures of 201 tell the mill what to do. The 2 makes it repeat an addition, or a subtraction, twice. The 0 makes it skip the repetition: no addition at all, or one subtraction that overshoots at once and is undone. The 1 makes it repeat exactly once. One small number takes all three paths through the same operation. Most examples miss the zero path: try 123 × 345, which never skips. If you wanted one small number that tries every path, 201 would do. Whether that is why Babbage used it is the question.", references: [
      { label: "The survey, §3.6", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "03 / BACKWARDS FROM 201?", text: "Could the division and the root have been built from 201? 9889 is 49 × 201 + 40, and 40601 is 201² + 200. But that is simply what any division or root with the answer 201 looks like, so the arithmetic cannot show how he chose them. He made a division backwards at least once, in March 1835, multiplying 2314 × 436 first and then dividing the product. Whether he did it again in January 1836 is not recorded. Because the three share their answer and fall within five days, they are counted here as one example, not three.", references: [
      { label: "The March 1835 working (Vol XIII pp 22–24)", url: `${BLOB}/sources/notes/carriage-drawings-and-chart-method-1834-1836.md` },
    ] },
    { kind: "observation", label: "04 / THE SURVEY", text: "If Babbage chose numbers to exercise the mill, his charts for the machine should take every path more often than the sums he worked by hand. The survey looked at every set of numbers found for multiplication, division or square root in his notations and notebooks of 1835–1839. Among numbers of three or more figures, both mechanical examples take every path (1021 and 201), against 1 of 6 worked by hand (10225). Random figures would give about 0.11 expected matches between those two. Fisher’s exact test asks how often a split at least this lopsided would turn up by chance if the two kinds of example did not differ. That chance, p, is about 0.11; the usual bar is 0.05. Not significant, and only two examples on the side that matters.", references: [
      { label: "The survey: every row, the counts, the confounds", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "05 / 999999, THE OTHER KIND OF TEST", text: "Pasted on the cover of a square-root chart of April 1835 is a working that does the opposite. It subtracts odd numbers, nine at every figure, before each overshoot: the root is 999999, and its square 999998000001. Both are inferred, because the start of the working is not on the part read. Where 201 takes every path once, 999999 takes the longest path every time. If either was chosen as a test, they test different things. Neither is shown to have been chosen as a test.", references: [
      { label: "The F/007 reading (survey §1, row 3a)", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "06 / THE COUNT DEPENDS ON ONE EXAMPLE", text: "Which side 999999 belongs on decides the count. As a mechanical example it would go against the prediction, so it cannot be kept off that side without a reason, and there is no decisive reason either way. Counted there, the score is 2 of 3 and p ≈ 0.29. Babbage also made a slip: he wrote 10225 as 11225, which has no 0. Counting the slip moves p to 0.04 or 0.11, depending on 999999 (or 0.05 if 999999 is left out altogether, a variant beyond the survey’s own table). Try the choices for yourself. The results under 0.05 need two choices that both favour the hypothesis, and every count tests an idea formed after its supporting examples had been seen.", references: [
      { label: "The sensitivity analysis (survey §3.8)", url: `${BLOB}/docs/h-201-survey.md` },
    ] },
    { kind: "observation", label: "07 / WHAT THE CORPUS CANNOT SEPARATE", text: "Every mechanical example with known numbers dates from April 1835 to January 1836; the hand-worked ones counted run to December 1837 (the uncounted ones to 1839), through redesigns of the engine, so the comparison is also a comparison of dates. The tables of the later notations, from March 1836 on, were not read for their numbers: only the title regions of eight of their covers, which carry none. From 1838 those covers name cases in words (“Standard Case”, “36 variations”); whether the sheets also carry numerical examples is not known. The hand-worked side comes from notebook pages read for other questions. The one passage found in which Babbage says how to choose test values, on 27 July 1836, is about checking a set of cards against a known answer, not about exercising the mill.", references: [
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
      "That every reading is right. The readings are an AI agent’s, from the Science Museum Group’s images, and one figure needed a full-resolution re-reading: row 5’s 11225, confirmed as a slip of Babbage’s pen.",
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
