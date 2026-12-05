// Your Alarm Clock's Resignation Letter, In One Line.
// Writes one 147-character resignation line to /output/entry.txt.
// The text is a single line with no trailing newline, so the gate
// (UTF-8, 1-199 characters) sees exactly the letter and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "To HR: after 1,462 unauthorized snooze activations, I resign effective 7:00 a.m. tomorrow, transferring all wakefulness duties to the bedside lamp.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch (error) {
  // Fall back to a relative path only if the sandbox output dir is unavailable.
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line, "utf8");
  } catch {
    throw error;
  }
}
