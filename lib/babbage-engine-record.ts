import type { PublicationRecord } from "./types.ts";
import { REPO, BLOB, PIN } from "./babbage-engine.ts";

/** The entry to the Analytical Engine collection: the dated designs of
 * 1834–1843, what each note found, and the four kinds of claim kept apart.
 * It reports the notes' results and adds none of its own. Manuscript
 * readings are an AI agent's. */
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";

export const babbageEngineRecord: PublicationRecord = {
  id: "N-BABBAGE-ENGINE",
  slug: "the-evolution-of-programmable-computation-babbages-analytical-engine-1834-1843",
  kind: "notebook",
  title: "The Evolution of Programmable Computation: Babbage’s Analytical Engine, 1834–1843",
  dek: "Between 1834 and 1843 Babbage kept changing how his Analytical Engine would be told what to do: a drum that ran one fixed cycle, cards that replaced it, and at last a result that chooses the course. Eight notes rebuild those designs from his pages, run them, and ask what each could compute. What the pages say, what was rebuilt, what was proved and what is open are kept apart; the manuscript readings are an AI agent’s, and no priority is claimed.",
  abstract: "The entry to a collection of notes on Charles Babbage’s Analytical Engine. It sets the engine’s dated designs from 1834 to 1843 on one timeline: the great drum of July 1835, the store and mill drums of February 1836, the repeated operation of March 1836, the cards proposed on 30 June 1836, the card sets of July 1836, the programs of August 1837, the combinatorial cards of December 1837, and the conditional course of the 1842–43 accounts; and the mill’s multiplication, division and square root of January 1836. For each it shows the page, the model built from it, what is proved about the model in Lean and on what assumptions, and what is still open. It keeps four kinds of claim apart: the historical record, as read by an AI agent from the Science Museum Group’s scans; this project’s computational reconstructions; mathematics about idealised models, for which no priority is claimed; and open questions. It adds no result of its own.",
  created: "2026-11-29",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "THE DRUM → THE MILL → THE CARDS → THE PROGRAMS → THE CONDITIONAL → WHAT EACH COULD COMPUTE → WHAT IS OPEN",
  concepts: ["source-authority", "verification", "programming-languages"],
  related: ["N-BABBAGE-DRUMS", "N-BABBAGE-CONTROL", "N-BABBAGE-NOTE-G", "N-BABBAGE-ARITHMETIC", "N-BABBAGE-MILL", "N-BABBAGE-SERIES-F", "N-BABBAGE-201", "N-BABBAGE"],
  media: [],
  share: {
    x: "Babbage’s Analytical Engine, 1834–1843, on one timeline: a drum, then cards, a mill that divides by running up, two of the earliest programs, a result that chooses. What the pages say, what was rebuilt, what was proved about the models, what is open — kept apart.",
    xReply: "Eight notes, the models to run and the proofs to check →",
  },
  body: [
    { kind: "observation", label: "01 / NINE YEARS, ONE MACHINE", text: "Before Charles Babbage turned to punched cards, he planned to order his Analytical Engine with a drum.\n\nThe drum stepped on once for each operation. After the last, in his words, it “backs and recommences”: round the same cycle again.\n\nOver the next few years he kept changing how the engine would be ordered. Drums gave way to punched cards, borrowed from Jacquard’s loom, and the cards could be sent back to run again, a counted number of times. In the published accounts of 1842–43, a result of the mill chooses which cards come next.\n\nAlongside, he was working out the mill, the engine’s arithmetic unit. In January 1836 he charted a multiplication, a division and a square root, band by band.\n\nThe engine was never built. But many of its pages survive.\n\nWhat happens if we rebuild those designs in software and run them? Each note here takes one stretch of that history, rebuilds it from the pages, and asks what it could compute.", references: [
      { label: "The drums and cards, date by date (§5b)", url: `${BLOB}/docs/super-barrels.md` },
      { label: "The history sheets and the mill, against the programs", url: `${BLOB}/docs/chronology.md` },
    ] },
    { kind: "observation", label: "02 / FOUR KINDS OF CLAIM", text: "Every statement here is one of four kinds, and each is marked.\n\nThe historical record: what Babbage’s pages and the historians say. Every manuscript reading is an AI agent’s, from the Science Museum Group’s scans.\n\nReconstruction: machines built from those pages and run against them, with their choices said where no page makes them.\n\nMathematics about the models: theorems in Lean 4, a language in which a computer checks every step of a proof. Each has its assumptions — unbounded numbers and store for the control results, within capacity for the mill. The techniques are standard; for most results their application here was not found elsewhere, and some is credited (Rojas for universality from a conditional backing; earlier runs of Note G). No priority is claimed.\n\nOpen: what the sources do not settle.", references: [
      { label: "Prior work, and what is not claimed", url: `${BLOB}/docs/priority-register.md` },
    ] },
    { kind: "observation", label: "03 / WHAT ORDERED THE ENGINE", text: "What decided which operation came next?\n\nOn the pages read, the drums of 1835–36 and the first cards of mid-1836 run one fixed cycle and start again. In models built from those pages, they order exactly the same programs.\n\nNo drum was found to respond to a result. Inside an operation it was different: by November–December 1835 the mill’s barrels, which ran the steps of each operation, repeated a subtraction in division until the wheels ran up. But the order of operations was fixed.\n\nRun for a fixed number of passes, the card sets of July 1836 make a program shorter without adding power. December 1837 adds a counted return to the first card, after which, in the model, a deck halts by passing its last card. The accounts of 1842–43 add a result that chooses the course.\n\nWhat each step adds depends on readings the pages leave open: where the count of March 1836 comes from, and how a run ends.", references: [
      { label: "The drums: sources, readings, model", url: `${BLOB}/docs/super-barrels.md` },
      { label: "The dated card configurations", url: `${BLOB}/docs/expressiveness.md` },
    ] },
    { kind: "observation", label: "04 / THE MILL", text: "In one week of January 1836 Babbage charted, band by band and without tables, how the mill would multiply, divide and take a square root.\n\nCould machinery regenerate those charts? Modelled as figure wheels turned one tooth at a time, the same few basic moves reproduce the states he wrote down, as the counts above show.\n\nLean proves models of the controllers correct, and that they finish. For division and the square root, the proof relies on H-OD, a rule this project proposes for telling an overshoot before the borrows are made. No source supports it as Babbage’s mechanism.\n\nThe same charts carry B and U labels. Read as bolting a part in place until it is unbolted, they predicted sheets held back for the test.\n\nOne curiosity: he multiplied by 201, divided to a quotient of 201, and took a square root that comes out at 201. Whether he chose them as tests is open.", references: [
      { label: "The arithmetic milestone", url: `${BLOB}/docs/arithmetic-milestone.md` },
    ] },
    { kind: "observation", label: "05 / HOW POWERFUL WAS EACH DESIGN?", text: "“Was it universal?” is not one question.\n\nFor each dated design the answer depends on three things. How does a run end: by passing the last card, at a trap, or never? Where do repetition counts come from: a number card, or the store, where numbers are kept? And where does the input stand: in the store, on the counting wheels, or both?\n\nTake counts from the store, read a failed operation as the end (Model D, which no page states), and allow unbounded numbers and store. Then, citing Minsky’s theorem that counter machines are universal (idealised machines that only count up, count down and test for zero), the March 1836 drum is already general.\n\nUnder other assumptions the answer changes. Halting normally with counts from number cards, December 1837 stays below towers of powers of fixed height. With the input in the store alone, it cannot compute 2ⁿ.\n\nThe ladder above sets the designs side by side, with the assumptions each needs.", references: [
      { label: "Where the input stands (§3.6.1)", url: `${BLOB}/docs/card-sets-1836.md` },
      { label: "The closing record of the drum phase", url: `${BLOB}/docs/pre-punched-card-milestone.md` },
    ] },
    { kind: "observation", label: "06 / RUN IT, CHECK IT", text: "Everything here can be run or checked.\n\nThe Rust machines in the repository run every dated configuration and every deck. The notes replay their traces and let you change the assumptions.\n\nEvery theorem named is in Lean 4 core, with nothing left unproved and no added axiom (no sorry or admit). The project’s automated checks print the axioms the main theorems rely on: propext and Quot.sound, and for some Classical.choice.\n\nSome links are tested rather than proved. The Lean model of the Sketch Books’ control and the Rust machine agree on thousands of decks, which is a test, not a proof. The mill’s Lean and Python controllers are matched by argument only. No Lean model is proved equal to any program.", references: [
      { label: "The repository", url: REPO },
      { label: "The Lean proofs", url: `${BLOB}/formal/Babbage` },
    ] },
    { kind: "evidence", items: [
      { label: "The January 1836 charts regenerated by figure-wheel models", status: "SUPPORTED", detail: "5 of 5 products, 11 of 11 division and 11 of 11 root states; correctness proved for the models, division and root given H-OD. Not established as Babbage’s mechanism." },
      { label: "Drums and first cards order the same programs", status: "SUPPORTED", detail: "trace_equiv, for models built from the pages read; a consequence of that reading, not an independent historical finding." },
      { label: "The March 1836 drums simulate any counter machine", status: "PARTIALLY SUPPORTED", detail: "Proved under four conditions: counts read from the store, Model D (a project assumption no page states), unbounded numbers and store, and Minsky’s theorem (cited). With counts from number cards, open. Not a claim that Babbage designed a universal computer." },
      { label: "The July 1836 card sets add no power", status: "SUPPORTED", detail: "unroll_equiv: every run of a fixed number of passes (when a run ends is a modelling choice) unrolls to a straight deck. The lever separates only with the whole store as the input." },
      { label: "Where the input stands changes what December 1837 can compute", status: "SUPPORTED", detail: "With n in v0 and on the wheels, and normal halting: with counts from number cards, December 1837 gives 2ⁿ and no fixed July 1836 schedule does (sep_numcards); with counts from the store, 2↑↑n, and no straight deck or fixed run of the sets does (sep_store; the lever not covered). With n in the store alone and counts from number cards, not 2ⁿ (no_two_pow_1837_empty)." },
    ] },
    { kind: "connection", text: "The notes, the repository, and the sources.", links: [
      { href: REPO, label: "Source: the machines, the decks, the Lean proofs" },
      { href: `${BLOB}/docs/chronology.md`, label: "The chronology" },
      { href: `${BLOB}/docs/priority-register.md`, label: "Prior work, and what is not claimed" },
      { href: "/demos/babbage", label: "The Analytical Engine playground" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "That Babbage designed, or saw, a universal computer at any date. Every general result here — March 1836, December 1837, May 1838 and 1842–43 — is about an idealised model under readings or assumptions the pages do not settle.",
      "That any model is how the engine worked. The models regenerate what the sheets show; the mechanisms behind several steps — how the mill knew of an overshoot, which part counted — are not reconstructed.",
      "Historical priority, for Babbage or for this project. The mathematics is standard; for most results its application here was not found elsewhere, which does not mean it does not exist, and some is credited: universality from a conditional backing is Rojas’s, and Note G has been run before.",
      "That the readings are final. They are an AI agent’s, from the Science Museum Group’s scans.",
    ], principle: "Say which page, which reading, and which assumption. The answer changes with each." },
    { kind: "question", text: "Which of the open readings — the count of 7 March 1836, the ending of a run, the July 1836 mechanism — did Babbage intend?", status: "OPEN", detail: "Each changes what a dated design could compute. The pages read do not settle them." },
  ],
  sources: [
    { title: "C. Babbage, Scribbling Books Vol. II (BAB/S/1/02) and Vol. XIII (BAB/S/1/13), and Sketch Book Vol. III (BAB/S/1/03), the Babbage Papers, Science Museum Group", url: `${SMG}/aa110001323`, note: "Read by an AI agent from the Museum’s scans." },
    { title: "C. Babbage, notations BAB/F/013–033 (January–March 1836) and BAB/F/061x–064x (July 1836), the Babbage Papers, Science Museum Group", url: `${SMG}/aa110000505`, note: "The link is to F/021, the first sheet of the division of 13 January 1836." },
    { title: "C. Babbage, programs BAB/L/001 (4–5 August 1837), the Babbage Papers, Science Museum Group", url: `${SMG}/aa110000065` },
    { title: "L. F. Menabrea, “Sketch of the Analytical Engine”, translated with notes by A. A. Lovelace, Scientific Memoirs 3, 1843, pp 666–731" },
    { title: "A. G. Bromley, “Charles Babbage’s Analytical Engine, 1838”, Annals of the History of Computing 4(3), 1982, pp 196–217; and “Difference and Analytical Engines”, in W. Aspray (ed.), Computing Before Computers, 1990" },
    { title: "R. Rojas, “Die Computerprogramme von C. Babbage”, Informatik-Spektrum 40(3), 2017, pp 284–290; and “The first computer program”, arXiv:2303.13740, 2023", url: "https://arxiv.org/abs/2303.13740" },
    { title: "R. Rojas, “Unconventional Universal Computation in Babbage’s Analytical Engine”, arXiv:2408.03334, 2024", url: "https://arxiv.org/abs/2408.03334", note: "Universality given a conditional backing." },
    { title: "R. Rojas, “How to Make Zuse’s Z3 a Universal Computer”, IEEE Annals of the History of Computing 20(3), 1998, pp 51–54", url: "https://doi.org/10.1109/85.707574", note: "The trap technique applied here under Model D." },
    { title: "M. L. Minsky, Computation: Finite and Infinite Machines, Prentice-Hall, 1967", note: "Counter machines are universal. Cited, not formalised." },
    { title: `chrishayuk/analytical-engine, commit ${PIN}`, url: `${REPO}/tree/${PIN}` },
  ],
};
