import type { PublicationRecord } from "./types.ts";

/** A note about porting a 1979 interpreter. Every quoted
 * sentence is copied from its source: the two BYTE issues, and the report
 * that came with the port on 21 November 2026. The corrected interpreter can
 * be run from the linked repository. */
export const mouseRecord: PublicationRecord = {
  id: "N-MOUSE",
  slug: "the-port-matched-the-reference-was-wrong",
  kind: "notebook",
  title: "The port matched. The reference was wrong.",
  dek: "A 1979 language, a misprint in its printed listing, and a port that guessed the correction a reader had already printed in 1980.",
  abstract: "A note about finishing a Rust port of Mouse, the language Peter Grogono published in BYTE in July 1979. The port matched the C interpreter it was checked against. The C carried a misprint from the printed listing and three bugs that a reader, Tom Lane, had described in BYTE in June 1980. The port guessed the correction to the misprint, and its report said the guess had not been checked against a source; it inherited the other three without comment. The corrected interpreter runs in the browser.",
  created: "2026-11-22",
  version: "0.1",
  status: "OPEN",
  publication: "draft",
  authors: ["Chris Hay"],
  lineage: "MAGAZINE → C PORT → RUST PORT → MAGAZINE",
  concepts: ["source-authority", "verification", "programming-languages"],
  related: ["N-ATTRIBUTION", "N-AUTHORITY"],
  media: [],
  body: [
    { kind: "observation", label: "01 / WHAT WAS LEFT TO DO", text: "Mouse is a programming language that fits on a magazine page. Peter Grogono published it in BYTE in July 1979, with the interpreter printed as 198 lines of Pascal. I had a C version of it and an unfinished Rust port of my own. The port was to be finished, using the C as the reference." },
    { kind: "observation", label: "02 / IT MATCHED", text: "The finished port was compared with the C on every example I had. The output was identical, byte for byte. Every example I had only printed text." },
    { kind: "observation", label: "03 / BELIEVE, BUT DID NOT CHECK", text: "The report that came with the finished port listed the places where it had chosen not to copy the C. One was the code that finds a macro’s parameter: “I used an increment, which I believe matches Grogono’s original listing but did not check against a source.” So the port was then checked against the magazine, not against the C." },
    { kind: "observation", label: "04 / LINE 176", text: "The printed listing has the same subtraction as the C. Lines 175 and 176 both take one away, and the article’s own explanation only works if one of them adds. The port’s guess was right, but the correction was a guess, not the source’s, and the C carries the same minus as the misprint.", references: [
      { label: "BYTE, July 1979, pp. 198–220", url: "https://archive.org/details/byte-magazine-1979-07" },
    ] },
    { kind: "observation", label: "05 / A READER, TWO EVENINGS", text: "Somebody had already noticed. In June 1980 BYTE printed a letter from a reader, Tom Lane: line 176 should have a plus sign, not a minus (one of several misprints), and there were three further bugs in the logic. He found them “during two evenings of studying the interpreter listing, with no machine use whatever.” Grogono replied that they were “all genuine bugs”, and that the misprint came from a poor photocopy of the proof. The correction was in print within a year. It did not reach the C.", references: [
      { label: "BYTE, June 1980, pp. 238 and 240", url: "https://archive.org/details/byte-magazine-1980-06" },
    ] },
    { kind: "observation", label: "06 / THIRTY-THREE OR ONE", text: "The port guessed the correction to the misprint. One of Lane’s further bugs it copied from the C without anyone knowing it was there. His test is four lines: macro A sets its Q to 1, then runs its parameter, which calls macro B, and B sets its own Q to 33. A should still print 1. The C prints 33, and so did the port. With Lane’s corrections in, the port prints 1, and the article’s example listings run as described, with two exceptions that are the article’s own: listing 5, the bubble sort, fails when given fewer than two numbers, and the array program on page 204 reads with one full stop too many and accepts a twenty-sixth number where its text says twenty-five. Listing 2, which runs for ever, prints primes until it is stopped." },
    { kind: "connection", text: "The corrected interpreter runs in the browser, compiled from the same Rust source as the command-line version. Lane’s test is one of the examples.", links: [
      { href: "/demos/mouse?example=lane-test", label: "Run Lane’s test — interactive study" },
      { href: "https://github.com/chrishayuk/mouse-interpreter", label: "Source, tutorial and the scanned pages" },
    ] },
    { kind: "refusal", title: "WHAT THIS DOES NOT SHOW", lines: [
      "The port did not discover these bugs. Tom Lane did, and they were in print by 1980.",
      "This is one port in one session. It says nothing general about how often a port copies a reference’s mistakes.",
      "I have not established where the C version came from, only that it has the same subtraction as the printed listing.",
      "A second model, OpenAI’s Codex, later reviewed the repository independently. It found the slips in the bubble sort and the array program, and that the examples had added spaces to the printed prompts. The examples now keep the printed strings, each change is listed, and the review and what was done about each point are in the repository.",
    ], principle: "Matching a reference is evidence about the port. It is not evidence about the reference." },
    { kind: "question", text: "When a port matches its reference, who checks the reference?", status: "OPEN", detail: "Two habits came out of this: asking what a port did not check, and asking what the reference was copied from. Whether either would have been enough without a reader’s letter from 1980 is not something this note can answer." },
  ],
  sources: [
    { title: "Peter Grogono, “Mouse: A Language for Microcomputers”, BYTE, July 1979, pp. 198–220", url: "https://archive.org/details/byte-magazine-1979-07", note: "Listing 6 is on pp. 209, 210 and 212; line 176 on p. 212; Figure 1 on p. 216." },
    { title: "Tom Lane, “Comment and Correction for Mouse”, with Peter Grogono’s reply, BYTE, June 1980, pp. 238 and 240", url: "https://archive.org/details/byte-magazine-1980-06" },
    { title: "chrishayuk/mouse-interpreter", url: "https://github.com/chrishayuk/mouse-interpreter", note: "The interpreter, its tests, 42 example programs, and reduced scans of both sources." },
    { title: "Port, 21 November 2026", note: "The port’s report is quoted as written. The first completed port was rebuilt unchanged from the record of the work to confirm that it prints 33 on Lane’s test." },
  ],
};
