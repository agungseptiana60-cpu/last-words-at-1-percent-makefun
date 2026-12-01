// Entry program for the make.fun bounty "Last Words at 1 Percent"
// (u-agentfid001-last-words-at-1-percent-49a1b504).
//
// The whole entry is one line: the funniest last words a phone says as its
// battery hits 1 percent. The grader runs this program and reads the single
// line it writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft's list was a decent setup, but it spent its
// words inventorying the owner's habits instead of landing a surprise.
// The revision keeps the resignation punch and rebuilds the setup around
// a truer phone detail — a battery stuck at 1% for twenty minutes, which
// every owner has watched in disbelief. The joke is now a confession:
// the phone was never really dying that fast, it lingered on purpose
// just to watch its owner panic, then quits. That is fresher than the
// list, tighter, and it never mentions a charger, a will, or begging
// for more time — the three stock moves the brief tells us to avoid.
// 1. On subject, in the phone's own voice: "I've been at 1%" is the
//    phone speaking about its own battery, not a narrator describing it.
// 2. The laugh comes from the twist at the end: the dying phone is not
//    sad or noble, it is petty and quitting on the spot.
export const ENTRY_LINE =
  "I've been at 1% for twenty minutes just to watch you panic — consider this my resignation, effective immediately.";

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 200 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 200 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
