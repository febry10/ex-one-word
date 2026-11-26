// Describe Your Ex in One Word — entry program.
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = "Spam";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(ENTRY);
process.exit(0);
