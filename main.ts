// Describe Your Ex in One Word — make.fun entry
// Bounty: u-puan-describe-your-ex-in-one-word-9fc6ebe7 ($2, free entry)
// Program/v1 harness: writes exactly one word to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The verdict: my ex, in one word.
// "Unsubscribed" — the relationship was a subscription I cancelled:
// the free trial ended, the emails stopped, and I opted out for good.
// One word, spelled correctly, no punctuation tricks, instantly readable
// as a verdict on a former partner — and not the obvious insult.
const ENTRY_WORD = "Unsubscribed";

const OUTPUT_PATH = "/output/entry.txt";

// Guard the sealed gate before writing: the scorer accepts UTF-8 text of
// 1 to 111 characters, not only white space. The entry must also be exactly
// one word, so reject anything with spaces, punctuation or digits.
if (
  ENTRY_WORD.length < 1 ||
  ENTRY_WORD.length > 111 ||
  !/^[A-Za-z]+$/.test(ENTRY_WORD)
) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(ENTRY_WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_WORD, "utf8");

// Read it back and prove the file is byte-for-byte the word we meant to send.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY_WORD) {
  throw new Error(`verification failed: file holds ${JSON.stringify(written)}`);
}

console.log(`entry: ${ENTRY_WORD} (${ENTRY_WORD.length} chars) -> ${OUTPUT_PATH}`);
