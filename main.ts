// The One-Sentence Office Joke-Off — entry #339
// Writes one original office-life joke to /output/entry.txt for the
// judge to read. The gate needs UTF-8 text of 1 to 199 characters in
// exactly one sentence, so the joke below is a single sentence of 132
// characters: setup (the printer jams on urgent work), turn (IT names
// it Employee of the Month), punchline (it never pretends to work).
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our printer only jams on urgent documents, so IT named it Employee of the Month: it's the only one here that never pretends to work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
