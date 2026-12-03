# Notebook editorial register

This register records the notebooks' editorial state: the principles, each assessment, the priorities that follow from it, and what has been revised since. Add to it; don't rewrite earlier entries.

## The approach

> Find something puzzling. Make it executable. Let the reader explore it. Explain what we learned.

The notebooks are interactive essays about interesting discoveries, with the rigorous research underneath for anyone who wants it. They are not academic papers, technical documentation or research reports.

**Narrative progression.** Each notebook should move through five stages:
1. **Curiosity:** something puzzling that makes the reader want to investigate.
2. **Context:** just enough background to understand the question.
3. **Experiment:** something the reader can run, change or explore.
4. **Discovery:** what happened, and why it matters.
5. **Evidence:** the detailed research behind the conclusion.

**Three levels of reading:**
- **The acts:** conversational, short paragraphs, one idea each. They open with a question, an observation or a discovery, and explain each term where it first appears.
- **The interactive figure:** it carries the information. Its instructions give one action and one thing to notice.
- **The evidence:** strips, refusals and sources. This is where precise terms, dates, quotations, theorem names and qualifications live.

**Judging a notebook.** Shortening the text is not the aim. Ask instead:
- Is the central question clear in the first few sentences?
- Does the reader know why it matters before the technical detail?
- Does each paragraph carry one idea?
- Could a curious newcomer follow it?
- Does it sound natural read aloud?

**Standing rules:**
- Describe the method once, where the evidence is. Keep each specific uncertainty (an ambiguous mark, an incomplete reading, an alternative reading).
- Never imply a check that has not happened. Don't write that a reading is "unchecked by a person"; attributing it to an AI agent is fine.
- Published snapshots and their revision summaries are history and are not edited. Every change to a published note goes in a new version, cut in the same commit.
- `tests/manuscript-snapshot.test.ts` fails if a published note's manuscript differs from its latest snapshot.

## Reference notebooks

No single note is the template. Each of these shows one quality worth combining:

| Notebook | What to learn from it |
|---|---|
| Mouse | Narrative progression; clear interactive instructions |
| BASIC | A strong conclusion; accessible explanation |
| The World Remembers | An opening question |
| TPK | Concrete experiments with outcomes a reader understands |
| Recovery | Worked examples the reader can verify |
| Q-systems next token | Explaining a result through contrasting behaviour ("The two fail in opposite ways.") |
| Rhind papyrus (Problem 27 steps) | One action and one observation per interactive step |

## Assessment 1, 2026-12-03

- **Scope:** 32 published notebooks: every published notebook outside the Babbage collection, plus Babbage's Mill and 201. The other seven Babbage notes had just been revised (1.2; Ten Turns 1.1).
- **Method:** three reviewing agents, each given the same brief (`audit-2026-12-03/brief.md`). Each read the latest published snapshot, the page component around the acts, and the notebook conclusion.
- **Results:** per-note results, with quoted openings, scores and up to three fixes each, are in `audit-2026-12-03/*.json`.
- **Caveat:** the scores are qualitative judgements by three reviewers, not a calibrated measurement. Treat the bands as meaningful and the order within a band as rough.

| Overall | Count | Notebooks |
|---|---|---|
| 5 | 0 | — |
| 4 | 10 | BASIC, Mouse, Machine Link, The World Remembers, Recovery, Machine Discovery, TPK, Machine Capability, Q-systems next token, Böhm |
| 3 | 15 | ALGOL 60, Atlas Autocode, Inheritance, Rhind papyrus, CPL, Machine Recognition, Nine Chapters 124, Absys, Q-systems possibilities, JOSS, Machine Motivation, Q-systems, Turing ACE, IPL-V, George |
| 2 | 6 | Laning–Zierler, Q-LM scale, Q-LM transplant, Babbage 201, Nine Chapters, Q-LM |
| 1 | 1 | Babbage Mill |

(The first report of this assessment said 31 notebooks and 14 in band 3; it miscounted. There are 32, and 15 in band 3.)

**Common problems:**
- **Openings.** About two-thirds of the notes open with dates, institutions, background or a recap of the previous experiment; only three of 32 open with a question. The hook often lives only in the title.
- **Evidence-level detail in the acts.** Counts, run codes, model versions, p-values, review history and page-by-page inventories belong in the strips.
- **Long acts.** Most notes outside the machine and ecology series have an act over 200 words; the longest are Nine Chapters (435) and Mill (396).
- **No interactive figure.** The three Q-LM notes have only static panels that point to repository files; 201 has no figure at all.

### Priorities

Ordered by editorial weakness and the importance of the research:

1. **Babbage Mill (1).** Open with the missing multiplier ("The multiplier, 201, is never written in the table") and let the reader recover it.
2. **Babbage 201 (2).** Show the three manuscripts together. Let the reader explore the recurring number before the statistics.
3. **The three Q-LM notes (2).** These need interactive demonstrations grounded in the existing experiments, not just simpler prose; they will be visited by readers of the transformer explainer videos.
   - *From Q-systems to Q-LM:* enter a sequence and inspect the competing continuations.
   - *The language model that gets smaller as it learns:* explore how the representation changes as examples are learned.
   - *Transplant:* compare original and edited representations and their predictions.
4. **Nine Chapters (2).** Lead with the mathematical puzzle and the counting-board experiment. The commentators come afterwards, and the Chinese terms are explained where they first appear.
5. **Laning–Zierler (2).** Bring the decisive Whirlwind evidence forward; keep the title, and shorten the abstract.

Status, 2026-12-03: Mill (1.3) and 201 (1.2) revised. Mill 1.4 follow-ups are listed under subsequent assessments. Q-LM is next.

After each revision, a fresh reviewer reads the note as a curious newcomer and the result is recorded below.

### Factual slips found by the assessment

Each was checked against the note's own acts and figures before it was fixed.

| Note | Finding | Status |
|---|---|---|
| Böhm | The conclusion said "four slips in its printed text … the fourth had been reported in 1976". The acts say two errors were found by running it, the third is Knuth and Trabb Pardo's 1976 report (the fix is this note's own), and the fourth is a change only this reconstruction needs. | Fixed in the conclusion (live; conclusions are not snapshotted) |
| JOSS | The conclusion left out the story the title promises: Shaw added "I" to the messages "to reinforce the model". | Fixed in the conclusion |
| George | Act 04's example (a subroutine call) differs from the runner beside it (a merged number in a formula). They are two cases of one pitfall, but the act didn't say so. Bare "(07)" cross-references. | 1.3 |
| Mouse | Act 06 said "This bug…" without describing it. | 1.3 |
| Q-LM transplant | A sentence in act 07 began in lower case. | 1.1 |

## Revisions

| Date | Note | Version | What changed |
|---|---|---|---|
| 2026-12-02 | Collection overview, Before the Punched Card, Arithmetic, Computational control, Series F, Note G | 1.2 (overview unversioned) | Readability pass: each opens with a question; terms explained where they first appear; detail moved to the strips; the review disclaimer removed |
| 2026-12-02 | Mill, 201 | 1.2, 1.1 | Disclaimer removal only |
| 2026-12-03 | Ten Turns of the Hand | 1.1 | 1.0 baseline restored after an accidental revert; opens with the puzzle of operation 2 |
| 2026-12-03 | George, Mouse, Q-LM transplant | 1.3, 1.3, 1.1 | Corrections from Assessment 1 |
| 2026-12-03 | Babbage Mill | 1.3 | Visual and readability re-edit. It opens with the missing multiplier, which the reader recovers from the six products. Eleven manuscript crops; a question and RECORD/MODEL/PROOF/OPEN strips on every chapter; fact-checked (3 must-fix, applied) |
| 2026-12-03 | Babbage 201 | 1.2 | Visual and interactive re-edit. It opens with the three January 1836 calculations side by side, each with its sheet; a calculator runs them figure by figure and shows which path each figure takes; a grid of all 900 three-figure numbers shows how rare 201 is; the survey's sensitivity table becomes two choices the reader can change. Four new crops. Fact-checked (2 must-fix, 6 should-fix, 6 minor, all applied; the must-fixes were a contradictory caveat at p ≈ 0.048 and "nothing else on the cover" where only the title region was read). Verdict, counts and p values unchanged |

## Subsequent assessments

(Record each fresh-reader review here: note, version, reviewer, scores, and what changed as a result.)

| Date | Note | Version read | Reviewer | Hook | Progression | Clarity | Figures | Conclusion | Overall | What changed |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 | Babbage Mill | 1.3 draft | Fresh agent, page text only | 4 | 2 | 2 | 3 (puzzle 5, simulator 2) | 3 | 3 (was 1 in Assessment 1) | Glosses for Ver and running up; an instruction line for the simulator; plain-language bolting and unknowns acts, with the detail moved to OPEN strips; a closing sentence answering the opening question. Not done: moving the bolting chapter later, since act labels are anchors |
| 2026-12-03 | Babbage Mill | 1.3 as published | Second fresh agent, the live page, interactives played at 1280 and 390 px | 3 | 3 | 2 | puzzle 3, simulator 2, bolting chapter 2 | 3 | 2.5 | Recorded separately from the draft review above. With the interactives played, the puzzle scored lower than on the page text: the page computes 2, 0, 1 for the reader instead of asking. The simulator's counter is never seen running up, its final product shows before the run, and its rows clip at 390 px. The bolting chapter still lacks a reason to care. To do in Mill 1.4: the reader enters the multiplier; simulator fixes; a bridge sentence for bolting; the missing ablation in chapter 2's figure. The working-passage selection now includes the controller passage. |
| 2026-12-03 | Babbage 201 | 1.2 draft | Fresh agent, local build, interactives played at 1280 and 390 px | 3 | 3 | 2 | 4 (calculator strong; grid feedback thin) | 4 (honesty of the result 5) | 3 (was 2 in Assessment 1) | Before publication: the machine and its mill defined in act 01; Fisher's test and p explained in plain words; "hits" renamed expected matches; the status box moved below the three calculations; the grid says which figure a number lacks; act 06 says 999999 goes against the prediction only when counted as mechanical; the duplicate "what would settle it" strip removed; "coding agent" in the closing made "AI agent" |
