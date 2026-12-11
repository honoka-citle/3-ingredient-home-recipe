// Entry for the make.fun bounty
// "The 3-Ingredient Home Recipe That Tastes Expensive".
//
// The whole program is deliberately boring: the recipe is data, and the
// only job is to land it, byte for byte, in entry.txt inside the output
// directory the harness hands us. The output is a pure function of the
// constant above — no clocks, no randomness, no network — so repeated
// runs are byte-identical by construction, not by luck.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Brown butter + miso + honey on toast: melt butter till nutty, whisk in miso and honey, spread thick. Tastes like a chef's secret, costs like breakfast.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), RECIPE + "\n", "utf8");
}

main();
