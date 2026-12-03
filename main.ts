// main.ts — "Seven-Day Desk-Break Plan"
// make.fun bounty: u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes exactly one original seven-day desk-break plan to
// <output-dir>/entry.txt (default output dir is /output, as the grader
// expects).
//
// Deterministic by construction: no network, no wall-clock, no randomness.
// Node 22, stdlib only.
//
// The plan ("The 7-Day Desk Reset"): one body part a day, five minutes,
// no equipment, done at the desk chair; Day 7 stacks the week's moves
// into one full reset. Every day ends the same way — 20-20-20 eye rest,
// a tall-posture cue, and a slow breathing reset — so the plan carries
// stretches, eye rest, posture work and breathing on every single day.
// Every move is gentle and seated or chair-supported: no twisting under
// load, no fast neck circles, no held breath, no floor work.

// The entry text. Single string, no trailing newline in the file.
const ENTRY =
  "The 7-Day Desk Reset: 5 min a day, no equipment, at your chair. One body part a day, Day 7 stacks them all.\n" +
  "D1 Neck, 09:30: chin tucks x8 (5-sec holds); ear-to-shoulder 15 sec each side; half-circles x4 each way.\n" +
  "D2 Shoulders, 10:15: shoulder rolls x10 back; blade squeezes x10 (5-sec holds); reach up 10 sec.\n" +
  "D3 Eyes, 11:00: 20-20-20 — look 20 ft away 20 sec, x3; slow blinks x10; palms over closed eyes, 20 sec.\n" +
  "D4 Back, 13:30 after lunch: side bends 15 sec each side; chest opener 15 sec, hands clasped; gentle twist, 15 sec a side.\n" +
  "D5 Hips & legs, 15:00: seated march x20; ankle circles x10 each foot; stand, hold chair, calf raises x10.\n" +
  "D6 Hands, 16:30: wrist circles x10 each way; finger spreads x10; prayer stretch 15 sec; shake hands loose.\n" +
  "D7 Full reset, 17:00: chin tucks x5, blade squeezes x5, side bends 10 sec a side, 20-20-20 eyes, breathe in 4, out 6, x6.\n" +
  "Every day ends the same: 20-20-20 eyes 20 sec, sit tall, shoulders down, breathe in 4, out 6, x4. Stop if it hurts.";

// Gate: the entry must be UTF-8 text of 1-1000 characters, not only
// whitespace. (Character count is code points, matching the gate.)
function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry length ${length} is outside the 1-1000 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
}

function main(): void {
  // Optional first argument overrides the output directory (used for
  // local verification runs); the grader runs with no argument and
  // gets /output/entry.txt.
  const outDir = process.argv[2] ?? "/output";
  const outPath = `${outDir}/entry.txt`;

  // Validate before writing: nothing invalid ever reaches the file.
  validateEntry(ENTRY);

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts the whole file content, so the
  // file is exactly the entry and nothing else.
  writeFileSync(outPath, ENTRY, "utf8");

  // Read-back self-check: what is on disk must be byte-identical to
  // the validated entry, and must still pass the gate.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from the entry");
  }
  validateEntry(back);
}

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

main();
