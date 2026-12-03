/** Crops of Babbage's sheets for "Where is the multiplier?" (public/media/notebook/babbage-mill,
 * with its manifest). Made with the analytical-engine repository's scripts/smg_cache.py crop()
 * from the Science Museum Group's images; what each shows is an AI agent's reading, after
 * sources/notes/F018.md and next-running-up-1836-1837.md. */
import type { DCrop } from "./babbage-drums-crops.ts";

const own = (c: Omit<DCrop, "src">): DCrop => ({ ...c, src: `/media/notebook/babbage-mill/${c.file}` });
const SMG = "https://collection.sciencemuseumgroup.org.uk/documents";
const F018 = `${SMG}/aa110000502`, F019 = `${SMG}/aa110000503`, F020 = `${SMG}/aa110000504`, V2 = `${SMG}/aa110001323`;
const F018_SHELF = "BAB/F/018, Multiplication without table, sheet 1 of 2, 11 January 1836 (image 271)";
const F019_SHELF = "BAB/F/019, sheet 2 of 2 (image 273)";
const band = (n: number, file: string, height: number, url: string, shelf: string, shows: string): DCrop =>
  own({ file, width: 1600, height, shelfmark: `${shelf}, band ${n}: the Product and Multiplier groups`, shows, url });

export const MCROPS: Record<string, DCrop> = {
  cover: own({ file: "1836-01-11-f018-cover-1028-x-201.jpg", width: 1250, height: 640, url: F018,
    shelfmark: "BAB/F/018, the cover (image 270)", shows: "“Mult.n without Table / 11 Jan 1836 / 1028 × 201”. The multiplier is written here, on the cover, and nowhere in the table inside." }),
  heads: own({ file: "1836-01-11-f018-heads.jpg", width: 1600, height: 235, url: F018,
    shelfmark: `${F018_SHELF}, the heads`, shows: "Three groups of columns, “Multiplicand”, “Product” and “Multiplier”, each with an axis (A, B, C), its Ver and Cir columns and figure wheels N.o 1 and N.o 2. In the rows above band 1, “Figures upon Axis A” holds 1028 and “Figures upon Axis B” 000000. No column holds 201." }),
  band1: band(1, "1836-01-11-f018-band1.jpg", 527, F018, F018_SHELF, "In the Multiplier group, “Step up from one to two”, with the figure wheels marked “Zeros” and “Figs”. The Product group has no words in this band. At its foot “Figures upon Axis B” reads 000000; the band number 1 is in the right margin."),
  band2: band(2, "1836-01-11-f018-band2.jpg", 527, F018, F018_SHELF, "In the Product group, “Add to N.os one”, with “Carry” and “Zeros” lower down; the Multiplier group has no words. (“Give off and retain” stands in the Multiplicand group, outside this crop.) At the foot, 001028."),
  band3: band(3, "1836-01-11-f018-band3.jpg", 531, F018, F018_SHELF, "As band 2: “Add to N.os one” and “Carry” in the Product group, nothing written in the Multiplier group. At the foot, 002056."),
  band4: band(4, "1836-01-11-f019-band4.jpg", 523, F019, F019_SHELF, "“Step up from one to two” in the Product group and “Step up from two to one” in the Multiplier group, each with “Zeros” and “Figs”. At the foot, 020560."),
  band5: band(5, "1836-01-11-f019-band5.jpg", 525, F019, F019_SHELF, "“Step up from two to one” in the Product group, “Step up from one to two” in the Multiplier group. At the foot, 205600, with “1028” written small under it."),
  band6: band(6, "1836-01-11-f019-band6.jpg", 529, F019, F019_SHELF, "“Add to N.os one.” and “Carry” in the Product group; the Multiplier group has no words. At the foot, 206628."),
  p46: own({ file: "1835-12-31-vol2-p46-to-multiply-without-table.jpg", width: 1600, height: 854, url: V2,
    shelfmark: "Scribbling Book Vol. II (BAB/S/1/02), p 46, 31 December 1835 (image 322/980)", shows: "“31 Dec 1835 / To mult.y without table / A has p & B has q digit[s] d = N.o of decimals / A being least / Put A on a Register ⟨and stepping⟩ axis B on any other and Product on stepping axis / Set Register feeler on ⟨highest⟩ digit of A / Step up which conveys highest digit to mult. app.s below / Gather up the mult. wh. below and at each tooth add Mult.nd over to Product / Continue untill all the fig of Mult.er are used / Step down number of decimals = d / Time = 1 + p + sum of digits in p + d”. Struck-through words are left out." }),
  f020a: own({ file: "1836-f020-bolting-plates-first-block.jpg", width: 1600, height: 619, url: F020,
    shelfmark: "BAB/F/020, Bolting plates to multiply without table, undated (image 278): the heads and the first block", shows: "The same three groups, with no numbers. In the Multiplier group, “Step up from one to two”. Then five additions: in the Multiplicand group “Give off from N.o one Retain on N.o two” and “Give off from N.o two Retain on N.o one” in turn, and in the Product group “Add to N.os one”, then “add” four times." }),
  f020b: own({ file: "1836-f020-bolting-plates-second-and-third-blocks.jpg", width: 1600, height: 642, url: F020,
    shelfmark: "BAB/F/020, the second and third blocks", shows: "Each block opens with “add — Notice given of stepping up” in the Product group (the sixth and the third addition), then “Step up from one to two” in the Product group and “Step up from two to one” in the Multiplier group, then “Add to N.os two”; one more “add” stands between the blocks. The Product and Multiplier entries of the third block’s step repeat the second’s." }),
};
