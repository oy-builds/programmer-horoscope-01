import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope: mystical forecast voice, one specific dev fear.
const LINE =
  "Mercury is in retrograde over your roadmap, Leo: today the bug you closed as 'cannot reproduce' reproduces itself live, in the demo, on the CEO's laptop.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

console.log(`wrote ${LINE.length} chars to ${join(outputDir, "entry.txt")}`);
