"use client";

import { useState } from "react";
import { BANDS, MULTIPLICAND, START, apply, figures, type BandKind } from "@/lib/babbage-mill-visual";
import { MCROPS } from "@/lib/babbage-mill-crops";

const SAY: Record<BandKind, string> = { add: `ADD ${MULTIPLICAND}`, step: "STEP UP" };

/** The reader recovers the multiplier: for each band, did the product gain the
 * multiplicand, or move one place up? The chart's own words confirm each answer;
 * the additions between the steps are the multiplier's figures. */
export function RecoverMultiplier() {
  const [got, setGot] = useState<BandKind[]>([]);
  const [miss, setMiss] = useState<BandKind | null>(null);
  const i = got.length, done = i === BANDS.length;
  const before = i === 0 ? START : BANDS[i - 1].product;
  const band = BANDS[Math.min(i, BANDS.length - 1)];
  const choose = (k: BandKind) => {
    if (k === band.kind) { setGot([...got, k]); setMiss(null); } else setMiss(k);
  };
  const figs = figures(got);
  const crop = MCROPS[band.crop];
  return <figure className="mv-recover" aria-label="Recover the multiplier from the products">
    <figcaption className="record-voice">FIND THE MULTIPLIER · 1028 × ? · F/018–019, 11 JANUARY 1836</figcaption>
    <ol className="mv-bands">
      {BANDS.map((b, k) => <li key={b.n} className={k < i ? "is-done" : k === i ? "is-now" : ""}>
        <span className="record-voice">BAND {b.n}</span>
        <strong>{k <= i || done ? (k === 0 ? START : BANDS[k - 1].product) : "······"} → {k < i ? b.product : k === i && !done ? b.product : "······"}</strong>
        <span className="mv-kind">{k < i ? SAY[got[k]] : ""}</span>
      </li>)}
    </ol>
    {!done ? <div className="mv-now">
      <p className="mv-ask">Band {band.n}: the product goes from <b>{before}</b> to <b>{band.product}</b>. Did the band add {MULTIPLICAND}, or step the figures up a place (× 10)?</p>
      <div className="mv-choices">
        {(["add", "step"] as BandKind[]).map(k => <button key={k} type="button" onClick={() => choose(k)}>{SAY[k]}</button>)}
      </div>
      {miss ? <p className="mv-miss" role="status">{SAY[miss]} would give {apply(miss, before)}, not {band.product}. Try the other.</p> : null}
      {i > 0 ? <p className="mv-said record-voice">BABBAGE WROTE IN BAND {BANDS[i - 1].n}: {BANDS[i - 1].words}</p> : null}
      {i === 1 ? <p className="mv-said">Here only the multiplier steps; the product is still zero.</p> : null}
      {crop ? <img className="mv-crop" src={crop.src} width={crop.width} height={crop.height} loading="lazy" alt={`${crop.shelfmark}: ${crop.shows}`}/> : null}
      <p className="record-voice mv-credit">{crop?.shelfmark.toUpperCase()} · SCIENCE MUSEUM GROUP COLLECTION · READING BY AN AI AGENT</p>
    </div> : <div className="mv-found">
      <p className="mv-ask">Babbage wrote in band 6: {BANDS[5].words}</p>
      <p className="mv-figs">Count the additions after each step: {figs.map((f, k) => <b key={k}>{f}</b>)}</p>
      <p className="mv-answer">The multiplier is <strong>{figs.join("")}</strong>, its highest figure first.</p>
      <img className="mv-crop mv-cover" src={MCROPS.cover.src} width={MCROPS.cover.width} height={MCROPS.cover.height} loading="lazy" alt={`${MCROPS.cover.shelfmark}: ${MCROPS.cover.shows}`}/>
      <p className="record-voice mv-credit">THE COVER OF F/018 · SCIENCE MUSEUM GROUP COLLECTION</p>
    </div>}
    <div className="mv-controls">
      <button type="button" onClick={() => { setGot(BANDS.map(b => b.kind)); setMiss(null); }} disabled={done}>SHOW ALL</button>
      <button type="button" onClick={() => { setGot([]); setMiss(null); }} disabled={!i}>START AGAIN</button>
    </div>
  </figure>;
}
