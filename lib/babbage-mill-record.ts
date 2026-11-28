import type { PublicationRecord } from "./types.ts";

/** A note about Babbage's multiplication without table of 11 January 1836
 * (BAB/F/018–020): figure wheels turned tooth by tooth from his chart, the
 * bolting read as choosing the wheels, and a provisional controller that sets
 * its own bands from the multiplier. Every number is from the linked
 * repository, as of the commit in BLOB; each document is linked. */
const REPO = "https://github.com/chrishayuk/analytical-engine";
const BLOB = `${REPO}/blob/2e8d75a`;
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";

export const babbageMillRecord: PublicationRecord = {
  id: "N-BABBAGE-MILL",
  slug: "making-babbages-1836-mill-multiply",
  kind: "notebook",
  title: "Making Babbage’s 1836 Mill Multiply: From Mechanical Instructions to Figure-Wheel Arithmetic",
  dek: "Babbage’s chart of 11 January 1836 multiplies 1028 by 201. Turned tooth by tooth, its wheels give his products, the last from its words; a counter of the kind his notebooks describe sets the bands, and in this model multiplies whole numbers that fit.",
  abstract: "A note about BAB/F/018–020 of the Babbage Papers at the Science Museum: “Multiplication without table”, 11 January 1836, 1028 × 201, a timing chart of six bands that writes the product after each, and “Bolting plates”, a schedule of the same labels. Read as figure wheels that give off to zero and receive tooth for tooth, a step as one cage higher and “Carry” as a warning acted on later, the chart’s marks give four of the five products Babbage wrote, and all five when the last band’s words are run; rules committed before the run, not blind. Read as bolting that chooses the wheel, an axis bolted to platform 5 gives off from its lower wheel and to 6 from its higher, on all 6 scorable cases of sheets held out from the reading; whether an axis gives off at all is not settled by its bolting. A provisional controller, in which the multiplier’s figure is counted down until it “runs up”, as Babbage’s notebook of March 1836 describes for repetition, writes the bolting of each band, which chooses the gearing, which turns the wheels: from the multiplier 201 it regenerates the chart’s bands, the labels on the columns it models, and (with 1028) the products, and it multiplies numbers the chart never held, checked afterwards. It is a computational hypothesis. Which part counted, how the engine knew the multiplier’s length, and the geometry of the gearing are not reconstructed.",
  created: "2026-11-28",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "THE CHART → FIGURE WHEELS → BOLTING CHOOSES THE WHEEL → THE COUNTER → NUMBERS THE CHART NEVER HELD",
  concepts: ["source-authority", "verification", "programming-languages"],
  related: ["N-BABBAGE-SERIES-F", "N-BABBAGE", "N-BABBAGE-CONTROL"],
  media: [],
  body: [
    { kind: "observation", label: "01 / A MULTIPLICATION ON TWO SHEETS", text: "On 11 January 1836 Babbage charted “Mult.n without Table, 1028 × 201” in six bands of sixteen rows. Three groups of columns, Multiplicand, Product and Multiplier, each have an axis (A, B, C) with two figure wheels, N.o 1 and N.o 2. After every band he wrote the product: 000000, 001028, 002056, 020560, 205600, 206628. The multiplier, 201, is never written in the table. The bands carry words: “Give off and retain”, “Add to N.os one”, “Step up from one to two”, “Carry”; under the stepped shafts of the figure wheels, “Zeros” and “Figs”. The last band has its words and no shafts at all.", references: [
      { label: "BAB/F/018, Multiplication without table, sheet 1 of 2 (Science Museum Group)", url: `${SMG}/aa110000502` },
      { label: "BAB/F/019, sheet 2 of 2 (Science Museum Group)", url: `${SMG}/aa110000503` },
      { label: "The transcription of F/018–020", url: `${BLOB}/sources/notes/F018.md` },
    ] },
    { kind: "observation", label: "02 / FIGURE WHEELS, ONE TOOTH AT A TIME", text: "Read the marks as wheels: the wheel marked “Zeros” turns back a tooth in each of nine rows until it stands at zero; the wheel marked “Figs”, and the product’s wheel in an addition, turn forward a tooth for each; a step gives each figure to the cage above, as Babbage’s notebook of December 1835 has it (“Product is now on A 2 but on a cage higher”); and a product wheel passing from 9 to 0 leaves a warning, acted on where the chart writes “Carry”. Nothing adds or multiplies numbers. With the rules committed before the run, the wheels give four of the five products Babbage wrote from the marks alone, and the fifth when the last band’s words are run. Take away any one of three rules and they fail: without the cage higher 2 of 5, without retaining the multiplicand 1 of 5, without carriage 1 of 5. The answers were known when the rules were written; this is not a blind test.", references: [
      { label: "The rules, committed before the run", url: `${BLOB}/docs/f-mill-rules.md` },
      { label: "The run, band by band, with the ablations", url: `${BLOB}/docs/f-mill-f018.md` },
    ] },
    { kind: "observation", label: "03 / THE BOLTING CHOOSES THE WHEEL", text: "On F/018–019 an axis gives off from its N.o 1 whenever its Ver column is bolted to platform 5, and from its N.o 2 when bolted to 6. Committed as a rule and scored on sheets of division, square root and the ordinary cycle held out from the reading, against the “Zeros” and “Figs” a blind reader had transcribed: where the rule names a wheel and the marks show one, 6 cases, it is right 6 times (division’s Axis A, square root’s D-C); on 5 cases seen while searching, 5. Whether an axis gives off at all scored worse, as frozen: the rule that an axis gives off only when its Ver is bolted to 5 or 6 was right 21 times of 29, on the unseen cases. Six of the eight misses were on square root’s D-C, where the reader had written “Figs”, often with “Zeros” in the same cell, and two on F/032. Scored afterwards against giving off alone, on all 34 cases seen and unseen, it was right 28 times. Re-read, the D-C cells are two columns: one wheel, under “Figs”, has a shaft pointing down; the other stands at “Zeros” (or “0”) with no shaft. Read so, no wheel there gives off to zero (what the stepped wheel does is not settled), and the rule is right 33 times of 34, the one miss left F/032 band 3. That is a redefinition and a re-reading made after scoring; the frozen 21 of 29 stands. The rule for which way a step goes was not tested by any held-out band.", references: [
      { label: "The rules, committed before the test", url: `${BLOB}/docs/f-engage-rules.md` },
      { label: "The result, every case", url: `${BLOB}/docs/f-engage-result.md` },
      { label: "The square-root cells re-read", url: `${BLOB}/sources/notes/F027-F029-dc-wheels.md` },
    ] },
    { kind: "observation", label: "04 / THE MULTIPLIER SETS THE BANDS", text: "Nothing on the chart counts the additions. Babbage’s notebooks from the month before and the months after describe how a count could be kept: on 5 December 1835, in a cycle for multiplication by table, “Step up multiplier which reduces its first figure to zero and sets lifters”; on 7 March 1836, a count “put on an axis having a carriage”, “a register axis subtr.g unity previous each operation”, and “a running up will take place at end and thus the op.n be suspended”; four days later, on one page, he writes “R” after exactly those additions and subtractions whose result passes through 0000 or 9999. A controller built that way gives the multiplier’s top figure, as it steps out of its axis, onto a counter; turns the counter back a tooth before each addition; and when it runs up, steps. It writes each band’s bolting, the bolting chooses the gearing, the gearing turns the wheels. From the multiplier 201 it gives the chart’s six bands, the labels Babbage wrote on the columns it models in all six, and the six products. It was written knowing the chart.", references: [
      { label: "The controller, and three claims kept apart", url: `${BLOB}/docs/f-control-result.md` },
      { label: "Counting and running up, February–March 1836", url: `${BLOB}/sources/notes/counting-running-up-1836.md` },
    ] },
    { kind: "observation", label: "05 / A SCHEDULE THAT REPEATS ITSELF", text: "“Bolting plates” (F/020) lists the same labels as a schedule, with no numbers: a step, six additions, a step, three additions, a step, an addition. Run on a multiplier chosen to give that pattern (631), the controller agrees with eleven of its thirteen operations. The two it does not are in its third block, which writes the product’s and multiplier’s step and the addition after it entry for entry as the second block does, “Step up from one to two” again, where a continuous run would step from two to one. Run as one sequence, F/020’s labels contradict themselves five times: four in those lines, and once in the multiplicand, where ap is bolted to 4 again without being unbolted. Otherwise the multiplicand labels run on consistently through all three blocks. A pattern restated, a slip in copying, or an omitted transition: the sheet does not say which.", references: [
      { label: "F/020 as one run: every contradiction", url: `${BLOB}/docs/f020-schedule.md` },
      { label: "BAB/F/020, Bolting plates to multiply without table (Science Museum Group)", url: `${SMG}/aa110000504` },
    ] },
    { kind: "observation", label: "06 / NUMBERS THE CHART NEVER HELD", text: "Given numbers the chart never held, the controller multiplies them, and every band is checked, not only the answer: each addition adds the multiplicand, each later step multiplies by ten, the product before each step is the multiplicand times the multiplier’s figures used so far, the multiplicand is kept. Every multiplicand to 999 against every multiplier of one or two figures, 110,000 runs, and 2,000 random pairs of up to twenty figures: no failure. Broken on purpose, without carriage or without the cage higher, the same checks fail. And a Lean model of it is proved correct for every pair of whole numbers that fits the wheels: giving off and retaining keeps the number, a give-off with carriage adds exactly, a cage higher multiplies by ten, a counter set to d gives d additions, and the controller always ends with the product, in as many bands as the multiplier’s figures plus their sum. The model takes the rows cage by cage rather than in the program’s order, and names the wheels directly rather than through the bolting. That it matches the Python is argued, not proved, and no run compares the two. Ordinary arithmetic is used only to check, after each run.", references: [
      { label: "The checks", url: `${BLOB}/docs/f-control-tests.md` },
      { label: "The controller (scripts/f_control.py)", url: `${BLOB}/scripts/f_control.py` },
      { label: "The proof (formal/Babbage/Mill.lean)", url: `${BLOB}/formal/Babbage/Mill.lean` },
    ] },
    { kind: "observation", label: "07 / WHAT IS NOT RECONSTRUCTED", text: "Which part of the engine counted. R2, the multiplier column bolted exactly when the multiplier steps, does not fit this controller’s counter: it never moves in an addition, where that counter is turned back; and on the table-multiplication sheet of 5 January (F/013) the ′R column is marked “Gears with N.o 2” and “Gears with N.o 1”, and a note added on 6 February 1836 says “R & R1 gear with N.o 1 & 2 of A only and R2 R3 are wanted for the other operation”. There, R-wheels are gearing between figure wheels. That argues against R2 as this counter, not against every counting role. How the engine knew how many figures the multiplier had: the digit-counting apparatus of February and March 1836 is not rebuilt, and the controller is told. How a running up suspends an operation: his notebook uses it to end an operation, to choose the multiplier and to choose a cycle, but no page read says how. How a lift of .4 rather than .2 puts one wheel rather than the other into gear. The bolting of the pinions and carriage parts that turn the wheels. And whether the product’s receiving wheel is chosen by bolting ′p′p or ′P, which is fitted on F/018–019 and F/020." },
    { kind: "connection", text: "Every rule, run, check and miss is in the repository.", links: [
      { href: `${BLOB}/docs/f-mill-f018.md`, label: "The wheels on F/018–019" },
      { href: `${BLOB}/docs/f-engage-result.md`, label: "Bolting and gearing on the held-out sheets" },
      { href: `${BLOB}/docs/f-control-result.md`, label: "The controller" },
      { href: "/notebook/babbages-1836-mechanical-notation-testing-the-meaning-of-persistent-connections", label: "The earlier note: what B and U do, tested on held-out sheets" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "That Babbage’s engine of January 1836 multiplied this way. The controller multiplies correctly; that is a property of the controller. Its counter, and the bolting it writes, are this project’s, built from his sheets and from notebooks dated before and after this one.",
      "Which part counted, or how. R2 is not identified as the counter.",
      "The physical gearing. The rule that platform 5 or 6 chooses the wheel is a correlation between labels and marks on a few sheets, not a mechanism.",
      "That the transcriptions are final. They are readings by a coding agent (an AI model) from the Science Museum Group’s images; no person has verified them against the images or the originals.",
    ], principle: "Let the mechanism compute; check the answer only afterwards." },
    { kind: "question", text: "Could the January 1836 mill have chosen its own additions, and with which part?", status: "OPEN", detail: "Open here: the digit-counting apparatus; how a running up gives notice; which column, if any, is the counter; the gearing geometry; F/020’s third block." },
  ],
  sources: [
    { title: "Babbage Papers, BAB/F/018–020: Multiplication without table, 11 January 1836, and Bolting plates, Science Museum Group", url: `${SMG}/aa110000502`, note: "Read from the Science Museum Group’s images at full resolution: F/018 (aa110000502), F/019 (aa110000503), F/020 (aa110000504). The image in this note is from F/018." },
    { title: "Babbage Papers, Scribbling Book Vol. II (BAB/S/1/02, 1835–1837), Science Museum Group", url: `${SMG}/aa110001323`, note: "p. 24 (5 Dec 1835), p. 42 (21–23 Dec 1835), p. 68 (about 18–20 Feb 1836), p. 84 (7 March 1836), p. 88 (11 March 1836); also pp. 92, 94. Read in sources/notes/bolting-plates-sources.md, repetition-count-1836-1842.md and counting-running-up-1836.md." },
    { title: "Babbage Papers, BAB/F/021–032: division, square root and the ordinary cycle, January 1836, Science Museum Group", url: `${SMG}/aa110000505`, note: "The held-out sheets of the engagement test; the link is to F/021, sheet 1 of 4 of division." },
    { title: "C. Hay, analytical-engine (GitHub)", url: REPO, note: "The rules, runs, controller, checks and results." },
  ],
};
