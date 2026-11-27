// One Word From Your Ex — program/v1 entry.
// Writes exactly one word to /output/entry.txt: the word an ex would
// use to describe the entrant. Gate: UTF-8 text, 1-24 chars.
import { mkdirSync, writeFileSync } from "node:fs";

// The word: "Almost" — the whole breakup in one word. Not "the one",
// not "a mistake": almost. Almost good enough, almost the one, almost
// loved you back. It stings because it is true, and every ex has said
// it, or thought it, about someone. One word, six letters, no
// explanation needed — it lands the instant the judge reads it.
const word = "Almost";

// Gate guard: the sealed scorer only accepts 1-24 UTF-8 chars, a single
// word, not only whitespace. Refuse to write anything that would fail.
if (!/^[^\s]{1,24}$/.test(word)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(word)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
