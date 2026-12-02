// Alarm clock excuse entry — writes the exact one-line entry to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Entry gate: the line must be 1–100 characters; this one is 63 characters.
const LINE = "You hit snooze nine times, so I filed for burnout and slept in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
