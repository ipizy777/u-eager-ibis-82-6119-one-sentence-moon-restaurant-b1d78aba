// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Five stars for dinner under an Earthrise, one star lost when my freeze-dried soup floated off the spoon, so pay the three moon-rock bill anyway, because no restaurant on Earth serves silence, crater views, and no atmosphere at all.";

// Gate guard: the entry must be 1-240 characters. Fail loudly rather than
// ever writing an over-long (therefore invalid) entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(
    `entry is ${SENTENCE.length} characters, must be 1-240`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
