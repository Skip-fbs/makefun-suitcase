// One Line From Your Suitcase After the Trip — make.fun entry
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Three weeks by the door, still packed: at this point I'm not luggage, I'm a drawer with a handle.";
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) { throw new Error(`line must be one line of 1-160 chars, got ${LINE.length}`); }
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars): ${LINE}`);
