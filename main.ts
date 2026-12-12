// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Deterministic, no network, no dependencies. Node 22+ (runs TypeScript natively).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't drop — your dad unplugged me to vacuum behind the TV, plugged me back into the lamp socket, then blamed Netflix for 'acting shy.'";

// Runtime guard: the entry must be exactly one non-empty line, at most
// 200 characters, with no line breaks or padding whitespace. Fail loudly
// rather than writing an entry that violates the one-line format.
function assertSingleLine(value: string): void {
  const length = [...value].length;
  if (length === 0 || value.trim().length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (length > 200) {
    throw new Error(`Line is ${length} characters; limit is 200.`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Line must be a single line (no newline or carriage return).");
  }
  if (value !== value.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
}

assertSingleLine(line);

function writeTo(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, line + "\n", "utf8");
  return path;
}

let written: string;
try {
  written = writeTo("/output");
} catch {
  written = writeTo(join(process.cwd(), "output"));
}

console.log(line);
console.log(`(${[...line].length} characters)`);
console.log(`Wrote ${written}`);
