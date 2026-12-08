// The Office One-Liner Open — writes exactly one original joke about office
// life to /output/entry.txt. Zero dependencies, no network, deterministic:
// the same bytes are written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told Dave I was leaving at five sharp. He nodded, then sent a calendar invite for 5:15 titled 'quick sync.'";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
