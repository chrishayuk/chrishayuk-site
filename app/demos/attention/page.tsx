import { AttentionPlayground } from "@/components/AttentionPlayground";
import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("Finding is not reading: attention, in the browser", "Attention built by hand, a language model with no neural network that needed the same split, and recorded runs of GPT-2 small: where a head looks and what it reads are separate operations, and each can be changed separately.", "/demos/attention"), robots: { index: false, follow: true } };

const REPO = "https://github.com/chrishayuk/transformer-series/tree/main/studies/01-attention";

export default function Page() {
  return <main id="main" className="publication-main attention-demo">
    <header className="index-intro">
      <p className="kicker record-voice">CHRIS HAY / DO LANGUAGE MODELS NEED NEURAL NETWORKS? / STUDY 01</p>
      <h1>Finding is not reading,<br/><em>attention by hand.</em></h1>
      <p className="dek">Attention does two jobs. Queries scored against keys decide where to look; values decide what is read from there. They can be changed separately. Change a value and only what is read changes. Change a key and the weights move, so what is read can change too.</p>
      <p>Start with three facts and change the query, a key or a value. Then a sentence, searched by one thing and read by another. Then <strong>Q-LM</strong>, a language model that learns by counting, not by gradient descent: type your own sentence and step through each pass with <strong>←</strong> and <strong>→</strong>. Last, GPT-2 small: change what five of its heads read, or where one of them looks, and see what it predicts. Under each panel is the code that runs it.</p>
      <div className="inline-links"><a className="text-link" href={REPO}>SOURCE ↗</a><a className="text-link" href={`${REPO}/experiments`}>THE EXPERIMENTS AND THEIR PROTOCOLS ↗</a><a className="text-link" href="https://github.com/chrishayuk/qlm">Q-LM ↗</a><a className="text-link" href="https://github.com/chrishayuk/larql">LARQL ↗</a></div>
    </header>
    <AttentionPlayground/>
    <footer className="demo-provenance">
      <p className="record-voice">INTERACTIVE STUDY / TWO PANELS LIVE, ONE LIVE ENGINE, ONE RECORDING</p>
      <p>The first two panels run attention as written in Rust and compiled to WebAssembly, in your browser. The third runs Q-LM’s own working graph, qlm-graph at release trace-golden-v1, with a lift table learned by counting word pairs in 300 TinyStories stories; it reproduces the trace published with that release exactly, and nothing you type is sent anywhere. The fourth is a recording: GPT-2 small does not run here. Its numbers come from runs made with LARQL, replayed as they were recorded, and the list shown is one selected example. Across 50 word lists, changing what five heads read switched the answer in 8; across 50 random-token sequences, in 32. Moving where one head looked changed the answer in none of 50.</p>
      <details><summary>Sources</summary><p className="record-voice">
        N. ELHAGE ET AL., A MATHEMATICAL FRAMEWORK FOR TRANSFORMER CIRCUITS, 2021<br/>
        C. OLSSON ET AL., IN-CONTEXT LEARNING AND INDUCTION HEADS, 2022<br/>
        K. WANG ET AL., INTERPRETABILITY IN THE WILD, 2022<br/>
        R. ELDAN AND Y. LI, TINYSTORIES, 2023 (CDLA-SHARING-1.0)<br/>
        STUDY GITHUB.COM/CHRISHAYUK/TRANSFORMER-SERIES · ENGINES GITHUB.COM/CHRISHAYUK/QLM, GITHUB.COM/CHRISHAYUK/LARQL
      </p></details>
    </footer>
  </main>;
}
