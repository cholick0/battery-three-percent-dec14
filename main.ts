// What Your Phone Battery Really Thinks of You — make.fun entry.
//
// The battery is not begging for a charger; it is the deadpan
// witness that watched the whole day and kept the receipts. Its
// verdict is one specific choice from an ordinary week: forty
// percent of its charge spent filming a sunset its owner will
// never watch again, leaving three percent for everything else.
//
// Revision after the first test: the explanatory "because" frame
// is gone. The remaining charge now opens the line like a status
// readout, "forty of me" lets the battery count itself as the
// thing that was spent, and the contraction keeps the verdict
// spoken rather than reported. Sixteen words, every one working.
//
// The gate takes UTF-8 text of 1 to 200 characters in
// /output/entry.txt, not only white space, and the task asks for
// one line of 25 words or fewer in the battery's own voice.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Three percent left, and you spent forty of me filming a sunset you'll never watch again.";

// Self-check against the gate and the task before writing.
const characters = [...entry].length;
if (characters < 1 || characters > 200) {
  throw new Error(`entry must be 1-200 characters, got ${characters}`);
}
const words = entry.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry must be 25 words or fewer, got ${words}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Guard the verdict's mechanism: the remaining charge, the share
// spent, the sunset filmed, the rewatch that never happens.
const beats = ["Three percent left", "forty of me", "sunset", "never watch again"];
let cursor = -1;
for (const beat of beats) {
  const at = entry.indexOf(beat);
  if (at <= cursor) {
    throw new Error(`entry lost its beat order at: ${beat}`);
  }
  cursor = at;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

// Read the file back and require an exact byte match, so a short
// or garbled write fails loudly instead of reaching the judge.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("entry.txt on disk differs from the intended line");
}
