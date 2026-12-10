import type { PublicationRecord } from "./types.ts";

/** The representation note: the companion to episode two, "Why AI Needs More Than Word Embeddings". Every number
 * is from the results documents of study 02 (chrishayuk/transformer-series, studies/02-representation), run on the
 * published checkpoints bc and fr. The Python package qlm-engine 0.2.2 and qlm main e955b97 give identical figures.
 * Development results throughout; nothing here is a sealed test. The GPT-2 part is pending (E4). */
const QLM = "https://github.com/chrishayuk/qlm";
const STUDY = "https://github.com/chrishayuk/transformer-series/tree/main/studies/02-representation";
const EXP = `${STUDY}/experiments`;
const RESULTS_E1_E2 = "https://github.com/chrishayuk/transformer-series/blob/main/studies/02-representation/experiments/results.md";
const RESULTS_E3_E6 = "https://github.com/chrishayuk/transformer-series/blob/main/studies/02-representation/experiments/results-E3-E6.md";

export const representationRecord: PublicationRecord = {
  id: "N-REPRESENTATION",
  slug: "it-knew-who-she-was-and-said-max",
  kind: "notebook",
  title: "It knew who she was, and said Max.",
  dek: "The last note ended on a question: was the name missing from what attention read, or there and unused? I measured it. Lily’s vector is not just like other names: part of it is hers. The model uses that part, but only faintly, and a louder push shared by every name drowns it out.",
  abstract: "A word vector is learned from the company a word keeps, and it is the same in every sentence. I built word vectors from co-occurrence counts, PPMI and SVD, first on eight sentences and then, at the scale of 100,000 TinyStories sentences, in the small language model Q-LM. Its neighbours are sensible: lily sits among other names, and play among other verbs. Q-LM’s second version adds a role that depends on what the current word is doing in its sentence: for six words chosen before the run, the same word in two different jobs got roles far apart, and in the same job close together, six times out of six. It did not fix the name: across 54 names in 5 sentences neither version recalls which name came earlier, and with all attention forced onto the name the model now ranks it first for none of them. So I asked whether the name is in its vector. It is: after removing the average name, each name’s deviation from it is at least 29% as long as the name’s vector (41% at the median), and the 54 centred vectors span 53 independent directions, the maximum possible after centring. Read through the model’s prediction table, that deviation does push the right name up, by about half a logit, but the part all names share favours some names over others by nearly a whole logit. Read Lily’s whole vector, and among the 54 names that read favours max; lily comes 26th. The name-specific information is represented and it contributes, but it is overwhelmed.",
  created: "2026-12-10",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  visibility: "unlisted",
  authors: ["Chris Hay"],
  lineage: "THE COMPANY A WORD KEEPS → THE SAME WORD, TWO JOBS → THE NAME, AGAIN → SIMILAR IS NOT THE SAME → REPRESENTED IS NOT USED",
  concepts: ["language-models", "model-representation", "causal-intervention", "residual-stream"],
  related: ["N-ATTENTION", "N-Q-LM", "N-Q-LM-SCALE"],
  media: [],
  body: [
    { kind: "observation", label: "01 / WHERE THE LAST NOTE ENDED", text: "My model said Lily. “The girl named Lily had a red ball, and every day the girl named” gave lily at 24.93%. Then I called her Mia, and it still said lily, at 26.06%. It had never been remembering her name; it was guessing a popular one. The last note ended on a question I couldn’t answer: is a name’s identity missing from what attention reads, or present and poorly used? To answer it, I first had to understand what a word’s vector holds, and what it can’t.", references: [
      { label: "The last note: it knew where to look, but not what to read", url: "/notebook/it-knew-where-to-look-but-not-what-to-read" },
    ] },
    { kind: "observation", label: "02 / THE COMPANY A WORD KEEPS", text: "A word vector says who a word is, learned from the company it keeps. Count, for every word, the words that appear within two of it. Keep the company that is more common than chance would give, with pointwise mutual information. Then squeeze each row into a few numbers with a singular value decomposition. On eight short sentences that is enough for cat to land beside dog and lily beside tom. Add one sentence with a word I made up, “the wug chased the ball”, and the wug lands beside dog and cat. Nothing told it what a wug is, only what a wug did.", references: [
      { label: "The study, panel 01: build the vectors yourself", url: "/demos/representation?panel=company" },
      { label: "embeddings.py, the file typed in the video", url: `${STUDY}/python` },
      { label: "K. W. Church and P. Hanks, “Word association norms, mutual information, and lexicography”, 1990", url: "https://aclanthology.org/J90-1003/" },
    ] },
    { kind: "observation", label: "03 / WHAT MY MODEL LEARNED", text: "Q-LM’s word vectors are built the same way, from 100,000 TinyStories sentences, 64 numbers each. Cat’s nearest words are dog, bird, bear, rabbit and mouse. Ran sits with walked, hopped and skipped. Lily’s nearest are sue, tim, max, mia and anna: other names. Her vector says “a name”. Play’s nearest are sit, draw, write, sleep and travel, all verbs: every play the model ever saw was counted into one vector, and the verb won. The play you watch from the audience is in there somewhere, folded in.", references: [
      { label: "The study, panel 02: any word in the model’s vocabulary", url: "/demos/representation?panel=learned" },
      { label: "E1, six words chosen before the run", url: RESULTS_E1_E2 },
      { label: "O. Levy and Y. Goldberg, “Neural word embedding as implicit matrix factorization”, 2014", url: "https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization" },
    ] },
    { kind: "observation", label: "04 / THE SAME WORD, TWO JOBS", text: "So the second version of the model gives the current word a role as well: a running guess, updated word by word from the left, about what job the word is doing, learned from sentences with the Baum–Welch algorithm. It is a hidden Markov model, not a neural network. In “she wanted to play” and “after the play” the word vectors are identical, and the roles have almost nothing in common: a similarity of −0.033, about zero. In “every day they play”, the same job after different words, the role is almost the same again, 0.996. I chose six words before running it: play, watch, fly, light, smile, park. All six behaved this way.", references: [
      { label: "The study, panel 03: same word, different job", url: "/demos/representation?panel=play" },
      { label: "E2, its protocol frozen before the run", url: RESULTS_E1_E2 },
      { label: "L. R. Rabiner, “A tutorial on hidden Markov models”, 1989", url: "https://doi.org/10.1109/5.18626" },
    ] },
    { kind: "observation", label: "05 / DID IT FIX LILY?", text: "No. The new model says lily for Lily at 28.60% and for Mia at 29.02%. Across the same 54 names in the same 5 sentences as the last note, it pushes the earlier name no more than any other: +0.017 logits, with an interval from −0.101 to +0.138, and the earlier name is the top name in at least three of the five sentences for 1 name of 54. The role belongs to the current word. What attention reads about an earlier word is still that word’s one vector. And forcing all of the attention onto the name doesn’t rescue it: it is the top name for none of the 54.", references: [
      { label: "E3: the 54-name test on both versions", url: RESULTS_E3_E6 },
    ] },
    { kind: "observation", label: "06 / SIMILAR IS NOT THE SAME", text: "Is Lily’s identity in her vector at all? Her nearest neighbours are so close that it looked as though it might not be. But cosine similarity measures direction, not difference. Take the average of the 54 name vectors away from each name. What is left, the name’s deviation from the average name, is at least 29% as long as the name’s vector, 41% at the median, and for one rare name, teddy, as long as the vector itself. That is a ratio of lengths, not a share of the information. The 54 centred vectors span 53 independent directions: the 54 deviations add up to zero, so 53 is the most there can be. A prediction table could, in principle, tell every one of them apart. The deviation is name-specific information; it is not necessarily a pure code for identity.", references: [
      { label: "The study, panel 04: similarity is not identity", url: "/demos/representation?panel=identity" },
      { label: "E6, its protocol frozen before the run", url: RESULTS_E3_E6 },
    ] },
    { kind: "observation", label: "07 / REPRESENTED IS NOT USED", text: "When attention reads a name, it reads that name’s vector, and the model’s prediction table turns it into a push on every word. This is that push alone, ranked among the 54 names; it is not the model’s whole next-word prediction, which adds the current word and its role. Read only Lily’s deviation, and lily comes second of the 54. Read her whole vector, as attention would, and lily comes 26th: the read favours max. Across all 54 names the deviation pushes the right name up by about half a logit, +0.49 [+0.33, +0.67], but the part every name shares pushes some names harder than others, with a spread of 0.94 logits, and max hardest of all. So the right name comes first for 3 of 54 from the deviation alone and for none from the whole vector. The name-specific information is used: it contributes a real push. But that contribution is overwhelmed by the shared one. Represented is not the same as used well.", references: [
      { label: "E6", url: RESULTS_E3_E6 },
    ] },
    { kind: "observation", label: "08 / WHAT COMES NEXT", text: "That is one contributing mechanism, not the whole story: in the model as it is, attention rarely lands on the name in the first place, a median of 2.7% of it. GPT-2 small does recall names. In one exploratory sentence, changing only the word before the name, “named” to “called”, moved its confidence a long way; that is a single pilot, not a result, and whether it holds is part of what the next experiment measures. It asks GPT-2 the questions my model raised: where does the context first show up in the name’s representation, and where is it first used? Is the name’s identity still there, layer by layer, and used? Is what recall needs held in one place or spread across positions and heads? The protocol is written; the runs wait on a release of the instrument.", references: [
      { label: "E4, the GPT-2 protocol (a draft, not yet frozen)", url: `${EXP}/protocol-E4-draft.md` },
    ] },
    { kind: "connection", text: "Everything here can be run. The study page builds word vectors in your browser and searches the model’s real ones; the experiments are scripts with their protocols, frozen before they ran. The Python package is qlm-engine (imported as qlm), which downloads and verifies both versions of the model.", links: [
      { href: "/demos/representation", label: "The interactive study: the company a word keeps, the model’s word vectors, the same word in two jobs, and a name" },
      { href: EXP, label: "The experiments, their protocols and results" },
      { href: QLM, label: "Q-LM, the engine" },
      { href: "/demos/attention", label: "Study 01: attention" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "Every figure is a development result on published checkpoints. The six words in the role experiment were chosen by hand, before the run, and are a demonstration with a registered rule, not a measure of how often the role separates word senses.",
      "The role mostly follows the word before: “to” makes a word look like a verb, “the” like a noun. It is what a left-to-right guess can see. It is not understanding, and not part of speech, which is only my label for the jobs.",
      "A separated role does not always change the prediction: for smile and light the next words barely differ between jobs.",
      "The deviation from the average name is name-specific information, not proven to be identity and nothing else. E6 shows a contributing mechanism, not a full account of name recall, and says nothing about what a differently trained prediction table would do; none was trained here.",
      "In the toy corpus the wug’s nearest words, dog and cat at 0.959, beat the next, rug at 0.957, by a small margin, and only at the defaults: a window of two words and three dimensions. It shows distributional learning on eight sentences, not that a computer knows what an animal is.",
      "Nothing here is about GPT-2 yet. The GPT-2 protocol is a draft, and the one-sentence figures that shaped it are not results.",
      "Q-LM is not gradient-free, and it is not competitive with transformers. It is an instrument for understanding them.",
    ], principle: "Measure the question before answering it, and say which failure it is." },
    { kind: "question", text: "Where does GPT-2 write the context that lets it find a name, and is the name’s identity there and used at each layer?", status: "OPEN", detail: "The protocol separates measuring a difference in a representation from showing that the model uses it: comparisons against a floor for the first, and patches from a matched sentence for the second, at the name, at the word before it, and at both names together. It is frozen before the confirmation run." },
  ],
  sources: [
    { title: "chrishayuk/transformer-series, studies/02-representation", url: STUDY, note: "The interactive study, embeddings.py, the experiments E1 to E6 with their protocols, and the E4 draft." },
    { title: "chrishayuk/qlm", url: QLM, note: "The engine, and the Python package qlm-engine with the checkpoints bc (the first version) and fr (the model now)." },
    { title: "J. R. Firth, “A synopsis of linguistic theory, 1930–1955”, 1957" },
    { title: "K. W. Church and P. Hanks, “Word association norms, mutual information, and lexicography”, 1990", url: "https://aclanthology.org/J90-1003/" },
    { title: "O. Levy and Y. Goldberg, “Neural word embedding as implicit matrix factorization”, 2014", url: "https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization" },
    { title: "L. R. Rabiner, “A tutorial on hidden Markov models and selected applications in speech recognition”, 1989", url: "https://doi.org/10.1109/5.18626" },
    { title: "J. Berko, “The child’s learning of English morphology”, 1958", note: "The wug." },
    { title: "K. Ethayarajh, “How contextual are contextualized word representations?”, 2019", url: "https://arxiv.org/abs/1909.00512" },
    { title: "C. Olsson et al., “In-context learning and induction heads”, 2022", url: "https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html" },
    { title: "R. Eldan and Y. Li, “TinyStories”, 2023", url: "https://arxiv.org/abs/2305.07759", note: "The training text, CDLA-Sharing-1.0." },
  ],
};
