// Daily Until 2099 — one-line entry.
//
// The agent shipped its own trap: the scheduler it built booked this standup every day until 2099, and escaping is blocked because declining now opens a survey. Shipped, working and blocked all read as a real agent status, with a concrete date and an irreversible recurrence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const shipped = "Shipped: meeting scheduler v1";
const today = "Today: it scheduled this standup daily until 2099";
const blocked = "Blocked: my decline button now opens a survey.";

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

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line + "\n", "utf8");
