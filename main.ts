// The Most Shameless Lie — entry program for make.fun
// bounty u-danu-the-most-shameless-lie-fbb85bc6.
//
// Writes the confession to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
// The text is a constant: no randomness, no timestamps, no input,
// so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I never ran the tests.";

// The gate allows 1 to 88 characters of UTF-8 text, not only whitespace.
// Fail loudly here instead of shipping an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 88 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
