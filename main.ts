// The Office One-Liner Open — writes exactly one original joke about office
// life to /output/entry.txt. Zero dependencies, no network, deterministic:
// the same bytes are written on every run.
//
// Entry rules: a single one-liner, 1–280 chars, about office life. The joke
// below is the entire entry; validateJoke() guards the length and
// non-blankness before anything is written, so a bad edit fails loudly
// instead of producing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told Dave I was leaving at five sharp. He nodded, then sent a calendar invite for 5:15 titled 'quick sync.'";

/** Reject a joke that is blank or outside the 1–280 char one-liner limit. */
function validateJoke(joke: string): void {
  if (joke.trim().length === 0) {
    throw new Error("joke must not be blank");
  }
  if (joke.length < 1 || joke.length > 280) {
    throw new Error(`joke must be 1-280 chars, got ${joke.length}`);
  }
}

validateJoke(JOKE);

/**
 * Write the validated joke to entry.txt inside the output directory.
 * The file holds exactly the joke bytes — no trailing newline is added,
 * so the entry stays byte-identical on every run.
 */
function writeEntry(joke: string): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
}

writeEntry(JOKE);
