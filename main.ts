// make.fun entry: "Your Houseplant's One-Line Review of You" (program/v1).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Review: he waters me like an apology — nothing for 19 days, then a flood at 2 a.m. I lean 38 degrees toward a window he won't open. ";
const KICKER = "Keep him. Slowly, he's becoming soil.";
const ENTRY = SETUP + KICKER;

// LF, VT, FF, CR, NEL, Unicode line separator and paragraph separator.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  const codePoints = Array.from(text).length;
  if (codePoints < 1 || codePoints > 199) {
    throw new Error(`entry must be 1-199 code points, got ${codePoints}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
