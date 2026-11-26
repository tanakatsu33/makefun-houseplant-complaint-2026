import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate from the bounty: 1 to 120 characters, one line, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

// The status: where the plant is (where it always is).
const STATUS = "Out of office: leaning toward the window, as always.";
// The escalation: the one authority a houseplant actually answers to.
const ESCALATION = "If urgent, tell the sun. It is the only manager I answer to.";

const entry = `${STATUS} ${ESCALATION}`;

function check(text: string): void {
  const length = [...text].length; // count code points, not UTF-16 units
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`length ${length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim() === "") throw new Error("entry is only whitespace");
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) throw new Error("control character in entry");
}

check(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
