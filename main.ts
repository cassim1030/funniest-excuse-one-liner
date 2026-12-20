import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I can't come in today: my immune system just unionized, went on strike, and is demanding soup, blankets, and a full day off.";
const MIN_CHARS = 1;
const MAX_CHARS = 160;
const OUTPUT_FILE = "entry.txt";

function validateEntry(entry: string): number {
  const chars = [...entry].length;
  if (entry.trim().length === 0) throw new Error("entry must not be blank");
  if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be a single line");
  if (chars < MIN_CHARS || chars > MAX_CHARS) throw new Error(`entry length ${chars} outside 1-160`);
  return chars;
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, OUTPUT_FILE);
}

function main(): void {
  const chars = validateEntry(ENTRY);
  writeFileSync(outputPath(), ENTRY, "utf8");
  console.log(`entry.txt written: ${chars} chars`);
}

main();
