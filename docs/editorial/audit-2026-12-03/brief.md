# Notebook readability audit: brief

You are auditing published research notebooks on a personal site (chrishayuk.com) for readability and story. **This is read-only work: do not edit any file in the site.** Write your result to the JSON file named in your task.

## What the site's owner wants

The notebooks should feel like **interactive essays about interesting discoveries**, with rigorous research available underneath for anyone who wants it. They should not feel like academic papers, technical documentation or AI-generated research reports. The reader should want to continue because they are curious about the answer, not because they are working through documentation.

Each notebook should have a narrative progression:

1. **Curiosity:** something interesting that makes the reader want to investigate.
2. **Context:** just enough background to understand the question.
3. **Experiment:** something the reader can run, change or explore.
4. **Discovery:** what happened, and why it matters.
5. **Evidence:** the detailed research supporting the conclusion.

There are three levels of reading:
- the main narrative (the "acts": conversational, short paragraphs, one idea each);
- the interactive figure (carries the information visually, with minimal, clear instructions);
- the research evidence (strips, refusals, sources: precise terms, dates, quotations, qualifications).

Detail belongs in the evidence level. The acts should open with a question, observation or discovery, never a dense chronology or a summary of every result. Technical terms should be explained on first use.

Do not just measure sentence length. Judge by these questions:
- Is the central question clear in the first few sentences?
- Does the reader know why it matters before the technical detail?
- Does each paragraph carry one idea?
- Could a curious newcomer follow it?
- Would it sound natural read aloud?

## What to read for each notebook

- **The published text:** `docs/editorial/audit-2026-12-03/ (originally a scratch folder): <ID>.json`. This is the latest published snapshot: `title`, `dek`, `abstract`, and `body`. In `body`, entries of kind `observation` are the acts (with `label` and `text`); `refusal` holds the limits; `question` holds the open questions; `connection` holds the links.
- **The page around the acts**, in the site worktree `/Users/christopherhay/chris-source/digital-estate/site-tt11`:
  - Find the notebook's component from `components/RecordPage.tsx`. Search for the record id; some ids are dispatched through lists such as `ecologyIds`.
  - Read that component for its chapter labels, figure labels, `note=`, `hint=` and instruction text, and its introduction aside.
  - Follow imports into the figure components only as far as you need to judge their instructions.
- **The conclusion:** `lib/notebook-conclusions.ts`, the entry for the id (`takeaway`, `scope`).

## Output (JSON, one object per notebook id)

```json
{
  "<ID>": {
    "title": "the title",
    "opening": "the first two sentences of the first act, quoted exactly",
    "opening_kind": "question | observation | discovery | chronology | summary | context",
    "progression": {"curiosity": "where, or missing", "context": "...", "experiment": "...", "discovery": "...", "evidence": "..."},
    "unexplained_terms": ["up to 6 terms used in the acts without explanation"],
    "longest_unbroken_act_words": 0,
    "figure_instructions": "one or two sentences: are the panels' instructions clear and minimal? quote one that is not, if any",
    "conclusion": "one sentence on the takeaway and scope text",
    "scores": {"hook": 1, "progression": 1, "newcomer_clarity": 1, "figure_instructions": 1, "conclusion": 1, "overall": 1},
    "strength": "one quoted passage that works, and why (or null)",
    "problem": "one quoted passage that shows the main problem, and why",
    "fixes": ["up to 3 concrete editorial fixes (wording, order, what to move into the strips); no new research"],
    "verification_disclaimer": "quote any remaining 'not checked by a person' style wording in the acts, dek, abstract, refusals or conclusion, or null"
  }
}
```

Scores are 1 (poor) to 5 (excellent). Be honest and comparative: use the full range, and do not give 4s by default. When you finish, reply with a 3-line summary: your strongest note, your weakest note, and the commonest problem.
