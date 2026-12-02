/** "Before the Punched Card", folio by folio: what Babbage wrote (the crops),
 * the question it raises, and what can be established, kept apart as RECORD,
 * MODEL, PROOF and OPEN. The strips carry every condition the earlier text
 * carried; the acts in lib/babbage-drums-record.ts are the short account.
 * Readings are an AI agent's. */
export type Kind = "record" | "model" | "proof" | "open";
export type Strip = { kind: Kind; text: string; names?: string[] };
export type Folio = { question: string; crops: string[]; strips: Strip[] };

export const FOLIOS: Record<string, Folio> = {
  drum: {
    question: "When the last operation ended, what did the drum do?",
    crops: ["great-drum", "p141-backs", "hierarchy", "p5-setting", "p5-notice"],
    strips: [
      { kind: "record", text: "24 July 1835: “Each operation at its end tells the G.t Drum to move”; “After all op.ns are done G.t Drum backs and recommences”. The history puts the large drum at the top: it “decided when any ⟨given⟩ operation was to be performed and what quantities were to be concerned”. Its settings were “made from the operations required by the algebraic formula”; on 6 November 1835, “the danger of error in setting”." },
      { kind: "record", text: "So the pages read give a fixed sequence, one step per operation, taken when the operation ends, and after the last a return to the first. No repetition of part of the sequence, no counted repetition, and no choice by a result at the drum were found — which is not the same as absent." },
      { kind: "model", text: "drum-1835: a fixed list of steps, one per operation, and a return to the first. The drum above replays the repository’s run of a table of x³ by differences, the job Babbage writes out on Vol XIII p 138 the day before (the starting numbers are test numbers, not his)." },
      { kind: "proof", text: "A drum never halts of itself.", names: ["drum_never_halts"] },
    ],
  },
  drums: {
    question: "When the great drum was given up, did what the drums could order change?",
    crops: ["small-drums", "p120-store-mill"],
    strips: [
      { kind: "record", text: "16 February 1836: the great central drum given up for “small drums governed by one great wheel”, giving “much greater extent to the drums”. 23 May: “Drums of Store only cause giving off or receiving from Central wh.l”; “Drums of Mill always indicate operations”." },
      { kind: "record", text: "No drum’s next step is found to depend on a result (a drum does wait for an operation to end). The zero of a counting wheel and the running up act on the mill’s barrels, inside an operation: the barrels already respond to results by November–December 1835, when division repeats a subtraction “untill a running up” (Vol II pp 14–15, 46–47)." },
      { kind: "record", text: "From 7 March 1836 an operation of the mill can be “terminated … after a given ⟨variable⟩ number of repetitions”: a mill ability a drum step can call. Where the number comes from, the page does not say." },
      { kind: "record", text: "None of the five general arrangements of July 1835 – March 1836 read shows a drum. They are plans seen from above, and a drum “under the engine” need not appear: weak evidence." },
      { kind: "model", text: "Two dated media: drums-1836-02 (store and mill drums, the same cycle) and drums-1836-03 (with the repeated operation)." },
    ],
  },
  studs: {
    question: "How big is a program, if it is made of studs?",
    crops: ["p129-sizing", "p129-bands"],
    strips: [
      { kind: "record", text: "Vol II p 129, June 1836: “Suppose each stud of Store [?surface] is one inch long / Sup. 200 operations on each variable / there are four vars on each [?axis] / 800 inches”. Round one circle, about 255 inches across: he wrote “circumference”, struck it, and wrote “diameter”." },
      { kind: "record", text: "On a low-legibility reading he then winds the track as a spiral, 64 turns on drums 4 inches across, and ends “Let Drums be 30 inches high”. That half of the page is hard to read, and the reading is uncertain." },
      { kind: "open", text: "Babbage draws no conclusion on the page. That the size bears on the change to cards three to four weeks later is this note’s interpretation, not his statement." },
    ],
  },
  cards: {
    question: "What did the cards change, and what did they keep?",
    crops: ["cards", "p150-recommence"],
    strips: [
      { kind: "record", text: "30 June 1836: “Suggested Jacards loom as a substitute for the Drums”. The gains he lists are of convenience, extent and keeping: “easier to punch paste board than to screw on a multitude of studs”; a formula “need never be made again”; “no backing of the drums”; the “⟨extent⟩ of formulae is almost unbounded”. No loss is stated." },
      { kind: "record", text: "10 July (headed 9 July, corrected on the page): the cards “direct a series of operations and then recommence with the first” — the drum’s cycle. The cards replaced the drums; the mill’s barrels stayed, under the cards." },
      { kind: "model", text: "Four dated media kept apart: the great drum (July 1835), the drums of February 1836, the drums from 7 March 1836 with the repeated operation, and the first cards — the card machine of the earlier notes, plus one card that backs to the first." },
      { kind: "proof", text: "For every list of steps, every store and every n, the cards after n + ⌊n / L⌋ cards stand where the drum stands after n steps, with the same store and the same results in the same order, or both have failed. General for these two models; a consequence of the reading, which gives both the same cycle, not an independent historical finding.", names: ["trace_equiv", "out_equiv", "err_equiv"] },
    ],
  },
  late: {
    question: "Can the history sheets be trusted for the order of events?",
    crops: ["n003-entry"],
    strips: [
      { kind: "record", text: "The history sheets for 1835 and 1836 (BAB/N/002, N/003), whose authorship is not established, are a source for the order of events. Checked against dated pages, six N/003 entries are 1835 events copied onto the 1836 sheet a year late; three N/002 entries are 1836 events, one citing Vol II p 105, a volume that did not exist in April 1835. A ringed correction signed “C.B.”, “This must be 1835”, points the same way." },
      { kind: "record", text: "So the plan of one barrel per variable is of July 1835, under the great drum, not of August 1836. No date the models rely on changes." },
      { kind: "open", text: "N/003’s General Plans entry of April is undetermined: it needs the sheet A/033, of 21 April 1836, read in full." },
    ],
  },
  july: {
    question: "How do you run the same nine cards once, twice, three times?",
    crops: ["f061x", "no5-corner", "no5-pass", "p179", "p178-lever"],
    strips: [
      { kind: "record", text: "One series, B = Aa, C = Ba + Ab, D = Ca + Bb + Ac …, worked four ways. F/061x (26 July) and F/063x (29 July) straight through with two mills; F/061x headed “40 × 39 / 2 = 780 × 4 = 3120” (that it counts cards for 40 coefficients is an uncertain inference). F/062x, marked “1” (read as No 1), 29 July: a 9-card unit written k − 1 times in group k — the passes appear first here. Which 29 July sheet came first is not established." },
      { kind: "record", text: "F/064x, “No 5”, 31 July, “To page 178”: one pass of 9 cards written once, twice and three times, a fourth group cut off at row 24 by the foot of the sheet. p 179: “The first set passes once and backs — It then passes twice / thrice times / four”. p 178 gives three ways: a plate with “a lever behind it which at each backing advances laterally one hole”; throwing two cards at variable intervals (“the first seems ⟨best⟩”); and, added later at the foot, “⟨Two sets of cards one before the other with different times of movement would do the same thing⟩”." },
      { kind: "model", text: "Two candidates built and kept apart: card sets (1836-07) and the lever (1836-07-L); both reproduce No 5 card for card. A third, a revolving barrel of studs, is not built: no page gives its rate or its wires. No 5: 90 card times for four coefficients; 19 cards with sets, 9 with the lever, 74 written out (blanks left out). A different algorithm, a 12-card recommencing cycle the great drum accepts, gives the same table while the small letters beyond d are zero; no shorter drum deck is shown not to exist." },
      { kind: "proof", text: "Sets add no expressiveness: every run of a fixed number of passes unrolls into a fixed sequence of cards, under both readings of where a count comes from, and every configuration of the Lean machine accepts it; that the drums accept it is tested, not proved. That a set run ends when its sets are used up is a modelling choice.", names: ["unroll_equiv", "sets_unroll", "unroll_accepted"] },
      { kind: "proof", text: "The lever makes the column a card addresses depend on the progress of the run — a forerunner of indexed, not indirect, addressing: the address is set by the mechanism’s position, not by a number in the store. One lever deck reads an ever wider window of the store; a fixed deck reads only the columns it names, so no deck of the drums, the first cards, December 1837 or 30 May 1838 gives that table for every store. A separation in addressing uniformity between alternative reconstructions, holding only with the whole unbounded store as the input.", names: ["window_computed", "lever_reaches", "run_local", "window_not_drum", "window_not_computed"] },
      { kind: "proof", text: "For inputs in fixed columns none is shown: stopped after a number of passes fixed by the deck, the lever adds nothing.", names: ["lever_in_1836"] },
      { kind: "open", text: "Which Babbage meant — sets, lever or barrel — and the order of the two 29 July sheets. No mark on F/061x–F/063x, nor No 5’s strokes, decides it; No 5 alone draws a plate with holes. The lever’s endless tables from fixed-column inputs against a drum’s are open." },
    ],
  },
  general: {
    question: "Can a drum with no conditional instruction compute anything a counter machine can?",
    crops: ["repeat"],
    strips: [
      { kind: "record", text: "7 March 1836: an operation “terminated … after a given ⟨variable⟩ number of repetitions”, the number “put on an axis”; the page does not say from where it comes: historically ambiguous." },
      { kind: "model", text: "A counter machine compiled into drum steps that are only operations and repeated operations, with no conditional instruction: each test of a counter for zero is one multiplication repeated as many times as the counter, and each pass ends 1 ÷ W, where W is 0 only once the machine has halted." },
      { kind: "proof", text: "Under three conditions — (1) repetition counts read from a column of the store, one reading of 7 March 1836; (2) Model D, a failed operation (here 1 ÷ 0) read as the end of the run, a project assumption no page states; (3) unbounded whole numbers and store, and a drum of any length — for every well-formed counter machine and input, the drum is ended by a trap exactly when the machine halts, with its counters in the store. (4) Minsky’s theorem that counter machines are universal, cited, not formalised, is what makes this universality. The December 1837 trap deck is exactly such a drum, and the two stop at a trap together.", names: ["drum_trap_iff", "deck_drum37", "cards_to_dtrap", "dtrap_to_cards"] },
      { kind: "proof", text: "Without Model D the drum never ends of itself and computes nothing by ending.", names: ["drum37_never_halts"] },
      { kind: "open", text: "With counts from number cards only, the construction is unavailable; whether drums are then universal under Model D is open. It is a theorem about an idealised reconstruction, not a claim that Babbage designed, or saw, a universal computer in March 1836." },
    ],
  },
  ends: {
    question: "What counts as the end of a run?",
    crops: [],
    strips: [
      { kind: "proof", text: "A drum never passes a last card, nor does its first-card deck.", names: ["drum_never_halts", "cards_not_halts"] },
      { kind: "open", text: "How Babbage’s runs stopped is not found. The card sets of July 1836 end when their sets are used up, a modelling choice; no page says how a run ended." },
    ],
  },
  input: {
    question: "Does December 1837 compute more than July 1836 — and does it depend on where n stands?",
    crops: ["dec1837"],
    strips: [
      { kind: "record", text: "December 1837 adds combinatorial wheels and backing cards to the first cards: the wheels count the backings to the first card." },
      { kind: "proof", text: "Compared with every July 1836 schedule run for a number of passes fixed by the deck, with normal halting and whole numbers. The three conventions are kept apart: switch between them above. Under Model D, with counts from the store and unbounded numbers, December 1837 stops at a trap exactly when a given counter machine halts — general, with Minsky’s theorem (cited).", names: ["trap37_halts", "machine_halts_of_trap37"] },
    ],
  },
  bromley: {
    question: "Were Bromley’s “super barrels” the drums?",
    crops: [],
    strips: [
      { kind: "record", text: "Bromley (1990): the engine was “directed by ‘super’ barrels that initiated transfers … and started the sequences of operations of the subsidiary barrels”; “the super barrels also included looping and branching capabilities”; “in mid-1836 the super barrels were replaced by strings of Jacquard punched cards”." },
      { kind: "record", text: "The first and third fit the drums, read as the drums as a system from 1835 to June 1836. The word “super” is in no page read, so that identification is a working assumption." },
      { kind: "open", text: "Looping and branching are not found at drum level: the drum recommences, a loop only in that sense, and the looping and branching found are in the mill’s barrels. Bromley cites no sheet, so his account is not shown wrong; it may rest on pages not read, or include the barrels." },
    ],
  },
};

/** The N/003 entries a year late, for the drawing: where the 1836 sheet puts them, what they say, and where the dated pages put them. */
export const LATE: { entry: string; says: string; sheetAt: number; actual: string; at: number; certainty: string; evidence: string }[] = [
  { entry: "Barrels, May", says: "racks and central wheels", sheetAt: 1835.37, actual: "21 May, 18 June 1835", at: 1835.4, certainty: "dated source", evidence: "Vol XIII history" },
  { entry: "Selectors, June", says: "the adjustable snail (“snail” a probable reading on N/003)", sheetAt: 1835.45, actual: "23 June 1835", at: 1835.47, certainty: "dated source", evidence: "Vol XIII history" },
  { entry: "Carriage, June", says: "a circular chain", sheetAt: 1835.45, actual: "June 1835", at: 1835.44, certainty: "probable", evidence: "the order of the history’s carriage notes" },
  { entry: "Carriage, July", says: "superposition of motion", sheetAt: 1835.54, actual: "18 June – 24 July 1835", at: 1835.52, certainty: "dated source", evidence: "Vol XIII p 119" },
  { entry: "Barrels, Aug", says: "“Each variable to have a barrel”", sheetAt: 1835.62, actual: "late July 1835", at: 1835.57, certainty: "placed by position", evidence: "between the history’s entries of 27 and 31 July; the drums were already replaced by August 1836" },
  { entry: "Barrels, Oct", says: "preventing incompatible cases", sheetAt: 1835.79, actual: "24 Oct 1835", at: 1835.81, certainty: "dated source", evidence: "Vol XIII history" },
];

/** No 5, four coefficients: three questions kept apart. */
export const SIZES: { label: string; cards: number; unit: string; note: string }[] = [
  { label: "No 5 as run", cards: 90, unit: "card times", note: "every product by the same nine cards" },
  { label: "No 5 written out", cards: 74, unit: "cards in the deck", note: "the blanks left out" },
  { label: "No 5 with card sets (1836-07)", cards: 19, unit: "cards in the deck", note: "deck 9 + K(K+1)/2: a saving of a constant factor, never more than 9" },
  { label: "No 5 with the lever (1836-07-L)", cards: 9, unit: "cards in the deck", note: "whatever K" },
  { label: "Another algorithm: a drum cycle", cards: 12, unit: "cards in the deck", note: "12 cards whatever K; it passes 12K cards, 48 card times for four coefficients" },
];
