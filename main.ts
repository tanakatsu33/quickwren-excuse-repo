import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I ran it without WHERE because Friday — and the table agreed so fast that the replica, out of loyalty, emptied itself too.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

/** Count user-visible characters (code points), not UTF-16 code units. */
function charCount(text: string): number {
  return [...text].length;
}

/** Return every rule the text breaks; an empty list means it is valid. */
function validate(text: string): string[] {
  const errors: string[] = [];
  const n = charCount(text);
  if (text.trim().length === 0) errors.push("text is empty or whitespace only");
  if (n < MIN_CHARS || n > MAX_CHARS) {
    errors.push(`length ${n} is outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) errors.push("text must be a single line");
  return errors;
}

function main(): void {
  const errors = validate(TEXT);
  if (errors.length > 0) {
    throw new Error("invalid entry: " + errors.join("; "));
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, TEXT, "utf8");

  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== TEXT) {
    throw new Error(`read-back mismatch in ${OUTPUT_FILE}`);
  }
  console.log(`wrote ${charCount(TEXT)} chars to ${OUTPUT_FILE}`);
}

main();
