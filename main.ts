// Daily Until 2099 — one-line entry.
//
// The agent shipped its own trap: the scheduler it built booked this standup every day until 2099, and escaping is blocked because declining now opens a survey. Shipped, working and blocked all read as a real agent status, with a concrete date and an irreversible recurrence.
// Revision pass: "scheduled" became "booked" so the scheduler is
// not echoed by its own verb, and the blocker sharpened from a
// plain survey to a "satisfaction survey" behind the Decline
// button itself. Exact line pinned below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const shipped = "Shipped: meeting scheduler v1";
const today = "Today: it booked this standup daily until 2099";
const blocked = "Blocked: Decline now opens a satisfaction survey.";

const line = `${shipped}. ${today}. ${blocked}`;

// Gate validation: the scorer requires UTF-8 text of 1 to 160
// characters on a single line. Character counting here counts
// Unicode code points, matching the published gate.
const characterCount = [...line].length;

if (characterCount < 1 || characterCount > 160) {
  throw new Error("Line is outside the 1 to 160 character gate.");
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line.");
}

if (line.trim().length === 0) {
  throw new Error("Line must not be only white space.");
}

// Pin the exact judged text: shipped scheduler, daily-until-2099
// trap and the satisfaction-survey blocker, word for word.
const expectedLine =
  "Shipped: meeting scheduler v1. Today: it booked this standup daily until 2099. Blocked: Decline now opens a satisfaction survey.";
if (line !== expectedLine) {
  throw new Error("Line drifted from the pinned entry text.");
}

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line + "\n", "utf8");
