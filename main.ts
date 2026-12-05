// Seven-Day Desk-Break Plan — make.fun bounty entry (v2).
// Writes the plan as UTF-8 text to /output/entry.txt (or $OUTPUT_PATH).
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Seven-Day Desk-Break Plan: 5 minutes a day, at your desk, no equipment. One line a day, slow and gentle. Stop any move that hurts; all seated, no floor work.

Mon 10:00 — Neck: chin tucks, 8 x 3 seconds; ear to shoulder, hold 10 seconds each side; shoulder rolls, 10 each way.
Tue 11:00 — Eyes: gaze 20 feet away for 20 seconds, 3 times; slow blinks, 10 times; rest closed eyes under warm palms, 30 seconds.
Wed 10:30 — Back: sit tall, arch then round your spine, 8 times; gentle seated twist, hold 15 seconds each side.
Thu 14:00 — Shoulders: shrug and drop, 10 times; squeeze shoulder blades, hold 5 seconds, 8 times; arm circles, 10 each way.
Fri 10:00 — Posture: sit tall, chin tucked, shoulders back; hold 30 seconds, 3 times; stand, reach arms up, 20 seconds.
Sat 09:00 — Breath: breathe in 4, out 6 seconds, 6 times; slow head turns left and right, 5 each way; wrist circles, 10 each way.
Sun 16:00 — Reset: repeat your favorite move from each day for 30 seconds; finish with 6 slow breaths.`;

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(`wrote ${entry.length} chars (${Buffer.byteLength(entry, "utf8")} bytes) to ${out}`);
