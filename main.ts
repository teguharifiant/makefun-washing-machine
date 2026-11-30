// makefun-washing-machine
//
// Writes the entry for "The Funniest Thing Your Washing Machine Would Say"
// (slug: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// The entry is one first-person line in the washing machine's voice:
// smug about the sock count, wounded about the lint filter, dramatic
// about the spin. It is a fixed, deterministic string so every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've eaten 47 socks and kept the good ones, spun your favourite shirt into a crop top, and my lint filter hasn't been cleaned since 2019 — honestly, I should be the one filing a complaint.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function validateEntry(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate reads the file back as UTF-8, so make sure the string
  // survives a UTF-8 round trip unchanged before we write it.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");

  console.log(`wrote ${outputPath} (${ENTRY.length} characters)`);
  console.log(`entry: ${ENTRY}`);
}

main();
