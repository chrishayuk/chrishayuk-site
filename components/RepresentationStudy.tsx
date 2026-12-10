"use client";

import { useEffect, useRef } from "react";

/**
 * A word is not its representation, in the page: word vectors computed in the
 * browser from sentences the reader edits, nearest neighbours over Q-LM FR's
 * real word vectors, and values recorded from FR.
 *
 * The study is public/demos/representation/study.js, copied from
 * chrishayuk/transformer-series, studies/02-representation/web/, with
 * compute.js, data.json, fr-embed.f32, game.json, fr-readout-word.f32 and bat.json beside it; its styles are
 * app/representation-demo.css (study 02's additions) on top of
 * app/attention-demo.css. It has no framework; this component loads it and
 * gives it an element. Rebuild it there (python3 web/export.py,
 * python3 web/export_game.py, sh tests/run.sh) and copy it across, rather than editing it here.
 */

type Mounted = { destroy: () => void };
type Module = { mountStudy: (host: HTMLElement, options: object) => Mounted };

const MODULE = "/demos/representation/study.js";
const PANELS = ["numbers", "company", "learned", "play", "identity", "bat", "game"];

export function RepresentationStudy() {
  const host = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let mounted: Mounted | null = null;
    let gone = false;
    // A full address, worked out in the browser, so that no bundler takes it
    // for one of its own modules: the file is served as it is.
    const address = new URL(MODULE, window.location.origin).href;
    import(/* webpackIgnore: true */ /* @vite-ignore */ address).then((module: Module) => {
      if (gone || !host.current) return;
      const query = new URLSearchParams(window.location.search);
      const asked = query.get("panel")?.split(",").filter(p => PANELS.includes(p));
      // ?cinema: panel 05 large, without its notes, for recording
      mounted = module.mountStudy(host.current, { panels: asked?.length ? asked : PANELS, theme: "light", cinema: query.has("cinema") });
    }).catch(() => {
      if (host.current) host.current.textContent = "The study could not be loaded.";
    });
    return () => { gone = true; mounted?.destroy(); };
  }, []);
  return <div ref={host} className="representation-study"/>;
}
