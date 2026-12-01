// The Funniest Deadline Excuse — make.fun entry
// Writes a single-line excuse (<= 120 chars) to /output/entry.txt
// and validates it against the competition gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I didn't miss the deadline, my laptop did — it updated, restarted, and spent 47 minutes saying it was 'almost done'.";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Excuse must not be empty or only whitespace.");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
  if ([...trimmed].some((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f)) {
    throw new Error("Excuse must not contain control characters.");
  }
  if ([...trimmed].length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${[...trimmed].length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
}

validate(EXCUSE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE.trim()].length}-character excuse to ${OUTPUT_PATH}`);
