import { mkdirSync, writeFileSync } from "node:fs";

// Seven-Day Desk-Break Plan — make.fun bounty entry, written fresh in this session.
// A day-by-day seven-day desk-break plan for office workers: one routine a day,
// five minutes or less, no equipment. Every day names its exact moves, how long
// to hold or repeat them, and when in the workday to do it. All moves are gentle
// seated or standing desk moves — chin tucks, shoulder rolls, slow neck
// half-circles, seated twists, wrist circles — with eye rest (20-20-20, blinks,
// palming), posture checks and a slow breathing reset spread across the week.
// Entry text: 989 characters, inside the competition's 1–1000 character gate.
const PLAN = `Seven-Day Desk-Break Plan — 5 min a day, no equipment, at your desk.
Mon 9:30 — Neck & shoulders: chin tucks 5×5 sec; shoulder rolls 10 each way; ear-to-shoulder stretch 20 sec each side.
Tue 11:00 — Eyes: 20-20-20: look 20 ft away 20 sec ×3; slow blinks ×10; palms over closed eyes 20 sec. Then 5 breaths: in 4 sec, out 6.
Wed 13:30 — Back: seated twist 20 sec each side; arms up, reach 10 sec; hands clasped behind back, chest opener 15 sec; stand, hands on hips, chest lift 5 sec ×3.
Thu 15:00 — Breathing: sit tall, drop shoulders; in 4 sec, hold 4, out 6, ×5. End: slow neck half-circles 5 each way, chin low.
Fri 10:30 — Posture: ears over shoulders, screen at eye level; shoulder-blade squeezes 10×5 sec; wrist circles 10 each way; stand tall 30 sec.
Sat 10:00 — Full reset: repeat Mon's moves, then 5 breaths; walk 2 min around the room, arms swinging.
Sun 19:00 — Wind down: neck half-circles 5 each way; shoulder shrugs 10×3 sec; breathe in 4, out 6, ×6. Set a Mon 9:30 reminder.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
