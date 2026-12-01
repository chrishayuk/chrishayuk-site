import type { PublicationRecord } from "./types.ts";

/** A note about Babbage's mechanical notation of January 1836 (Series F of the
 * Babbage Papers): what his B and U labels do, tested by predictions frozen
 * before the motion marks of held-out sheets were read. Every number is from
 * the linked repository, as of commit fa29a6a; each document is linked. */
const REPO = "https://github.com/chrishayuk/analytical-engine";
const BLOB = `${REPO}/blob/fa29a6a`;
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";

export const babbageSeriesFRecord: PublicationRecord = {
  id: "N-BABBAGE-SERIES-F",
  slug: "babbages-1836-mechanical-notation-testing-the-meaning-of-persistent-connections",
  kind: "notebook",
  title: "Babbage’s 1836 Mechanical Notation: Testing the Meaning of Persistent Connections",
  dek: "In January 1836 Babbage charted, row by row, how the parts of his engine moved. Read as connections to travelling platforms that last until released, his B and U labels predicted motion marks that had not yet been read, across division and square root.",
  abstract: "A note about Series F of the Babbage Papers at the Science Museum: the mechanical notation of January 1836, timing charts in which each column is a part of the engine and each row a moment of its cycle. Many columns carry labels, “B 3”, “U 5”, at the head of a band of rows. Read here, as a hypothesis, as a part being bolted to travelling platform 3, or unbolted from platform 5: the platforms are in Babbage’s notebooks of 1835, and he writes “Lock … to Pl. 4” in December 1835. Built from the multiplication sheets, the reading was tested twice on sheets held out from it, with rules and predictions committed before the motion marks were read by a reader not shown them: a coding agent (an AI model), which had the list of labels to find the columns. No person has verified its readings. In the second test, on four sheets of division without a table, four of square root, the ordinary cycle and the notation of carriage, a fresh “B k” moved its part 173 times out of 173, the way F/013’s table gives for platform k 168 times. Parts attached by an earlier B, with no label of their own, moved 37 times out of 43 (37 of 47 if the cells of bands where the paper ends inside the first row are counted as not moving, which adds four such parts), every time the right way; a reading in which only a fresh label moves a part gets 6 (or 10). No part moved in a band where it had been released: 198 cases (251 counting those cells, which add 53). The failures are reported as fully: parts with a bare “B” move, by amounts outside the table; parts with no label yet on their sheet move; and on the carriage sheet three mid-band “B 7”s go the other way from the table. A simulator, written after the scoring, executes the labels as state, band by band, and marks what the tests do not settle as unresolved or unverified. What the motions do to numbers is not reconstructed.",
  created: "2026-11-28",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "THE CHARTS → B AND U → PLATFORMS → FROZEN PREDICTIONS → HELD-OUT SHEETS → SIMULATOR",
  concepts: ["source-authority", "verification", "programming-languages"],
  related: ["N-BABBAGE", "N-BABBAGE-CONTROL", "N-BABBAGE-NOTE-G"],
  media: [],
  body: [
    { kind: "observation", label: "01 / A CHART OF EVERY MOVING PART", text: "In January 1836 Babbage drew, for one operation after another, a chart of the engine’s motions. Each column is a part; the rows are read as moments of its cycle. Many columns carry a label at the head of a band: “B 5”, “U 3”, “U 7 B 4”. Babbage does not say what B and U mean on these sheets. This note tests one reading of what they do.", references: [
      { label: "BAB/F/021, Division without table, sheet 1 of 4, January 1836 (Science Museum Group)", url: `${SMG}/aa110000505` },
      { label: "The glossary of the notation, with confidence levels", url: `${BLOB}/docs/f-glossary.md` },
    ] },
    { kind: "observation", label: "02 / BOLTED TO A TRAVELLING PLATFORM", text: "The reading tested here: “B k” bolts the part to travelling platform k, and “U k” unbolts it; while bolted, the part moves as its platform moves. The platforms are in Babbage’s notebooks of 1835, where parts are locked to them by number, and the multiplication sheet of 5 January 1836 heads twelve of them with signed figures: platform 3 +1.1, platform 7 −.2. The expansion of B and U is not written anywhere read here; the reading is of what the labels do.", references: [
      { label: "The audit of B and U, and the archive read for it", url: `${BLOB}/docs/f-bu-audit.md` },
      { label: "Travelling platforms, 1835–1836: the sources", url: `${BLOB}/sources/notes/platforms-1835-1836.md` },
      { label: "“Lock … to Pl. 4”: Scribbling Book Vol. II p. 42, December 1835", url: `${BLOB}/sources/notes/bolting-plates-sources.md` },
    ] },
    { kind: "observation", label: "03 / TWO TESTS ON HELD-OUT SHEETS", text: "The reading was built from the multiplication sheets, then tested twice on sheets it had not seen. Each time, a program turned the sheets’ labels into predictions, and rules and predictions were committed before the arrows were read, by a reader shown neither, though given the list of labels to find the columns. The first test’s fixed rule for when a part returns failed, and was dropped. The second, on ten sheets of four kinds, added a rule that a bolt lasts until a U.", references: [
      { label: "The rules of the second test, frozen", url: `${BLOB}/docs/predictions/held-out-2-rules.md` },
      { label: "Its scoring protocol, frozen", url: `${BLOB}/docs/predictions/held-out-2-protocol.md` },
      { label: "The first test’s result", url: `${BLOB}/docs/predictions/f015-f016-result.md` },
    ] },
    { kind: "observation", label: "04 / A FRESH B MOVES ITS PART", text: "Across division without a table, square root, the ordinary cycle and carriage, a part with a fresh “B k” moved in the band’s first row 173 times out of 173, the way F/013’s table gives platform k 168 times. A part carrying a U and no B did not move: 123 out of 123." },
    { kind: "observation", label: "05 / AND IT STAYS BOLTED", text: "The case that tells the readings apart is a part with no label in a band, bolted by a B in an earlier band and not unbolted since. If a label is a single instruction, it should stay still. If a bolt persists, it should move with its platform again. It moved 37 times out of 43 (37 of 47 if cells at the paper’s edge are counted as not moving), every time the way F/013’s table gives the platform bolted earlier.", references: [
      { label: "The result of the second test, every miss listed", url: `${BLOB}/docs/predictions/held-out-2-result.md` },
      { label: "The scores, as the scorer wrote them", url: `${BLOB}/docs/predictions/held-out-2-scores.md` },
    ] },
    { kind: "observation", label: "06 / WHAT FAILED", text: "Not everything fits. Every part with a bare “B”, no number, moved, mostly by lifts that are not among the twelve platforms. Parts with no label and no earlier B moved 102 times, so the sheets are not self-contained. On the carriage sheet, three mid-band “B 7”s go the other way from the table. And when a part returns could not be tested." },
    { kind: "observation", label: "07 / A SIMULATOR OF THE LABELS", text: "The labels are executed as state, band by band: parts, numbered platforms, an unknown resource for each bare B, and bolts that persist until a U. Written after the scoring, the simulator marks what the tests support as supported, and leaves what they do not settle unknown rather than filled in. Step through any held-out sheet and see each simulated motion beside what the reader transcribed.", references: [
      { label: "The simulator (scripts/f_sim.py)", url: `${BLOB}/scripts/f_sim.py` },
      { label: "Its model, entity by entity", url: `${BLOB}/docs/f-mech-model.md` },
    ] },
    { kind: "observation", label: "08 / HOW IT WAS CHECKED", text: "The rules (dc3bf1d), the protocol (1833752) and both versions of the predictions (64ca93e, 1732e2f) are in the repository’s history before the transcription (cdb7aac). The transcription is of full-resolution photographs of the sheets, every column of every band, by one reader, a coding agent (an AI model), shown neither rules nor predictions; it had the list of labels, to find the columns, and while it worked its notes on the first sheet were looked at. No person has verified the readings, and the reader is not independent of the project: the strength of the test rests on its having been shown neither the rules nor the predictions. Cropped and unreadable cells are counted and not scored. Some scoring choices were made after the transcription was seen, among them two column names, where the carriage sheet’s mid-band arrows are read, its band-closing labels left unscored, which columns count as parts, and reporting four cells at the paper’s edge both ways; they are listed in the result. An independent review of the scorer reproduced every count, and found that its first comparison of the models did not score exactly what the frozen predictions said; it was rescored as frozen, the open conventions are reported both ways, and the first figures stay in the history." },
    { kind: "connection", text: "Every prediction, every mark read, and every miss is in the repository.", links: [
      { href: `${BLOB}/docs/predictions/held-out-2-result.md`, label: "The second held-out result" },
      { href: `${BLOB}/sources/notes/F021-F033-arrows.md`, label: "The blind transcription, column by column" },
      { href: `${BLOB}/docs/predictions/held-out-2-predictions-v2.md`, label: "The frozen predictions (v2; v1 beside it)" },
      { href: `${SMG}/aa110000497`, label: "BAB/F/013, Table multiplication, 5 January 1836 (Science Museum Group)" },
      { href: "/notebook/where-babbages-1836-count-comes-from-decides-what-his-engine-could-compute", label: "The earlier note: what the Sketch Books’ control could compute" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "What B and U stand for. “Bolt” and “unbolt” is a reading supported by what the labels do and by the platforms of 1835; the words are not written on the sheets read here.",
      "That the engine computes anything in these charts. No motion here has been turned into a digit; the arithmetic is not reconstructed.",
      "When a part returns. The rule that it returns with its platform could not be tested: no held-out sheet numbers its platform columns.",
      "What a bare B attaches to, what moves the unlabelled parts, or how the carriage sheet’s parts are driven. They are left unknown.",
      "That the transcriptions are final. They are one reading, by a coding agent (an AI model), from photographs; no person has verified them against the photographs or the originals. Nor is it claimed that nobody has read these charts this way before.",
    ], principle: "Freeze the prediction, then read the sheet." },
    { kind: "question", text: "If Babbage’s timing charts describe which parts are connected to which motions, and for how long, can the arithmetic be recovered by running them?", status: "OPEN", detail: "Open here: the return-with-platform rule, on a sheet that numbers its platforms; what a bare B attaches to; the carriage sheet’s own motions; the Lock columns; and what the motions do to the figure wheels." },
  ],
  sources: [
    { title: "Babbage Papers, Series F: mechanical notations, BAB/F/013–033 (January–March 1836), Science Museum Group", url: `${SMG}/aa110000505`, note: "Read from the Science Museum Group’s photographs, at full resolution. BAB/F/013 (aa110000497), F/021 (aa110000505), F/026 (aa110000510)." },
    { title: "Babbage Papers, Scribbling Book Vol. II (BAB/S/1/02, 1835–1837), Science Museum Group", url: `${SMG}/aa110001323`, note: "Travelling platforms from 30 Nov 1835; “Lock … to Pl. 4”, p. 42, December 1835. Read in sources/notes/bolting-plates-sources.md §3.7." },
    { title: "Babbage Papers, BAB/A/029, Method of bolting to platforms for vertical motion of axes, 4 February 1836, Science Museum Group", url: `${SMG}/aa110000163`, note: "The title, read at full resolution; the whole sheet has not been read at full resolution. Read in sources/notes/bolting-plates-sources.md §4.1." },
    { title: "Babbage Papers, Scribbling Book Vol. XIII (BAB/S/1/13), Science Museum Group", url: `${SMG}/aa110069630`, note: "The history of the engine, written from May 1836: locking axes to travelling platforms, 1835. Read in sources/notes/platforms-1835-1836.md." },
    { title: "C. Hay, analytical-engine (GitHub), commit fa29a6a", url: REPO, note: "The predictions, transcriptions, scorer, results and simulator." },
  ],
};
