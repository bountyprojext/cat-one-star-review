// One-Star Review, Written by the Cat
// Writes a single one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. He works on my keyboard, sits in my chair, and still takes calls during my nap. I pay rent in hair.";

// Gate: the sealed scorer requires 1-130 UTF-8 characters, not only
// whitespace, and the brief asks for roughly 20 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry is ${chars} characters, outside the 1-130 gate`);
}
if (words < 15 || words > 30) {
  throw new Error(`entry is ${words} words, outside the roughly-20 target`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
