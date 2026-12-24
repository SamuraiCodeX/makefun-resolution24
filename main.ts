// "Dumplings for Surviving January 1st" — a New Year's resolution
// already broken, and exactly how: one whole day of virtue,
// rewarded on January 2nd with the very thing it banned.
//
// The bounty wants one funny line of at most 160 characters naming
// the resolution and how it broke — no title, no wrapping quotes.
// That is validated before writing, so a bad edit fails loudly
// instead of handing in a broken entry.
//
// Pure Node.js stdlib, deterministic, no network. Writes
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) with
// exactly the line plus one trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Dumplings for Surviving January 1st";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const line =
  "My resolution was fewer takeouts; I broke it on January 2nd, ordering dumplings to celebrate surviving January 1st without takeout.";

function validate(candidate: string): { chars: number; words: number } {
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error(`[${TITLE}] entry must be a single line`);
  }
  if (candidate !== candidate.trim()) {
    throw new Error(`[${TITLE}] entry must not have leading/trailing space`);
  }
  if (/^["“]/.test(candidate) && /["”]$/.test(candidate)) {
    throw new Error(`[${TITLE}] entry must not be wrapped in quotes`);
  }
  const chars = [...candidate].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `[${TITLE}] entry is ${chars} chars, outside ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  return { chars, words: candidate.split(/\s+/).length };
}

const { chars, words } = validate(line);

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`[${TITLE}] wrote ${outPath} (${chars}/${MAX_CHARS} chars, ${words} words)`);
console.log(line);
