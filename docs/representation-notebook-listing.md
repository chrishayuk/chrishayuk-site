# Listing the representation note

`N-REPRESENTATION` (`/notebook/it-knew-who-she-was-and-said-max`) is an [unlisted preview](previews.md): it resolves at its own
URL, with the preview notice, and appears in no index, feed or graph. It is the companion to episode two, *Why AI Needs More
Than Word Embeddings*, and to the study at `/demos/representation`. Its figures are from study 02's results documents
(chrishayuk/transformer-series, `studies/02-representation/experiments/`), on the published checkpoints bc and fr.

Before it is listed:
- chrishayuk/transformer-series #7 and #8 are merged, so every link to the study resolves;
- act 08 is updated with the GPT-2 results (E4), or kept as a pointer if the video ships first;
- a fact check of the page against the study at a pinned revision.

To list it, in one commit:

1. Remove `visibility: "unlisted"` from `lib/representation-record.ts`.
2. Add it to a programme's `extra` list in `lib/publication-index.ts`, beside `N-ATTENTION`.
3. Add `'N-REPRESENTATION': 'thematic',` to `lib/notebook-formats.ts`.
4. Add `'N-REPRESENTATION': [1, 3, 5, 6],` to `lib/notebook-objects.ts` (the company a word keeps, two jobs, similar is not
   the same, represented is not used well).
5. Add a reviewed conclusion to `lib/notebook-conclusions.ts`:

```ts
 'N-REPRESENTATION': {
  takeaway: 'Word vectors learned from the company words keep put lily among other names and play among verbs, the same in every sentence. A role that depends on the sentence told the same word’s two jobs apart for six words out of six, but did not fix name recall: neither version of the model recalls which of 54 names came earlier. The name’s vector does carry it: after removing the average name, each deviation is at least 0.29 of its vector’s length (0.41 at the median), and the 54 centred vectors span 53 independent directions, the maximum possible. Read through the prediction table and ranked among the 54 names, that deviation pushes the right name by about half a logit while the shared part varies by nearly one, so Lily’s whole vector favours max. The name-specific information contributes, and is overwhelmed.',
  scope: 'Development results on published checkpoints of one small model. The six role words were chosen by hand before the run. The deviation is name-specific information, not proven pure identity; this is a contributing mechanism, not a full account of name recall. No differently trained prediction table was tested. The GPT-2 experiment is pending.' },
```

6. Add this entry to `lib/legibility.ts`:

```ts
 "N-REPRESENTATION": {
  subject: "Word vectors built from co-occurrence, a sentence-dependent role in a small language model, and a measurement of whether a name’s identity is in its vector and used",
  question: "Where does GPT-2 write the context that lets it find a name, and is the name’s identity there and used at each layer?",
  searchTitle: "It Knew Who She Was, and Said Max: Word Vectors, Roles, and a Name Represented but Not Used",
  description: "Word vectors learned from the company words keep, the same word doing two jobs, and a name whose identity is in its vector but drowned out when the model reads it back.",
  concepts: ["word vectors", "PPMI", "SVD", "hidden Markov models", "Q-LM", "TinyStories", "name recall", "language models", "representation"],
 },
```

These registries are tested against the listed notes only, which is why the entries wait here until then.
