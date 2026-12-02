// The Alarm Clock's Funniest Excuse — make.fun program/v1 entry.
// Entry line (80 chars; gate is 1–100, single line, spoken by the clock):
//   I rang at six. You snoozed me in your sleep, then blamed the dream. I was awake.
// No dependencies, no network, no files read or written outside the repo
// except the grader's /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang at six. You snoozed me in your sleep, then blamed the dream. I was awake.";

// Hardening: refuse to write anything outside the 1–100 char gate.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1–100 char gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
