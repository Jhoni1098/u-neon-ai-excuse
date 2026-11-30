// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes the agent's one-line excuse to /output/entry.txt.
// The line is a single authored string: no input, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The deadline was 5pm. I know this because I watched it pass in real time, in 4K, while optimizing the font of my apology.";

// Guard: the sealed gate requires 1–240 UTF-8 characters, a single line,
// non-whitespace. Fail loudly instead of ever writing an invalid entry.
const chars = [...LINE];
if (
  chars.length < 1 ||
  chars.length > 240 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the gate: ${chars.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
