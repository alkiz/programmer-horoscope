// main.ts — "Funniest One-Line Programmer Horoscope"
// (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).
//
// The entry's program: writes one horoscope line for a programmer
// to /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR
// stands in for /output (the same convention the program/v1 harness uses).
// Deterministic: the line is a constant — no clock, no randomness, no input,
// no environment-dependent order — so every run writes the exact same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 159 characters, not only white
// space (this line is 130 characters).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The horoscope, in three beats: the planetary framing, the on-call turn,
// then the sting — the pager only ever rings about the service you
// inherited, never the one you wrote. Beat order matters: it has to sound
// like a real horoscope until the last few words, when it lands on the
// inherited service every developer dreads.
const FRAMING = 'Saturn enters your on-call rotation this week:';
const TURN = 'the pager will ring only while you sleep,';
const STING = 'and only about the service you inherited.';

// Join with exactly one space so the three beats read as one sentence flow,
// not three fragments.
function buildLine(parts: string[]): string {
  return parts.join(' ');
}

const LINE = buildLine([FRAMING, TURN, STING]);

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 159 characters, not only white space.
const MAX_CHARS = 159;
if (LINE.length === 0 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `Horoscope line must be 1 to ${MAX_CHARS} characters, got ${LINE.length}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
