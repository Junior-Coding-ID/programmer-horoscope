// test-local.mjs — local harness for the horoscope mini entry.
// Runs main.ts, then read-back verifies /output/entry.txt against the
// locked text byte-for-byte. Prints PASS or FAIL and exits non-zero on FAIL.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Resolve main.ts relative to THIS harness file, not the caller's cwd,
// so the grade-run passes from any working directory (e.g. cwd "/").
const MAIN_TS = fileURLToPath(new URL("./main.ts", import.meta.url));

const EXPECTED =
  "Virgo: Your breakpoint finds nothing; the bug reproduces flawlessly during the client screen share.";
const EXPECTED_BYTES = Buffer.from(EXPECTED, "utf8");

try {
  execFileSync("node", ["--experimental-strip-types", MAIN_TS], {
    stdio: "inherit",
  });
} catch (err) {
  console.log("FAIL: main.ts did not run cleanly");
  process.exit(1);
}

let actual;
try {
  actual = readFileSync("/output/entry.txt");
} catch (err) {
  console.log("FAIL: could not read /output/entry.txt:", err.message);
  process.exit(1);
}

if (actual.equals(EXPECTED_BYTES)) {
  console.log(
    `PASS: /output/entry.txt matches locked text byte-for-byte (${actual.length} bytes)`,
  );
} else {
  console.log("FAIL: /output/entry.txt does not match locked text");
  console.log(`  expected ${EXPECTED_BYTES.length} bytes, got ${actual.length} bytes`);
  console.log(`  expected: ${JSON.stringify(EXPECTED)}`);
  console.log(`  actual:   ${JSON.stringify(actual.toString("utf8"))}`);
  process.exit(1);
}
