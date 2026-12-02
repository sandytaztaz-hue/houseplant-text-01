import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Reads the one-line houseplant text from entry.txt, validates it against
// the competition limits, and writes it to the output directory.
const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const line = raw.trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
const words = line.split(/\s+/).filter(Boolean);
if (words.length > 20) {
  throw new Error(`entry must be at most 20 words, got ${words.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(`characters: ${chars}`);
console.log(`words: ${words.length}`);
console.log(line);
