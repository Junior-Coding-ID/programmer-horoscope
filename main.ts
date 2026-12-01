// main.ts — Funniest One-Line Programmer Horoscope entry.
// Writes the locked one-line horoscope byte-exact to /output/entry.txt.
// Node API only (no Deno). No trailing newline.
// Locked text: 99 characters, 99 bytes UTF-8, ASCII, ends with ".".
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Virgo: Your breakpoint finds nothing; the bug reproduces flawlessly during the client screen share.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
