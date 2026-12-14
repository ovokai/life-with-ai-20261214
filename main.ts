// One Line, Real Laughs: Life With AI Assistants
// Writes a single original one-liner (max 140 characters) to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised for a sharper turn: the reminders are automated, the doing is not.
const line =
  "My AI assistant reminds me to water the plants, call Mom, and relax — I've automated my guilt, just not doing any of it.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`line must be 1-140 characters, got ${charCount}`);
}
if (/[\r\n]/.test(line) || line.trim() !== line || line.trim() === "") {
  throw new Error("line must be a single non-blank line without surrounding space");
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${charCount} characters to ${outFile}`);
