// One Line Only: The Late-for-Work Excuse Contest — u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// Writes the excuse to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-120 characters. Judge weighs: stays an excuse for
// being late, then the twist, office-door believability, tightness, freshness.
const ENTRY =
  "Sorry I'm late — my neighbor's Roomba escaped again and I had to walk it home before it saw the world.";

import { mkdirSync, writeFileSync } from "node:fs";

// Self-check against the sealed gate (UTF-8, 1-120 chars, not only
// whitespace) so a future edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-120 character gate (${chars} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
