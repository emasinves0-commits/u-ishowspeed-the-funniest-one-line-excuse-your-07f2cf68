import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one funny line in the umbrella's own voice. The RULES gate
// seals /output/entry.txt at 1-280 UTF-8 characters, so the program
// enforces the same bound locally and fails loudly instead of shipping
// an invalid entry.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

const ENTRY =
  "I didn't vanish — I quit. You only held me when you were wet, left me in three taxis, and somehow I'm the one who can't commit; the wind at least took me somewhere.";

function validateEntry(entry: string): void {
  const length = [...entry].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    console.error(`Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`);
    process.exit(1);
  }
  if (entry.includes("\n")) {
    console.error("Entry must be exactly one line.");
    process.exit(1);
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
