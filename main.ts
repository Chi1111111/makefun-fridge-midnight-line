// The fridge at midnight, one line — entry program.
// Writes the one-line text to entry.txt in MAKEFUN_OUTPUT_DIR,
// reads it back to verify, and enforces the 280-character limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "At 3 a.m. I opened the fridge for one grape and somehow ate a full charcuterie board standing up, in the dark, like a raccoon with a mortgage.";
const LIMIT = 280;

if (entry.length > LIMIT) {
  throw new Error(`entry is ${entry.length} characters, over the ${LIMIT} limit`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const file = join(out, "entry.txt");
writeFileSync(file, entry + "\n");
const readBack = readFileSync(file, "utf8").trimEnd();
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
console.log(entry);
console.log(`(${entry.length} characters, limit ${LIMIT})`);
