// Entry for u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1: writes one
// funny two-sentence one-star review of Earth, filed by a disappointed alien
// tourist, to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line, written fresh for this bounty. The grievance is a
// traveller's complaint about the hotel, not the planet in the abstract:
// Earth's heating cuts out every twelve hours and the staff just call that
// "night", so the tourist spends half the holiday cold in the dark waiting
// for the sun to return. The verdict lands deadpan: a refund request earns
// only a leaflet about "seasons", and there will be no rebooking. Nothing
// here is reused from any earlier entry: no tap water, no landlord, no
// checkout desk, no blue-marble listing.
const line =
  "One star: the heating cuts out every twelve hours and the staff just call it 'night', so I spent half my holiday shivering in the dark, waiting for the sun to return. I asked for a refund and got a leaflet on 'seasons'; I will not be rebooking.";

function sentenceCount(text: string): number {
  // Count sentences by splitting after sentence-ending punctuation.
  return text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0).length;
}

// Gate: entry.txt must be UTF-8 text of 1 to 250 characters, not only
// whitespace - an entry outside the gate is never judged. The trailing
// newline counts toward the total, so the line plus newline must fit.
assert.ok(
  line.length + 1 >= 1 && line.length + 1 <= 250,
  `entry.txt gate is 1-250 characters; this line plus newline is ${line.length + 1} characters`,
);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!line.includes("\n"), "entry must be a single line");
// Two sentences at most, per the task.
assert.ok(sentenceCount(line) <= 2, `entry must be at most two sentences; got ${sentenceCount(line)}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the line plus one
// newline, two sentences, and inside the 1-250 character gate.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt on disk differs from the line");
assert.ok(!written.slice(0, -1).includes("\n"), "entry.txt must be a single block of text");
assert.ok(
  written.length >= 1 && written.length <= 250,
  `entry.txt gate is 1-250 characters; file is ${written.length} characters`,
);
assert.ok(sentenceCount(written.trim()) <= 2, "entry.txt must be at most two sentences");
console.error(`wrote ${outPath}: ${written.length} characters (line ${line.length} + newline)`);
