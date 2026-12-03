// Sell Sunscreen to a Vampire — make.fun entry program.
//
// Writes the one-liner to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The line is a fixed string: the program's whole
// job is to deliver it byte-exactly, with no trailing newline, so the
// gate sees exactly the 140 characters the line holds.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your daughter's Saturday soccer game kicks off at noon \u2014 one bottle of SPF 50 and you're on the sideline cheering, not bursting into flames.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} characters; the gate needs 1-199`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
