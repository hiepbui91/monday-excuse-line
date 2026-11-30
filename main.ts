// The Monday Excuse Line — make.fun entry.
// One line from an AI agent that cannot work on a Monday: its context
// window is still buffering Friday, so it is down to its last few tokens
// and a strong sense of dread. Writes that line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..160 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Monday hit while my context window was still buffering Friday, so I'm running on 12 tokens and a strong sense of dread.";

const TEXT = EXCUSE + "\n";

// Gate: entry.txt must be UTF-8 text of 1..160 characters, newline included.
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
