import type { PublicationRecord } from "./types.ts";

/** The attention note: the companion to the video "I Rebuilt AI Attention to
 * Understand How It Works". Every number is from the results documents of the
 * linked repositories or from the published packages' own output, as collected
 * in the note's draft 0.7 and the video's replication guide. Development
 * results throughout; nothing here is a sealed test. */
const QLM = "https://github.com/chrishayuk/qlm";
const RESEARCH = "https://github.com/chrishayuk/q-lm";
const DOC = (name: string) => `${RESEARCH}/blob/main/docs/results/${name}`;
const STUDY = "https://github.com/chrishayuk/transformer-series/tree/main/studies/01-attention";
const GUIDE = "https://github.com/chrishayuk/transformer-series/blob/main/studies/01-attention/REPLICATE.md";
const LARQL = "https://github.com/chrishayuk/larql";

export const attentionRecord: PublicationRecord = {
  id: "N-ATTENTION",
  slug: "it-knew-where-to-look-but-not-what-to-read",
  kind: "notebook",
  title: "It knew where to look, but not what to read.",
  dek: "I built attention without starting from the transformer, made it learn from children’s stories, and took its predictions apart. It learned where to look. Asked to recall a name it had clearly found, it couldn’t, even when I made it look in exactly the right place.",
  abstract: "To understand why attention works, I built a small language model without assuming a transformer’s architecture, and made it learn. Its computation keeps three things apart: finding information, reading it, and using it to predict the next word. Its attention starts uniform and is learned from TinyStories with local gradients, one operation at a time, alternating with a refit of the prediction table; it is not gradient-free, and there is no end-to-end backpropagation. Learned attention improved prediction once the uniform baseline was given the same fitting, and a version that learned only how far back to look got about 70% of that gain. What it read was the gist of a sentence, not a specific word: across 54 names in 5 sentences, the earlier name usually had the best content score, yet the read pushed it no more than any other name. Removing the distance preference didn’t help, forcing all attention onto the name helped a little, and an ideal read made it the top name about a third of the time. In GPT-2 small, five induction heads copy a repeated token; changing what they read switches the answer, and moving where one of them looks does not. The model is an instrument for understanding attention, not a competitive language model.",
  created: "2026-12-01",
  version: "0.8",
  status: "OPEN",
  publication: "draft",
  visibility: "unlisted",
  authors: ["Chris Hay"],
  lineage: "THREE FACTS BY HAND → ATTENTION THAT LEARNS → THE NAME IT DID NOT COPY → THE SAME CHANGES INSIDE GPT-2",
  concepts: ["attention", "language-models", "causal-intervention", "model-representation", "induction-heads", "activation-patching"],
  related: ["N-Q-LM", "N-Q-LM-SCALE", "N-Q-LM-TRANSPLANT", "W-LARQL"],
  media: [],
  body: [
    { kind: "observation", label: "01 / WHY BUILD IT AGAIN", text: "Can you get to attention without starting from the transformer? I wanted to know why it works, not only that it does. So I started from the problem it solves: to predict the next word, a model has to work out which of the earlier words are useful. Then I built the smallest thing that could do that, made it learn, and took its predictions apart. Three steps turned out to be worth keeping separate. Finding: score every earlier word. Reading: take a weighted mixture of what those words hold. Using: turn what was read into a prediction. Most of what I learned came from the places where one of those steps worked and the next one didn’t.", references: [
      { label: "The video’s steps, with what each should print", url: GUIDE },
      { label: "The engine, chrishayuk/qlm", url: QLM },
    ] },
    { kind: "observation", label: "02 / FINDING IS NOT READING", text: "Take three pieces of information: a dog, the name Lily, the colour brown. Each has a key, which is how it is found, and a value, which is what you get back. The query is what you are looking for. Ask for a name, and the query matches the second key, so you read Lily. Now change that value to Max. The weights don’t move at all, and you read Max. Put it back and change the third key to say name too. Two keys match, the weight splits almost in half, and you read a mixture of Lily and brown. Attention doesn’t pick one value. It reads a mixture and decides how much of each. A key changes where you look; a value changes what you read.", references: [
      { label: "The study, panel 01: three facts", url: "/demos/attention?panel=toy" },
      { label: "Its source, compiled to WebAssembly", url: STUDY },
    ] },
    { kind: "observation", label: "03 / FOUR LINES", text: "In code it is three operations. Find: a dot product of the query with every key gives a score for each. Weigh: a softmax turns the scores into weights that add up to one. Read: multiply each value by its weight and add. That is the function a transformer calls attention, softmax(QKᵀ / √d) V, with the scaling left out. The difference is what goes in. A transformer makes its queries, keys and values from every word with learned matrices, in many heads and layers. My first version compares fixed word vectors through one learned matrix, reads the word’s own vector, and adds learned scores for how far back a word is. It is one block: one round of attention, then a prediction.", references: [
      { label: "attention_by_hand.py, the file built in the video", url: `${STUDY}/video` },
      { label: "A. Vaswani et al., “Attention is all you need”, 2017", url: "https://arxiv.org/abs/1706.03762" },
    ] },
    { kind: "observation", label: "04 / MAKING IT LEARN", text: "Every attention score in the model starts at zero, so at first it reads every earlier word equally. Learning asks one question of each word: if I had read more of you, would the prediction have been better? Words that would have helped get more weight next time. That calculation is a gradient, and it is local: it passes through the prediction table, which is held still, and then the table is refitted for the new attention. The two take turns. Nothing is trained end to end. The first version has 357 learned attention numbers, and was fitted on 15,000 sentences of TinyStories, with word vectors counted from 100,000.", references: [
      { label: "ATTENTION-SCALE-001, the first version at 100,000 sentences", url: DOC("attention-scale-001.md") },
      { label: "R. Eldan and Y. Li, TinyStories, 2023", url: "https://arxiv.org/abs/2305.07759" },
    ] },
    { kind: "observation", label: "05 / DISTANCE DID MOST OF THE WORK", text: "Did learning help? On sentences it had not seen, learned attention predicted the next word better than uniform attention, by about a tenth of a bit per token. My first comparison was unfair: the learned versions had their prediction table refitted more often than the uniform one. Giving the uniform version the same refits removed about a third of the gain, and the improvement stayed. Then the result I didn’t expect. A version that learned only how far back to look, with no content at all, got about 70% of the improvement. In the sentence about the dog running to the park, most of the attention lands on the last three words.", references: [
      { label: "ATTENTION-SCALE-001", url: DOC("attention-scale-001.md") },
      { label: "ATTENTION-LEARN-003: content on top of distance", url: DOC("attention-learn-003.md") },
    ] },
    { kind: "observation", label: "06 / WHAT IT READ", text: "What did it bring back? Not one word. The mixture it read sits closest to ran, hopped, to, could and walked: something like going somewhere. With that read, the model’s top guess for “the dog wanted to play with the cat, so the dog ran to the” is park, at 9.88%. Recompute the prediction with the read set to zero and park falls to 0.07%. So the read matters to the prediction. But look at what kind of thing it is. Every word the model reads is that word’s one fixed vector, the same wherever the word appears. I had given it a way to find information and almost no say over what the information was.", references: [
      { label: "The same lines in Python, with their output", url: GUIDE },
    ] },
    { kind: "observation", label: "07 / THE NAME IT DID NOT COPY", text: "Try a name. “The girl named Lily had a red ball, and every day the girl named”. The model says Lily, at 24.93%. It looks as if it remembered. It didn’t. The read adds about the same to every name: 2.59 to Lily, 2.60 to Tim, 2.51 to Timmy, and Tim isn’t in the sentence. The read helps the model say a name. It doesn’t help it say which name. And the model had found her: Lily has the best content score of the fourteen earlier words. She is eleven words back, though, so distance wins, and she gets 5.4% of the attention. I swapped 54 names into the same five sentences to check, and the read pushed the earlier name no more than any other.", references: [
      { label: "NAME-RECALL-001", url: DOC("name-recall-001.md") },
    ] },
    { kind: "observation", label: "08 / IS LOOKING ENOUGH?", text: "So I changed one stage at a time. Remove the distance preference, and the attention on the name doubles, but the name is still not recalled. Force all of the attention onto the name, and it helps only a little: the earlier name is ranked first in 5.6% of cases. Hand the model an ideal read for that name, a vector chosen to push it hardest, and it comes first about a third of the time. The experiment’s own rule, written before it ran, reads this as “routing suffices”, because the forced arm clears its threshold. I read it the other way, since the name is top so rarely, and both readings are in the results. Finding, reading and using are three different problems.", references: [
      { label: "NAME-RECALL-002, with both readings", url: DOC("name-recall-002.md") },
    ] },
    { kind: "observation", label: "09 / PREDICTION IS NOT WRITING", text: "A model that predicts better does not automatically write better. I gave each version the same hundred sentence openings and had two other language models score what they wrote. Learned attention wrote better than uniform, and distance alone again got most of the way. Against a one-layer, one-head transformer the judges disagreed; a four-head one was clearly ahead. Later, in a version with a memory of the story so far, I gave the prediction table twice the data. Its surprise fell from 4.1611 to 4.0819 bits per token. The judge’s score for its stories stayed at 6.171, unchanged to three decimal places.", references: [
      { label: "GENERATION-001 and its amendment", url: DOC("generation-001.md") },
    ] },
    { kind: "observation", label: "10 / THE SAME CHANGES INSIDE GPT-2", text: "How does a transformer copy a word? Give GPT-2 small a list of words that starts to repeat, and it predicts the word that followed last time: snake, at 96.68%. Five of its 144 attention heads do this. They are induction heads, described by Elhage, Olsson and others, not found by me. Capture what those five would read if the word had been red, put that into the original run, and GPT-2 says red, a word that isn’t in the prompt. The head I watched is still looking at snake. That is the Lily-to-Max change. Then the key change: make one head look at rice instead, and GPT-2 still says snake. The work is shared across heads.", references: [
      { label: "The GPT-2 experiments and their protocols", url: `${STUDY}/experiments` },
      { label: "N. Elhage et al., “A mathematical framework for transformer circuits”, 2021", url: "https://transformer-circuits.pub/2021/framework/index.html" },
      { label: "C. Olsson et al., “In-context learning and induction heads”, 2022", url: "https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html" },
    ] },
    { kind: "observation", label: "11 / WHAT CAME NEXT", text: "In the first version every occurrence of a word read the same. “She wanted to play” and “after the play” gave attention the same play. So the next version gives the current word a role that depends on what it is doing in the sentence, gives attention more to read about each word, fits the prediction table on twice the data, and lets attention and table take turns again. On the same development sentences it predicts a little better than a one-head transformer and is well behind a four-head one. Those transformers were small and briefly trained, so the lead may not hold. Writing is still its weak point. How the role is built is the next note.", references: [
      { label: "The day report of 2026-12-03: the later version and its comparisons", url: DOC("day-2026-12-03.md") },
      { label: "The transformers’ training budget, block-parity-001-controls", url: DOC("block-parity-001-controls.md") },
    ] },
    { kind: "connection", text: "Everything here can be run. One page lists every step from the video in order, with what you should see. The Python package is qlm-engine 0.2.1 (imported as qlm), which downloads and verifies both versions of the model; GPT-2 runs through LARQL 0.5.0.", links: [
      { href: "/demos/attention", label: "The interactive study: three facts, a sentence, Q-LM, and GPT-2 recorded" },
      { href: GUIDE, label: "Run every step yourself: REPLICATE.md" },
      { href: QLM, label: "Q-LM, the engine" },
      { href: RESEARCH, label: "The research record: protocols, results and tables" },
      { href: LARQL, label: "LARQL, for looking inside GPT-2" },
      { href: "/notebook/from-q-systems-to-q-lm", label: "The first Q-LM note" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "Every figure is a development result, on a split read many times while choices were made. The sealed confirmation set has not been read. The prediction table is fitted without a penalty and stopped early, so sizes depend on its starting point by about 0.05 bits at 10,000 sentences.",
      "Q-LM is not gradient-free, and it is not free of matrices or learned parameters. Its attention is fitted with the gradient of the prediction loss, passed through a frozen prediction table. What it avoids is a conventional multilayer network and end-to-end training.",
      "It is not competitive with transformers. The comparison models were one-layer, attention-only transformers trained for a fixed 6,000 steps; with four times the steps the four-head one gains 0.155 bits, and the one-head one was not run longer. The later version’s lead over the one-head transformer is a candidate for confirmation, not a finding.",
      "The 70% share for distance is a ratio of two separately fitted comparisons. It says how much distance alone achieves, not how the full model’s gain divides, and not that distance was learned first.",
      "The name experiments do not show whether a name’s identity is missing from its word vector or present and poorly decoded. They do not show that more than one attention operation, or more than one layer, is necessary. One design error is recorded: the sealed frames could not confirm the forced-attention arms, because with attention forced the model’s prediction depended only on the current word and the name.",
      "The generation scores are judgements by language models, not people, on single sentences or short story openings. No model here, including the transformers, writes a coherent multi-sentence story.",
      "In GPT-2 the snake list is a selected example: changing all five heads’ values switched the answer in 8 of 50 lists of ordinary words and 32 of 50 random-token sequences. A test of the upstream route, blinding one previous-token head, did not pass. Nothing here compares GPT-2’s mechanism with Q-LM’s beyond the two interventions.",
    ], principle: "Change one stage at a time, and keep the results that didn’t go my way." },
    { kind: "question", text: "Is a name’s identity missing from what attention reads, or present and poorly used?", status: "OPEN", detail: "Forcing attention onto the right word gave little recall, and an ideal read gave much more, so the limit is somewhere in what is read or in how the prediction table uses it. Refitting the table for recall, and letting the model learn what each word offers to be read, would separate the two. Neither has been tested under a protocol yet." },
  ],
  sources: [
    { title: "chrishayuk/qlm", url: QLM, note: "The engine, and the published Python package qlm-engine 0.2.1 with the checkpoints bc (the first version) and fr." },
    { title: "chrishayuk/transformer-series, studies/01-attention", url: STUDY, note: "The interactive study, the teaching file, the GPT-2 experiments E1 to E4 and REPLICATE.md." },
    { title: "chrishayuk/q-lm, docs/results/attention-scale-001.md", url: DOC("attention-scale-001.md"), note: "The first version at 100,000 sentences; the refit-matched uniform baseline is in docs/tables/u100k-refit3.json." },
    { title: "chrishayuk/q-lm, docs/results/attention-learn-003.md", url: DOC("attention-learn-003.md"), note: "Content on top of distance at 10,000 sentences." },
    { title: "chrishayuk/q-lm, docs/results/name-recall-001.md and name-recall-002.md", url: DOC("name-recall-002.md"), note: "54 names in 5 sentences, and one stage changed at a time, with the registered reading and the author’s." },
    { title: "chrishayuk/q-lm, docs/results/generation-001.md", url: DOC("generation-001.md"), note: "Generated sentences judged by two language models, with Amendment 1’s refit-matched uniform arm." },
    { title: "chrishayuk/larql", url: LARQL, note: "LARQL 0.5.0, which runs GPT-2 small as larql/gpt2 and makes the value and key interventions." },
    { title: "A. Vaswani et al., “Attention is all you need”, 2017", url: "https://arxiv.org/abs/1706.03762" },
    { title: "N. Elhage et al., “A mathematical framework for transformer circuits”, 2021", url: "https://transformer-circuits.pub/2021/framework/index.html" },
    { title: "C. Olsson et al., “In-context learning and induction heads”, 2022", url: "https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html" },
    { title: "K. Wang et al., “Interpretability in the wild”, 2022", url: "https://arxiv.org/abs/2211.00593" },
    { title: "S. Heimersheim and N. Nanda, “How to use and interpret activation patching”, 2024", url: "https://arxiv.org/abs/2404.15255" },
    { title: "R. Eldan and Y. Li, “TinyStories”, 2023", url: "https://arxiv.org/abs/2305.07759", note: "The training text, CDLA-Sharing-1.0." },
  ],
};
