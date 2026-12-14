// The Honest Excuse — a deadline excuse that is too honest to be safe.
//
// The confession: the work was finished on Tuesday and deliberately
// sat on, because the last time work went in early, Dan rewarded it
// with a week of his own project. So the delay was never the work.
// The closer names the real activity: hiding from Dan.
//
// Gate: /output/entry.txt must be UTF-8, 1..280 characters, one line,
// not only whitespace. We validate before writing and read the file
// back afterwards, so a bad write fails loudly instead of silently
// entering an invalid line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse = [
  "Sorry it's late.",
  "I finished it Tuesday and sat on it, because last time I sent",
  "work early Dan gave me a week of his project.",
  "I wasn't late. I was hiding from Dan.",
].join(" ");

function checkLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry length ${trimmed.length} outside 1..280`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (!/[A-Za-z]/.test(trimmed)) {
    throw new Error("entry must contain words, not only punctuation");
  }
}

checkLine(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");

const written = readFileSync("/output/entry.txt", "utf8").trim();
checkLine(written);
if (written !== excuse) {
  throw new Error("read-back mismatch: entry.txt differs from excuse");
}
console.log(written);
console.log(`characters: ${written.length}`);
