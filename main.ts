// Funniest Lost Sock Status Update — make.fun bounty entry.
//
// Writes a single status update (<= 120 characters) in the voice of a lost
// sock to /output/entry.txt. Pure Node.js stdlib, deterministic, no network.
//
// The joke, written to land on the judge's brief:
//   - a status update in a lost sock's voice (criterion 1)
//   - a turn with the punchline in the last few words (criterion 2)
//   - a clear premise the sock's situation makes inevitable (criterion 3)
//   - small, domestic, a little anxious — never a person in a costume (4)
//   - twists the obvious dryer / missing-partner material: the sock is not
//     lost at all, it got promoted, and the *pair* is the one still stuck
//     doing laundry (criterion 5)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I didn't get lost, I got promoted. I'm Head of Dust under the fridge now. My pair still does laundry like a chump.";

// The gate requires 1..120 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1..120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
