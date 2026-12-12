// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Deterministic, no network, no dependencies. Node 22+ (runs TypeScript natively).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't drop — your dad unplugged me to vacuum behind the TV, plugged me back into the lamp socket, then blamed Netflix for 'acting shy.'";

if ([...line].length > 200) {
  throw new Error(`Line is ${[...line].length} characters; limit is 200.`);
}
if (line.includes("\n")) {
  throw new Error("Line must be a single line.");
}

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
