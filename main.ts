// SPDX-License-Identifier: MIT
// indonesia-in-one-line — writes one line promoting Indonesia to the world.
// Deterministic: no network, no randomness, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One vivid, concrete image: a named place (Mount Bromo), a sensory detail
// (cold wind and sulfur smoke at dawn), a taste (satay off the coals), and
// a light pull to book — no slogan stack, no filler adjectives.
const ENTRY =
  "Stand on Bromo's crater rim at dawn, cold wind and sulfur smoke in your face, " +
  "then come down for satay still sizzling off the coals — Indonesia is one " +
  "cheap flight away. Book it.";

// Keep the gate happy by construction: a single line, 1–280 characters,
// no line breaks, no leading or trailing whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || /\n|\r/.test(ENTRY)) {
  throw new Error(`entry must be a single line of 1-280 characters, got ${ENTRY.length}`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing more.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
