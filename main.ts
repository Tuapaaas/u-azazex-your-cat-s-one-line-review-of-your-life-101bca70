// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's verdict on its human's life choices to /output/entry.txt.
// The cat runs a performance review: the human traded naps, sunbeams and
// chin scratches for meetings and a salary the cat never sees.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You traded naps, sunbeams and chin scratches for meetings and a salary I've never once seen. One star — kibble was late again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
