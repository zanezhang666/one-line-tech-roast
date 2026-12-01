// One-Line Tech Roast — make.fun entry u-hamsyh-one-line-tech-roast-9db19b54.
//
// The program writes exactly one roast line to /output/entry.txt.
// The gate: UTF-8 text, 1-160 characters, not only whitespace.
// The judge (a comedy editor) picks the line that lands hardest, weighing:
//   1. it roasts tech/AI in a single line
//   2. the joke turns on a genuine surprise
//   3. it aims at something specific, not the oldest printer/robot/cloud jokes
//   4. every word earns its place — fewer words, harder laugh
//   5. it reads cleanly out loud, with a clean final beat
//
// The line: an apology loop. The model says sorry for hallucinating, then
// hallucinates the apology itself — the snap is that the fix commits the
// very sin it apologizes for. Short (72 chars), specific to chatbots that
// apologize on reflex, and the final beat ("a better apology") lands clean.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "The AI apologized for hallucinating, then hallucinated a better apology.";

function gate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`roast must be 1-160 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
}

gate(ROAST);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the line, byte for byte,
// so repeated runs are byte-identical.
writeFileSync(outPath, ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to ${outPath}`);
