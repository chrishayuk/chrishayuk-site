/** The Analytical Engine collection: its dated designs, what each notebook
 * found, the models, the theorems and what is open, in one place. Every
 * result named is in the linked repository at the commit in PIN, and every
 * Lean name is checked against tests/fixtures/babbage-engine-lean-names.json.
 * Manuscript readings throughout are an AI agent's, unchecked by a person. */
export const REPO = "https://github.com/chrishayuk/analytical-engine";
export const PIN = "f01dd61";
export const BLOB = `${REPO}/blob/${PIN}`;
export const leanUrl = (module: string) => `${BLOB}/formal/Babbage/${module}.lean`;

/** The four kinds of claim the collection keeps apart. */
export type Kind = "record" | "model" | "proof" | "open";
export const KINDS: { kind: Kind; label: string; short: string; text: string }[] = [
  { kind: "record", label: "THE HISTORICAL RECORD", short: "RECORD", text: "What Babbage’s pages, the published accounts and the historians say. Dates and words are an AI agent’s readings of the Science Museum Group’s scans, unchecked by a person." },
  { kind: "model", label: "COMPUTATIONAL RECONSTRUCTION", short: "MODEL", text: "Machines built from those pages and run against them: the sheets regenerated state by state, and the models’ choices said where no page makes them." },
  { kind: "proof", label: "MATHEMATICS ABOUT THE MODELS", short: "PROOF", text: "Theorems in Lean 4 about idealised models, each with its assumptions. The techniques are standard; for most results their application here was not found elsewhere, except where credited (Rojas for universality from a conditional backing; earlier runs of Note G). No priority is claimed." },
  { kind: "open", label: "OPEN", short: "OPEN", text: "Hypotheses the sources do not settle, and questions left unanswered on purpose." },
];

export type Note = { id: string; slug: string; short: string; title: string; when: string; find: string; kind: Kind; try?: string; draft?: boolean; thumb?: string };
/** The eight notes, in the order of the engine's history rather than of writing. */
export const NOTES: Note[] = [
  { id: "N-BABBAGE-ARITHMETIC", slug: "reconstructing-babbages-1836-arithmetic-processor", short: "The arithmetic processor", thumb: "contrivances", title: "Reconstructing Babbage’s 1836 Arithmetic Processor", when: "1834 – Jan 1836", kind: "model",
    find: "One controller regenerates his multiplication; one subtract / test / carry-or-restore loop the 11 compared states of his division and the 11 of his square root. Proved correct in Lean, division and root given H-OD, an overshoot rule no source supports as his.", try: "Three ways to stop a figure" },
  { id: "N-BABBAGE-MILL", slug: "making-babbages-1836-mill-multiply", short: "The mill multiplies", thumb: "f018-band", title: "Making Babbage’s 1836 Mill Multiply", when: "11 Jan 1836", kind: "model",
    find: "Figure wheels turned a tooth at a time give the five products he wrote for 1028 × 201 (four from the marks, the fifth from the last band’s words); a provisional controller writes the chart’s bands from 201 alone. A hypothesis, written knowing the chart.", try: "The multiplier sets the bands" },
  { id: "N-BABBAGE-SERIES-F", slug: "babbages-1836-mechanical-notation-testing-the-meaning-of-persistent-connections", short: "The mechanical notation", thumb: "f021", title: "Babbage’s 1836 Mechanical Notation", when: "Jan – Mar 1836", kind: "model",
    find: "Read as bolting a part until it is unbolted, the B and U labels predicted held-out sheets: a fresh B moved its part 173 times of 173; a part bolted earlier, 37 of 43 (37 of 47 counting cells at the paper’s edge). Predictions frozen first; the reader not independent of the project.", try: "Step through the simulator" },
  { id: "N-BABBAGE-201", slug: "why-did-babbage-keep-using-the-number-201", short: "The number 201", thumb: "f018-cover", title: "Why Did Babbage Keep Using the Number 201?", when: "1835 – 1839", kind: "open",
    find: "In January 1836 he multiplied by 201, divided to a quotient of 201 and took a root of 201. Whether he chose operands to exercise the mill: inconclusive (p ≈ 0.11, or 0.29 with the root 999999), a hypothesis formed after its supporting observations.", },
  { id: "N-BABBAGE-DRUMS", slug: "before-the-punched-card-how-powerful-was-babbages-engine", short: "Before the punched card", thumb: "cards", title: "Before the Punched Card: How Powerful Was Babbage’s Engine?", when: "1835 – Jul 1836", kind: "proof",
    find: "Drums and first cards run one fixed cycle and order the same programs. Under four conditions — counts read from the store, Model D, unbounded numbers and store, Minsky’s theorem — the March 1836 drums simulate any counter machine. Not a claim he designed a universal computer.", try: "Change the assumptions" },
  { id: "N-BABBAGE", slug: "babbage-reordered-a-program-to-save-ten-turns-of-the-hand", short: "Ten turns of the hand", thumb: "l001", title: "In August 1837, Babbage reordered a program to save ten turns of the hand.", when: "4–5 Aug 1837", kind: "model", draft: true,
    find: "Two of his earliest programs, run as written: 122 of 123 statements agree. The sheet depends on the mill keeping a table of multiples, and its accents name numbers, not columns.", try: "Run it yourself" },
  { id: "N-BABBAGE-CONTROL", slug: "where-babbages-1836-count-comes-from-decides-what-his-engine-could-compute", short: "Where the count comes from", thumb: "repeat", title: "Where Babbage’s 1836 count comes from decides what his engine could compute.", when: "Mar 1836 – May 1838", kind: "proof",
    find: "With repetition counts from number cards, every halting deck stays below a tower of fixed height; with counts from the store, 2↑↑n is reached and 2↑↑↑n, for every n, is not. Which the page of 7 March 1836 means, it does not say.", try: "Change the rules" },
  { id: "N-BABBAGE-NOTE-G", slug: "two-readings-of-ada-lovelaces-note-g-both-make-babbages-engine-a-general-machine", short: "Note G, two readings", thumb: "note-g", title: "Two readings of Ada Lovelace’s Note G both make Babbage’s engine a general machine.", when: "1842 – 1843", kind: "proof",
    find: "Under either reading of how V₁₀ “decides which of two courses”, the engine is general, with Minsky’s theorem cited; that a conditional backing makes it general is Rojas’s. Lovelace’s table runs as printed to −95/126, and to −1/30 with three changes.", try: "Choose a reading and n" },
];

export type Stage = {
  id: string; date: string; at: number; lane: "arithmetic" | "control" | "programs" | "published";
  title: string; glyph: "drum" | "drums" | "repeat" | "cards" | "sets" | "wheels" | "branch" | "mill" | "chart" | "program" | "print";
  record: string; source: string; model?: string; proof?: { module: string; names: string[]; note: string }; open?: string; notes: string[]; crops?: string[];
};
/** Fractional years place each stage on the timeline. */
export const STAGES: Stage[] = [
  { id: "feelers", date: "Nov – Dec 1834", at: 1834.88, lane: "arithmetic", glyph: "mill", title: "Compare before subtracting",
    record: "Feelers compare divisor and dividend from the top figure, before any subtraction. Written from May 1836, looking back.", source: "Vol XIII, history (image 91)",
    model: "The “compare first” strategy, run beside the others: 5 of 11 chart states.", open: "Why he moved from comparing first to subtracting and restoring.", notes: ["N-BABBAGE-ARITHMETIC"] },
  { id: "contrivances", date: "13 Mar 1835", at: 1835.2, lane: "arithmetic", glyph: "mill", title: "History of contrivances for Division",
    record: "Five methods. The one kept subtracts from the dividend and learns of an overshoot from “the running up of 999 &c”; a trial subtraction on a subsidiary axis is passed over.", source: "Vol XIII pp 30–31",
    open: "The trial subtraction is recorded, not modelled.", notes: ["N-BABBAGE-ARITHMETIC", "N-BABBAGE-201"], crops: ["contrivances"] },
  { id: "great-drum", date: "24 Jul 1835", at: 1835.56, lane: "control", glyph: "drum", title: "The great drum",
    record: "“Each operation at its end tells the G.t Drum to move”; “After all op.ns are done G.t Drum backs and recommences”. A fixed cycle, run again and again.", source: "Vol XIII pp 140–141",
    model: "A drum machine with only what the pages give: one step per operation, a return to the start (drum-1835).", proof: { module: "Drum", names: ["trace_equiv", "drum_never_halts"], note: "n drum moves stand where n + ⌊n/L⌋ cards stand, with the same store and results, or both have erred; a drum never halts. A consequence of the reading." },
    notes: ["N-BABBAGE-DRUMS"], crops: ["great-drum"] },
  { id: "jan-1836", date: "11–15 Jan 1836", at: 1836.03, lane: "arithmetic", glyph: "chart", title: "Multiplication, division and root, charted",
    record: "1028 × 201 without a table (F/018–020, 11 Jan); 9889 ÷ 49 (F/021–024, 13 Jan); √40601 (F/026–029, 15 Jan). The overshooting subtractions are marked “Carriage prevented”.", source: "BAB/F/018–029",
    model: "Wheels a tooth at a time: 5 of 5 products, 11 of 11 division states, 11 of 11 root states.", proof: { module: "SRT", names: ["divide_correct_HOD", "sqrt_correct_HOD"], note: "Correct and terminating for the models, within capacity, for a valid alignment and a number of figures supplied, not found; division and root given H-OD." },
    open: "How the mill knew of an overshoot before carriage: H-OD is this project’s rule, not a mechanism found.", notes: ["N-BABBAGE-MILL", "N-BABBAGE-ARITHMETIC", "N-BABBAGE-SERIES-F", "N-BABBAGE-201"], crops: ["f018-cover", "f018-band", "f021"] },
  { id: "small-drums", date: "16 Feb 1836", at: 1836.13, lane: "control", glyph: "drums", title: "Store and mill drums",
    record: "“About this time I gave up the gr.t central Drum” for small drums governed by one great wheel, “much greater extent to the drums”.", source: "Vol II p 65",
    model: "drums-1836-02: the same cycle, split between store and mill.", notes: ["N-BABBAGE-DRUMS"], crops: ["small-drums"] },
  { id: "repeat", date: "7 Mar 1836", at: 1836.18, lane: "control", glyph: "repeat", title: "An operation repeated a given number of times",
    record: "An operation “terminated … after a given ⟨variable⟩ number of repetitions”. The page does not say where the number comes from.", source: "Vol II p 84",
    model: "Two readings of the count (rule 3a): from a number card, or from a column of the store.", proof: { module: "DrumTrap", names: ["drum_trap_iff"], note: "With counts from the store, Model D (a failed operation ends the run, which no page states) and unbounded numbers and store, the drum compiled from any well-formed counter machine is ended by a trap exactly when the machine halts." },
    open: "Universality with counts from number cards only, under Model D.", notes: ["N-BABBAGE-CONTROL", "N-BABBAGE-DRUMS"], crops: ["repeat"] },
  { id: "cards", date: "30 Jun 1836", at: 1836.49, lane: "control", glyph: "cards", title: "Cards, “a substitute for the Drums”",
    record: "“Suggested Jacards loom as a substitute for the Drums”. On 10 July the cards “direct a series of operations and then recommence with the first”: the drum’s cycle. In June, Vol II p 129 needs 800 inches of studs for one axis: four variables, 200 operations each.", source: "Vol II pp 129, 146, 150",
    model: "cards-1836: accepts exactly the decks the drums of March 1836 accept.", open: "That the drums’ size caused the change is an interpretation; the page draws no conclusion.", notes: ["N-BABBAGE-DRUMS"], crops: ["cards"] },
  { id: "sets", date: "26–31 Jul 1836", at: 1836.57, lane: "control", glyph: "sets", title: "Card sets, or a lever",
    record: "One series worked four ways; No 5 passes a set of cards once, twice, three times. Vol II p 178 gives a lever that “advances laterally one hole”; p 179, “The first set passes once and backs”.", source: "BAB/F/061x–064x; Vol II pp 178–179",
    model: "Two candidates built: card sets (1836-07) and the lever (1836-07-L); both reproduce No 5 card for card.", proof: { module: "CardSets", names: ["unroll_equiv", "window_not_drum"], note: "A card-set run of a fixed number of passes (when a run ends is a modelling choice) unrolls to a straight deck: no added power. The lever separates from the drums only with the whole store as the input." },
    open: "Which Babbage meant: sets, lever or a barrel.", notes: ["N-BABBAGE-DRUMS"], crops: ["p179", "no5"] },
  { id: "programs", date: "4–5 Aug 1837", at: 1837.59, lane: "programs", glyph: "program", title: "Two of the earliest programs",
    record: "Two programs on one sheet, solving equations. Babbage orders the first so that the mill’s table of multiples is used twice, avoiding “the loss of about ten turns of the hand”.", source: "BAB/L/001",
    model: "The engine of August 1837 as far as the sheet shows it: 122 of 123 statements agree.", notes: ["N-BABBAGE"], crops: ["l001"] },
  { id: "combinatorial", date: "Dec 1837", at: 1837.94, lane: "control", glyph: "wheels", title: "Combinatorial cards and counted backing",
    record: "Combinatorial wheels count the backings to the first card; a card “always orders the backing”.", source: "Vol III pp 161–165",
    model: "1837-12: in the model, a deck halts by passing its last card (an idealisation).", proof: { module: "Separation", names: ["no_tetration"], note: "With counts from number cards, a halting deck stays below a tower of fixed height; with counts from the store, 2↑↑n is reached (tower_halts)." },
    notes: ["N-BABBAGE-CONTROL"], crops: ["dec1837"] },
  { id: "may-1838", date: "30 May [1838]", at: 1838.41, lane: "control", glyph: "wheels", title: "Wheels set to back any number of cards",
    record: "The wheels “can be set to back any No of cards”. The year is inferred.", source: "Vol III reverse pp 74–75",
    model: "1838-05.", proof: { module: "Classes", names: ["triple_halts_1838", "no_triple_exp_1837", "tet_exp_halts_1838", "no_tet_exp_1837"], note: "With repetition counts from number cards and normal halting, a May 1838 deck gives 2^2^2^n for every n, and no December 1837 deck does for large n; with counts from the store, the same holds for 2↑↑2ⁿ." },
    notes: ["N-BABBAGE-CONTROL"] },
  { id: "menabrea", date: "1842 – 43", at: 1842.5, lane: "published", glyph: "print", title: "Menabrea: the mill orders other cards",
    record: "Menabrea’s account of 1842, in the English translation of 1843: “the mill will order other cards”; a bell at “the passage through zero or infinity”.", source: "Scientific Memoirs 3 (1843), pp 685, 687",
    notes: ["N-BABBAGE-CONTROL", "N-BABBAGE-NOTE-G"] },
  { id: "note-g", date: "1843", at: 1843.5, lane: "published", glyph: "branch", title: "Lovelace’s Note G",
    record: "V₁₀ “decides which of two courses”; a table of 25 operations for the Bernoulli numbers.", source: "Scientific Memoirs 3, pp 728–731 and the plate after p 722",
    model: "Two readings, 1843 (A) and 1843-B; the table run for n = 1 to 5.", proof: { module: "Note43", names: ["halts43", "haltsB"], note: "Under either reading the engine simulates counter machines: general, with Minsky’s theorem cited." },
    open: "Which reading is right.", notes: ["N-BABBAGE-NOTE-G"], crops: ["note-g"] },
];

/** What each dated design could compute. The drum-era rungs read their verdicts
 * from the drums note's reviewed table (lib/babbage-drums.ts, assumptions());
 * May 1838 and 1843 are stated here, with their theorems. */
export type Rung = { design: string; date: string; ends: string; glyph: Stage["glyph"]; topics: number[]; fixed?: (modelD: boolean, store: boolean) => { status: "PROVED"; text: string; module: string; names: string[] } };
export const LADDER: Rung[] = [
  { design: "The great drum; store and mill drums", date: "1835 – Feb 1836", ends: "Never by itself: it backs and recommences", glyph: "drum", topics: [0] },
  { design: "Drums with a repeated operation", date: "7 Mar 1836", ends: "Never normally; by a trap only under Model D", glyph: "repeat", topics: [1] },
  { design: "Card sets", date: "31 Jul 1836", ends: "In the model, when its sets are used up (a modelling choice)", glyph: "sets", topics: [2] },
  { design: "The lever (an alternative reading)", date: "31 Jul 1836", ends: "In the model, after its passes (a modelling choice)", glyph: "sets", topics: [3, 4] },
  { design: "Combinatorial cards", date: "Dec 1837", ends: "In the model, by passing its last card (an idealisation)", glyph: "wheels", topics: [5] },
  { design: "Wheels set to back any number", date: "30 May [1838]", ends: "In the model, by passing its last card, or by a trap under Model D", glyph: "wheels", topics: [],
    fixed: (modelD, store) => modelD
      ? { status: "PROVED", text: "With a trap read as the end (Model D): any counter machine — the trap deck uses no repetition count, and reads its backing counts from the store — so general, with Minsky’s theorem (cited).", module: "Trap", names: ["trap_halts", "machine_halts_of_trap"] }
      : store
        ? { status: "PROVED", text: "With normal halting and counts from the store: a May 1838 deck gives 2↑↑2ⁿ for every n ≥ 1; for large n no December 1837 deck does.", module: "Classes", names: ["tet_exp_halts_1838", "no_tet_exp_1837"] }
        : { status: "PROVED", text: "With normal halting and counts from number cards: a May 1838 deck gives 2^2^2^n for every n ≥ 1; for large n no December 1837 deck does.", module: "Classes", names: ["triple_halts_1838", "no_triple_exp_1837"] } },
  { design: "A result chooses the course", date: "1842 – 43", ends: "In the model, by passing its last card", glyph: "branch", topics: [],
    fixed: () => ({ status: "PROVED", text: "Under either reading of Note G, any counter machine, halting normally: general, with Minsky’s theorem (cited). That a conditional backing makes the engine general is Rojas’s.", module: "Note43", names: ["halts43", "haltsB"] }) },
];

/** Measured against the sheets: the numbers each reconstruction stands on. */
export const MEASURES = [
  { value: "5 / 5", label: "PRODUCTS", detail: "1028 × 201, F/018–019 (four from the marks, the fifth from band 6’s words); the model written knowing the chart", note: "N-BABBAGE-MILL" },
  { value: "11 / 11", label: "DIVISION STATES", detail: "9889 ÷ 49 = 201 r 40, F/021–024; written knowing the chart", note: "N-BABBAGE-ARITHMETIC" },
  { value: "11 / 11", label: "ROOT STATES", detail: "√40601 = 201 r 200, F/026–029; written knowing the chart", note: "N-BABBAGE-ARITHMETIC" },
  { value: "173 / 173", label: "FRESH B LABELS", detail: "moved their part on held-out sheets; predictions frozen before the arrows were read", note: "N-BABBAGE-SERIES-F" },
  { value: "122 / 123", label: "STATEMENTS", detail: "of BAB/L/001 agree when run", note: "N-BABBAGE" },
];

export const OPEN_QUESTIONS: { q: string; note: string }[] = [
  { q: "How did the mill of January 1836 know of an overshoot before carriage?", note: "N-BABBAGE-ARITHMETIC" },
  { q: "Where does the count of 7 March 1836 come from: a number card or the store?", note: "N-BABBAGE-CONTROL" },
  { q: "Under Model D, were the March 1836 drums universal with counts from number cards only?", note: "N-BABBAGE-DRUMS" },
  { q: "Card sets, the lever or a barrel: which did Babbage mean in July 1836?", note: "N-BABBAGE-DRUMS" },
  { q: "Which reading of Note G is right?", note: "N-BABBAGE-NOTE-G" },
  { q: "What do bare B, unlabelled parts and the Lock columns of Series F mean?", note: "N-BABBAGE-SERIES-F" },
  { q: "Did Babbage choose 201, 1021 or 999999 as tests?", note: "N-BABBAGE-201" },
  { q: "What did Bromley’s “super barrels” cover?", note: "N-BABBAGE-DRUMS" },
];
