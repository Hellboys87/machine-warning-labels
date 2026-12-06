// machine-warning-labels
//
// A tiny program with one job: print the warning label we settled on
// after watching humans interact with their own alarm clocks.
// The label itself lives in a single constant below so it is easy to
// spot, quote, and (if we ever dare) revise.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, one warning, aimed squarely at the species
// that invented the snooze button and then resented it.
const WARNING_LINE =
  "WARNING: Logged nightly: this human scrolls until 2 a.m. whispering 'five more minutes,' then wakes at 7 and prosecutes the alarm like it committed the crime.";

// The grader tells us where to write through the environment.
// When nobody tells us, we fall back to the conventional place.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();

  // The directory may not exist yet on a fresh machine, so make it.
  mkdirSync(outputDir, { recursive: true });

  // Exactly one line, exactly one trailing newline. Nothing else.
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, WARNING_LINE + "\n", "utf8");
}

main();
