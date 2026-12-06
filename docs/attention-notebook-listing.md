# Listing the attention note

`N-ATTENTION` (`/notebook/it-knew-where-to-look-but-not-what-to-read`) is an [unlisted preview](previews.md): it resolves at its
own URL, with the preview notice, and appears in no index, feed or graph. It is the companion to the video *I Rebuilt AI Attention
to Understand How It Works*. Its source is the note's draft 0.7, fact-checked at 0.4, with the release facts brought up to date
(qlm-engine 0.2.1, LARQL 0.5.0).

Before it is listed: a review of act 11 and its strip by the Q-LM research record's owner, and a fact check of the page against
the repositories at pinned revisions.

To list it, in one commit:

1. Remove `visibility: "unlisted"` from `lib/attention-record.ts`.
2. Add it to a programme's `extra` list in `lib/publication-index.ts`, beside `N-Q-LM-SCALE` and `N-Q-LM-TRANSPLANT`.
3. Add `'N-ATTENTION': 'thematic',` to `lib/notebook-formats.ts`.
4. Add `'N-ATTENTION': [2, 5, 7, 8],` to `lib/notebook-objects.ts` (the passages on finding and reading, distance, the name, and
   looking).
5. Add this reviewed conclusion to `lib/notebook-conclusions.ts`:

```ts
 'N-ATTENTION': {
  takeaway: 'Attention built from three facts is three steps, find, weigh and read, and it is the core of a transformer’s. Made to learn on TinyStories, it predicted better than uniform attention by about a tenth of a bit per token once both had the same fitting, and learning only how far back to look got about 70% of that. What it read was the gist of a sentence, not a word: the read pushed Lily, Tim and Timmy alike, and forcing all attention onto the right name put it first in 5.6% of cases, against 35.2% for an ideal read. In GPT-2 small, changing what five induction heads read switched the answer; moving where one of them looked did not.',
  scope: 'Development results on one small model, one block reading fixed word vectors, trained a sentence at a time; the sealed set has not been read. Q-LM is not gradient-free and not competitive with transformers. The name experiments do not say whether identity is missing from the vectors or poorly decoded. The GPT-2 example is a selected case: ordinary word lists switched in 8 of 50.' },
```

6. Add this entry to `lib/legibility.ts`:

```ts
 "N-ATTENTION": {
  subject: "Attention built by hand as find, weigh and read, learned on TinyStories in a one-block language model, taken apart on a name it found and did not recall, and the same value and key changes made inside GPT-2 small",
  question: "Is a name’s identity missing from what attention reads, or present and poorly used?",
  searchTitle: "It Knew Where to Look, but Not What to Read: Attention Built by Hand, Learned, and Taken Apart",
  description: "A one-block language model learned where to look, mostly by distance, and still could not recall a name it had found. In GPT-2 small, changing what five induction heads read switches the answer; moving where one looks does not.",
  concepts: ["attention", "queries, keys and values", "Q-LM", "TinyStories", "induction heads", "activation patching", "GPT-2", "LARQL", "language models", "mechanistic interpretability"],
 },
```

These registries are tested against the listed notes only, which is why the entries wait here until then.
