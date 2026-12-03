/** Crops of Babbage's sheets for "Why did Babbage keep using the number 201?":
 * the note's own (public/media/notebook/babbage-201, with its manifest), made
 * with the analytical-engine repository's scripts/smg_cache.py crop(), and
 * those the Mill and Arithmetic notes already use. What each shows is an AI
 * agent's reading. */
import type { DCrop } from "./babbage-drums-crops.ts";
import { MCROPS } from "./babbage-mill-crops.ts";
import { ACROPS } from "./babbage-arithmetic-crops.ts";
import manifest from "../public/media/notebook/babbage-201/manifest.json" with { type: "json" };

type Entry = { file: string; width: number; height: number; shelfmark: string; smg_url: string; what_it_shows: string };
const own = (file: string): DCrop => {
  const m = (manifest as Entry[]).find(e => e.file === file);
  if (!m) throw new Error(`babbage-201 crop not in manifest: ${file}`);
  return { file, src: `/media/notebook/babbage-201/${file}`, width: m.width, height: m.height, shelfmark: m.shelfmark, shows: m.what_it_shows, url: m.smg_url };
};

export const TCROPS: Record<string, DCrop> = {
  "f018-cover": MCROPS.cover,
  "f021-cover": ACROPS["f021-cover"],
  "f024-201": own("1836-01-13-f024-quotient-201-remainder-04000.jpg"),
  "f026-040601": own("1836-01-15-f026-figs-on-dividend-axis-040601.jpg"),
  "f029-end": ACROPS["f029-end"],
  "f001-1021": own("1835-f001-multiply-a-b-c-d-by-1021.jpg"),
  "f007-nines": own("1835-04-f007-pasted-root-by-odd-numbers.jpg"),
};
