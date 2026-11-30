import type { PublicationRecord } from "./types.ts";

/** A note about the drums that ordered Babbage's engine in 1835–1836, their
 * replacement by cards in mid-1836, and the card sets and lever of July 1836:
 * what the sources state, the dated models built on them, and what is proved
 * about those models. The conditional universality theorem (`drum_trap_iff`)
 * is stated with its assumptions wherever it is summarised. Every result named
 * is a theorem of formal/ in the linked repository (Lean 4), a deck run in its
 * tests, or an argument in its docs, as of the commit in BLOB. The manuscript
 * readings are an AI agent's, unchecked by a person. */
const REPO = "https://github.com/chrishayuk/analytical-engine";
const BLOB = `${REPO}/blob/aec7f6c`;
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";
const VOL2 = `${SMG}/aa110001323`;
const VOL13 = `${SMG}/aa110069630`;

export const babbageDrumsRecord: PublicationRecord = {
  id: "N-BABBAGE-DRUMS",
  slug: "before-the-punched-card-how-powerful-was-babbages-engine",
  kind: "notebook",
  title: "Before the Punched Card: How Powerful Was Babbage’s Engine?",
  dek: "Before cards, Babbage’s engine was to be ordered by drums that ran a fixed cycle and recommenced. Proved in Lean for an idealised model with unbounded numbers and store: the March 1836 drums simulate any counter machine if repetition counts are read from the store (one ambiguous reading of 7 March 1836) and a failed operation ends the run (Model D, which no page states); universal by Minsky’s theorem (cited). Not a claim that Babbage designed a universal computer.",
  abstract: "A note about the drums that were to order Charles Babbage’s Analytical Engine in 1835 and 1836, before he proposed Jacquard’s cards on 30 June 1836, and about the card sets and the lever he worked out a month later. The pages read give the great drum of 1835 a fixed cycle that “backs and recommences”; nothing in the pages of February to June 1836 changes it for the store and mill drums; and the first cards run that cycle again. In models built only from those pages, drums and first cards order the same programs, a theorem in Lean that follows from the reading. A sizing of June 1836 shows a long formula needing 800 inches of studs, and what is read, in low-legibility lines a person should check, as Babbage’s own answer to it: a spiral. The July 1836 sets shorten a program without adding power; the lever, read one way, makes an address depend on the pass, and is shown separated only when the whole store is the input; for fixed-column inputs none is shown. December 1837 outgrows every July 1836 schedule run for a number of passes fixed by the deck, with normal halting, but this is proved only with the input on the wheels; with empty wheels these bounds do not separate. The central result is conditional, and about an idealised model with unbounded numbers and store: with repetition counts read from the store (one historically ambiguous reading of a page of 7 March 1836, rule 3a), a failed operation read as the end of the run (Model D, a project assumption no page states), and, for universality, Minsky’s theorem (cited), a drum of March 1836 is ended by a trap exactly when a given counter machine halts, with its counters in the store (drum_trap_iff). It is a theorem about an idealised reconstruction, not a claim that Babbage designed or saw a universal computer in March 1836. The manuscript readings are an AI agent’s, unchecked by a person.",
  created: "2026-11-29",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "THE GREAT DRUM → STORE AND MILL DRUMS → 800 INCHES → CARDS → JULY 1836 → DATED MODELS → LEAN → WHAT IT DOES NOT SHOW",
  concepts: ["source-authority", "verification", "programming-languages"],
  related: ["N-BABBAGE-CONTROL", "N-BABBAGE-NOTE-G", "N-BABBAGE", "N-BABBAGE-ARITHMETIC"],
  media: [],
  share: {
    x: "Before cards, Babbage’s engine was to be ordered by drums. In Lean, idealised model, unbounded store: they simulate any counter machine if counts come from the store and a failed step ends the run (Model D, no page says so). Universal via Minsky. Not a claim he designed one.",
    xReply: "The drums, the cards of July 1836, the proofs and their assumptions, with the runs to step through →",
  },
  body: [
    { kind: "observation", label: "01 / THE GREAT DRUM, 1835", text: "Before the cards there was a drum. On 24 July 1835 Babbage wrote how it moved: “Each operation at its end tells the G.t Drum to move”, and “After all op.ns are done G.t Drum backs and recommences”. The pages read give a fixed sequence of steps set by hand, one step per operation, and after the last a return to the first. They give no repetition of part of the sequence, no counted repetition, and no choice made by a result at the drum: not found, which is not the same as absent.", references: [
      { label: "Scribbling Book Vol. XIII, Science Museum Group", url: VOL13 },
      { label: "The first survey of the drums", url: `${BLOB}/sources/notes/super-barrels-1834-1836.md` },
      { label: "What the sources say, finding by finding", url: `${BLOB}/docs/super-barrels.md` },
    ] },
    { kind: "observation", label: "02 / STORE AND MILL DRUMS, FEBRUARY – JUNE 1836", text: "On 16 February 1836 Babbage gave up the great central drum for “small drums governed by one great wheel”; by 23 May, store drums that give off and receive, and mill drums that “always indicate operations”. Nothing in these pages changes what the drums order. Results already steer the mill’s barrels inside an operation, by November–December 1835; from 7 March 1836 a drum step can call an operation repeated “a given ⟨variable⟩ number” of times, without saying where the number comes from. No general arrangement read shows a drum, which is weak evidence.", references: [
      { label: "Scribbling Book Vol. II, Science Museum Group", url: VOL2 },
      { label: "The second survey (Vol II pp 64–67, 120–121, 146–148)", url: `${BLOB}/sources/notes/super-barrels-2-1835-1836.md` },
      { label: "The third survey (Vol II pp 68–145)", url: `${BLOB}/sources/notes/super-barrels-3-1836.md` },
      { label: "The general arrangements, July 1835 – March 1836", url: `${BLOB}/sources/notes/general-arrangements-drums-1835-1836.md` },
    ] },
    { kind: "observation", label: "03 / 800 INCHES OF STUDS", text: "In June 1836, three to four weeks before the cards, Babbage sized the store drums: one inch a stud, 200 operations on each of four variables, 800 inches of studs, a circle about 255 inches across. On a low-legibility reading he winds it as a spiral of 64 turns on drums 4 inches across, and ends “Let Drums be 30 inches high”. A program stored as mechanism sets the size of the part that holds it. Babbage draws no conclusion on the page; that the size bears on the change to cards is this note’s interpretation.", references: [
      { label: "Vol II p 129, read with its uncertain words marked", url: `${BLOB}/sources/notes/super-barrels-3-1836.md` },
      { label: "The sizing as an illustration, not a cause (§5a)", url: `${BLOB}/docs/super-barrels.md` },
    ] },
    { kind: "observation", label: "04 / THE CHANGE TO CARDS, AND THE SAME PROGRAM ON TWO MEDIA", text: "On 30 June 1836: “Suggested Jacards loom as a substitute for the Drums”. Every gain he lists is of convenience, extent or keeping; no loss is stated. On 10 July the cards “direct a series of operations and then recommence with the first”: the drum’s cycle. Built only from these pages, the drums and the first cards order the same programs, step for step, with one card per cycle to back to the first (trace_equiv). The proof makes that general for the two models; it is a consequence of the reading, not an independent historical finding.", references: [
      { label: "Vol II p 146 and the history, image 86", url: `${BLOB}/sources/notes/super-barrels-1834-1836.md` },
      { label: "The drum machine (src/drum.rs)", url: `${BLOB}/src/drum.rs` },
      { label: "The proof (formal/Babbage/Drum.lean)", url: `${BLOB}/formal/Babbage/Drum.lean` },
    ] },
    { kind: "observation", label: "05 / ENTRIES DATED A YEAR LATE", text: "The history sheets for 1835 and 1836 (BAB/N/002, N/003), whose authorship is not established, order the events. Checked against dated pages, six N/003 entries are 1835 events written on the 1836 sheet, and three N/002 entries are 1836 events; a ringed note signed “C.B.”, “This must be 1835”, points the same way. So one barrel per variable is a plan of July 1835, under the great drum. One entry, General Plans in April, needs the sheet A/033 read in full. No date the models rely on changes.", references: [
      { label: "The dating check", url: `${BLOB}/sources/notes/n003-dating-check.md` },
      { label: "The corrections, with evidence and certainty (§5b)", url: `${BLOB}/docs/super-barrels.md` },
    ] },
    { kind: "observation", label: "06 / JULY 1836: ONCE, TWICE, THREE TIMES", text: "A month after the cards, Babbage worked one series four ways, and on 31 July wrote “No 5”: one pass of nine cards written once, twice and three times. Page 178 gives a lever that “advances laterally one hole” at each backing, and two sets of cards that “would do the same thing”. Both are built. Run for a fixed number of passes, the sets shorten a program without adding power (unroll_equiv). The lever, a forerunner of indexed addressing, reads an ever wider window of the store, a table no fixed deck gives for every store — only with the whole store as the input. Which Babbage meant is unresolved.", references: [
      { label: "The card sets of 30–31 July 1836", url: `${BLOB}/sources/notes/card-sets-july-1836.md` },
      { label: "F/061x–F/063x, read", url: `${BLOB}/sources/notes/f061-063-july-1836.md` },
      { label: "The two configurations and their rules", url: `${BLOB}/docs/card-sets-1836.md` },
      { label: "Program size and the three questions (§3.2)", url: `${BLOB}/docs/card-sets-1836.md` },
      { label: "The proofs (formal/Babbage/CardSets.lean)", url: `${BLOB}/formal/Babbage/CardSets.lean` },
      { label: "The lever with fixed-column inputs (formal/Babbage/LeverFixed.lean)", url: `${BLOB}/formal/Babbage/LeverFixed.lean` },
    ] },
    { kind: "observation", label: "07 / GENERAL, UNDER FOUR CONDITIONS", text: "A drum of March 1836 can be made to compute anything a counter machine can, with no conditional instruction, under three conditions: repetition counts read from the store (one reading of an ambiguous page); a failed operation read as the end of the run (Model D, a project assumption no page states); and unbounded numbers, store and drum (drum_trap_iff). With Minsky’s theorem, cited, that makes it universal. Without Model D the drum never ends of itself. With counts from number cards the question is open. It is not a claim that Babbage designed, or saw, a universal computer in March 1836.", references: [
      { label: "The theorem and its assumptions (formal/Babbage/DrumTrap.lean)", url: `${BLOB}/formal/Babbage/DrumTrap.lean` },
      { label: "The counter-machine translation (src/minsky.rs)", url: `${BLOB}/src/minsky.rs` },
      { label: "Rule 3a, and why it is open", url: `${BLOB}/docs/semantics.md` },
    ] },
    { kind: "observation", label: "08 / HOW A RUN ENDS", text: "Five endings are kept apart: passing the last card, which a drum never does (drum_never_halts); a trap, Model D’s hypothetical end; an error, where what was given off is kept and the store is not a result; an endless table, the job of the formulae on the 1835–36 pages; and the model’s own limit on how long it watches, which is not a mechanism. How Babbage’s runs stopped is not found.", references: [
      { label: "Endings, in three kinds (§5)", url: `${BLOB}/docs/super-barrels.md` },
      { label: "drum_never_halts, cards_not_halts (formal/Babbage/Drum.lean)", url: `${BLOB}/formal/Babbage/Drum.lean` },
    ] },
    { kind: "observation", label: "09 / DECEMBER 1837, AND WHERE THE INPUT STANDS", text: "December 1837 adds wheels that count backings to the first card. Against every July 1836 schedule of a fixed number of passes, with normal halting, what is proved depends on where the input n stands. With n in v0 and on its wheels, for both sides, it gives 2ⁿ with counts from number cards (sep_numcards) and 2↑↑n with counts from the store (sep_store; the lever not covered). With n in the store alone these bounds do not separate it: it obeys the straight-line bounds, and with counts from number cards cannot give 2ⁿ (no_two_pow_1837_empty). With n on the wheels alone the separation is weaker, about access to the input (sep_wheels_only).", references: [
      { label: "Fixed schedules against December 1837 (§3.6)", url: `${BLOB}/docs/card-sets-1836.md` },
      { label: "The proofs (formal/Babbage/Straight.lean)", url: `${BLOB}/formal/Babbage/Straight.lean` },
      { label: "tower_halts (formal/Babbage/Tower.lean)", url: `${BLOB}/formal/Babbage/Tower.lean` },
      { label: "lever_no_two_pow (formal/Babbage/LeverFixed.lean)", url: `${BLOB}/formal/Babbage/LeverFixed.lean` },
    ] },
    { kind: "observation", label: "10 / NOT ONE QUESTION BUT SEVERAL", text: "“Was it universal?” is the wrong single question. The dated designs differ along independent dimensions: how a program is represented, how long it can be, whether instructions are reused, how addresses are formed, what repeats, whether a result chooses the next card, which formal class each model is in under which assumptions, and how a run ends. Under the conditional theorem with all four of its conditions, it is argued, not proved, that no later configuration computes a function of fixed-width inputs the drums cannot — the argument rests on drum_trap_iff, Minsky’s theorem, and the later configurations being simulable by a counter machine, which is not formalised; what the later developments add, on that reading, is size, convenience, addressing uniformity and growth under other conventions. Under the other readings the classes differ, and some comparisons are open.", references: [
      { label: "The separations, summarised (§3.5)", url: `${BLOB}/docs/card-sets-1836.md` },
      { label: "The dated card configurations, 1836–1843", url: `${BLOB}/docs/expressiveness.md` },
    ] },
    { kind: "observation", label: "11 / BROMLEY’S SUPER BARRELS", text: "Allan Bromley wrote in 1990 that “super” barrels directed the engine, “included looping and branching capabilities”, and “in mid-1836 … were replaced by strings of Jacquard punched cards”. Read as the drums as a system, a working assumption, the first and last fit. Looping and branching are not found at drum level; in the pages read, they are only in the mill’s barrels. Bromley cites no sheet, so his account is not shown wrong; his reading stays open.", references: [
      { label: "Against Bromley (§2)", url: `${BLOB}/docs/super-barrels.md` },
    ] },
    { kind: "observation", label: "12 / HOW IT WAS CHECKED", text: "Every theorem named is in Lean 4 core only (the project’s lake-manifest lists no packages), and no proof is left unfinished. Classical.choice enters drum_trap_iff, through cards_to_dtrap, and the whole-number separation theorems of Straight.lean and LeverFixed.lean. deck_drum37, drum37_count_from_store, drum37_never_halts, the theorems of Drum.lean and CardSets.lean, lever_in_1836, empty37_le_pow, empty37_le_tw, dbl_halts and tower_halts use only the standard axioms propext and Quot.sound. The Rust machines run the decks in the repository’s tests: the drum decks under every medium, No 5 by sets and by lever against the rows of the sheet, the unrolled decks under the drums and the first cards. The Lean models are not proved to be the Rust machines. Every run on this page is produced by the Rust code and shipped as data; the page computes no run (only the p 129 sizing figure does arithmetic in the page), and a test re-runs the drum traces with a small interpreter of its own. The manuscript readings, and every quotation of Babbage here, are an AI agent’s readings of the Science Museum Group’s images, the decisive passages compared in a second AI reading. No person has checked them." },
    { kind: "connection", text: "The sources, the machines, the decks and the proofs are in the repository. Every run on this page can be stepped through above.", links: [
      { href: REPO, label: "Source: the machines, the decks, the Lean proofs" },
      { href: `${BLOB}/docs/super-barrels.md`, label: "The drums: sources, readings, model, proofs" },
      { href: `${BLOB}/docs/card-sets-1836.md`, label: "The card sets and the lever of July 1836" },
      { href: `${BLOB}/docs/priority-register.md`, label: "Prior work, and what is not claimed (C8)" },
      { href: "/demos/babbage-punched-card/before-punched-card.json", label: "Every run on this page, as data" },
      { href: "/notebook/where-babbages-1836-count-comes-from-decides-what-his-engine-could-compute", label: "The earlier note: where the 1836 count comes from" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "That Babbage designed, or saw, a universal computer in March 1836. drum_trap_iff is about an idealised model, and needs the store reading of rule 3a, Model D (which no page states), unbounded numbers and store, and Minsky’s theorem (cited). Without Model D the drum never ends; with counts from number cards the question is open.",
      "That the drums and the cards were historically equivalent. Their models are the same because the pages read describe the same cycle; a drum ability on a page not read, or in a drawing not found, would be outside both. Bromley’s looping and branching at drum level are unfound, not refuted.",
      "That the size of the drums caused the change to cards. Babbage’s sizing on p 129 ends, on a low-legibility reading, in a spiral and draws no conclusion; the link is an interpretation.",
      "Which of the sets, the lever or the barrel Babbage meant, or which of the two 29 July sheets came first. The lever is shown separated only when the whole store is the input; for fixed-column inputs none is shown. The December 1837 separations are proved only with the input on the wheels; with empty wheels these bounds do not separate.",
      "Historical priority. Unrolling, locality, growth bounds of the Meyer–Ritchie kind and Rojas’s trap are standard techniques; their application to these dated designs was not located in the literature read, which is not proof that it is new. Bromley 1987 and his 1980 reports were not read.",
      "That the readings are final. They are an AI agent’s, from the Science Museum Group’s images, and no person has checked them against the images or the originals.",
    ], principle: "Say which page, which reading, and which ending. The answer changes with each." },
    { kind: "question", text: "Were the March 1836 drums universal without Model D, or with repetition counts from number cards only?", status: "OPEN", detail: "Still open here: universality of drums with number-card counts under Model D; the lever’s endless tables from fixed-column inputs against a drum’s; whether the sets, the lever or the barrel was meant; the N/003 April entry, which needs A/033; an elevation of the engine, or a drawing of a drum, if one exists; and whether a person reading the manuscripts agrees with the readings this rests on." },
  ],
  sources: [
    { title: "C. Babbage, Scribbling Book Vol. XIII (BAB/S/1/13), pp 138–141 (23–24 July 1835), and the history of the engine, images 86–90, the Babbage Papers, Science Museum Group", url: VOL13, note: "The great drum; “backs and recommences”; the gains of cards. Read in sources/notes/super-barrels-1834-1836.md and super-barrels-2-1835-1836.md." },
    { title: "C. Babbage, Scribbling Book Vol. II (BAB/S/1/02, 1835–1837), pp 5, 65, 120, 128–129, 146–150, 178–179, the Babbage Papers, Science Museum Group", url: VOL2, note: "The drums of 1836, the sizing of p 129, the cards, the lever and the sets. Read in the three surveys and sources/notes/card-sets-july-1836.md." },
    { title: "C. Babbage, notations BAB/F/061x (26 July 1836), F/062x (marked “1”, read as No 1) and F/063x (29 July 1836), F/064x “No 5” (31 July 1836), the Babbage Papers, Science Museum Group", note: "Read in sources/notes/f061-063-july-1836.md and card-sets-july-1836.md. That F/064x is the “No 5 Not.n” of p 178 is this project’s identification, unchecked by a person." },
    { title: "C. Babbage, history sheets BAB/N/002 and N/003, and the general arrangements A/018–A/020, A/026, A/027, the Babbage Papers, Science Museum Group", note: "Read in sources/notes/n003-dating-check.md and general-arrangements-drums-1835-1836.md." },
    { title: "A. G. Bromley, “Difference and Analytical Engines”, in W. Aspray (ed.), Computing Before Computers, 1990, p 76", note: "The “super barrels”. Bromley 1987 and his 1980 reports were not read." },
    { title: "M. L. Minsky, Computation: Finite and Infinite Machines, Prentice-Hall, 1967", note: "Counter machines are universal. Cited, not formalised." },
    { title: "R. Rojas, “How to make Zuse’s Z3 a universal computer”, IEEE Annals of the History of Computing 20(3), 1998, pp 51–54", url: "https://doi.org/10.1109/85.707574", note: "The technique: one loop of arithmetic ended by an operation the machine cannot do." },
    { title: "chrishayuk/analytical-engine, commit aec7f6c", url: `${REPO}/tree/aec7f6c`, note: "src/drum.rs, src/cardsets.rs, src/minsky.rs, control/drum/, control/cardsets/, formal/Babbage/ (Drum, DrumTrap, CardSets, Straight, LeverFixed, Tower, Trap), docs/super-barrels.md, docs/card-sets-1836.md, docs/priority-register.md (C8)." },
  ],
};
