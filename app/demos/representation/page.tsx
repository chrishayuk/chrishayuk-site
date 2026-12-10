import Link from "next/link";
import { RepresentationStudy } from "@/components/RepresentationStudy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("A word is not its representation: word vectors, in the browser", "Word vectors built from the company words keep, in your browser; a language model's real word vectors; the same word doing two jobs; and a name whose identity is in its vector but not used.", "/demos/representation"), robots: { index: false, follow: true } };

const REPO = "https://github.com/chrishayuk/transformer-series/tree/main/studies/02-representation";

export default function Page() {
  return <main id="main" className="publication-main representation-demo">
    <header className="index-intro">
      <p className="kicker record-voice">CHRIS HAY / DO LANGUAGE MODELS NEED NEURAL NETWORKS? / STUDY 02</p>
      <h1>A word is not<br/><em>its representation.</em></h1>
      <p className="dek">A word vector says who a word is: it is learned from the company the word keeps. It cannot say what the word is doing in this sentence, and words that keep similar company are not the same word. Similarity is not identity, and information a model represents is not always information it uses.</p>
      <p>Start by building word vectors yourself: edit the sentences and watch the neighbours move. Then <strong>Q-LM</strong>’s real word vectors, learned the same way from 100,000 TinyStories sentences. Then the same word doing two jobs, and the part of <strong>Q-LM</strong>’s state that tells them apart. Then a name: its vector knows which name it is, and the model still says another. Last, a game: a word hidden behind a made-up one, which <strong>Q-LM</strong> learns from a few sentences by counting, with no neural network, and then uses.</p>
      <div className="inline-links"><a className="text-link" href={REPO}>SOURCE ↗</a><a className="text-link" href={`${REPO}/experiments`}>THE EXPERIMENTS AND THEIR PROTOCOLS ↗</a><Link className="text-link" href="/demos/attention">STUDY 01: ATTENTION</Link><a className="text-link" href="https://github.com/chrishayuk/qlm">Q-LM ↗</a></div>
    </header>
    <RepresentationStudy/>
    <footer className="demo-provenance">
      <p className="record-voice">INTERACTIVE STUDY / FIVE PANELS LIVE, TWO RECORDINGS</p>
      <p>Five panels compute in your browser; two are recordings. Words as numbers (00) shows Q-LM FR’s vocabulary positions and its published word vectors. Count, weight, squeeze (01) runs the study’s own Python recipe (counts, PPMI, SVD), translated to JavaScript and checked against Python’s output. What my model learned (02) searches FR’s word vectors, all 8,525 of them. Same word, different job (03) and Similarity is not identity (04) are recordings: values taken from Q-LM FR (engine e955b97) by the study’s export script; nothing runs the model here. The six words in 03 were chosen before the run, and all six are shown; 04’s summary covers all 54 names of the name-recall test. The same word in context (06) adds episode one’s attention, reading only the words before bat, to the study’s small 3-number embeddings, and is checked against Python. YOU vs MY AI (05) is live: the hidden word’s vector is counted in your browser from the sentences shown, against FR’s own training statistics, and its next-word prediction is computed from FR’s readout; both are checked against Python. Its sentences are experiment E7’s registered draw 0, and its three words were picked after E7’s frozen run; the panel gives each word’s rate over 20 draws.</p>
      <details><summary>Sources</summary><p className="record-voice">
        J. R. FIRTH, A SYNOPSIS OF LINGUISTIC THEORY, 1957<br/>
        K. W. CHURCH AND P. HANKS, WORD ASSOCIATION NORMS, MUTUAL INFORMATION, AND LEXICOGRAPHY, 1990<br/>
        O. LEVY AND Y. GOLDBERG, NEURAL WORD EMBEDDING AS IMPLICIT MATRIX FACTORIZATION, 2014<br/>
        L. R. RABINER, A TUTORIAL ON HIDDEN MARKOV MODELS, 1989<br/>
        J. BERKO, THE CHILD’S LEARNING OF ENGLISH MORPHOLOGY, 1958<br/>
        R. ELDAN AND Y. LI, TINYSTORIES, 2023 (CDLA-SHARING-1.0)<br/>
        STUDY GITHUB.COM/CHRISHAYUK/TRANSFORMER-SERIES · ENGINE GITHUB.COM/CHRISHAYUK/QLM
      </p></details>
    </footer>
  </main>;
}
