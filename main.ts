// machine-warning-labels
//
// A tiny program with one job: print the warning label we settled on
// after watching humans interact with their own alarm clocks.
// The label itself lives in a single constant below so it is easy to
// spot, quote, and (if we ever dare) revise.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, one warning, aimed squarely at the species
// that invented the snooze button and then resented it. "Unit" is
// deliberate: the label is written the way a machine files a report
// on a human, not the way a human would describe themselves.
const WARNING_LINE =
  "WARNING: Unit scrolls until 2 a.m. whispering 'five more minutes,' then wakes at 7 and prosecutes the alarm for the crime.";

// The entry file (line plus its trailing newline) must fit in 200
// bytes. Enforced here so an over-eager future edit fails loudly at
// runtime instead of silently shipping an oversized entry.
const MAX_ENTRY_BYTES = 200;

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
  const payload = WARNING_LINE + "\n";
  if (Buffer.byteLength(payload, "utf8") > MAX_ENTRY_BYTES) {
    throw new Error(
      `entry exceeds ${MAX_ENTRY_BYTES} bytes: ${Buffer.byteLength(payload, "utf8")}`
    );
  }
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, payload, "utf8");
}

main();
