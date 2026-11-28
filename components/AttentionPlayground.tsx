"use client";

import { useEffect, useRef } from "react";

/**
 * FIND is not READ, in the page: constructed attention and Q-LM's working
 * graph running in the browser, and recorded runs of GPT-2 small replayed.
 *
 * The playground is public/demos/attention/playground.js, copied from
 * chrishayuk/transformer-series, studies/01-attention/web/, with
 * findread.wasm, worker.js, wasi.js, source.json and gpt2-recorded.json beside
 * it; its styles are app/attention-demo.css, copied from web/playground.css.
 * It has no framework; this component loads it and gives it an element.
 * Rebuild it there (node web/build.mjs, sh tests/run.sh) and copy it across,
 * rather than editing it here.
 */

type Mounted = { destroy: () => void };
type Module = { mountPlayground: (host: HTMLElement, options: object) => Mounted };

const MODULE = "/demos/attention/playground.js";
const PANELS = ["toy", "lily", "qlm", "gpt2"];

export function AttentionPlayground() {
  const host = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let mounted: Mounted | null = null;
    let gone = false;
    // A full address, worked out in the browser, so that no bundler takes it
    // for one of its own modules: the file is served as it is.
    const address = new URL(MODULE, window.location.origin).href;
    import(/* webpackIgnore: true */ /* @vite-ignore */ address).then((module: Module) => {
      if (gone || !host.current) return;
      const asked = new URLSearchParams(window.location.search).get("panel")?.split(",").filter(p => PANELS.includes(p));
      mounted = module.mountPlayground(host.current, { panels: asked?.length ? asked : PANELS, theme: "light" });
    }).catch(() => {
      if (host.current) host.current.textContent = "The playground could not be loaded.";
    });
    return () => { gone = true; mounted?.destroy(); };
  }, []);
  return <div ref={host} className="attention-playground"/>;
}
