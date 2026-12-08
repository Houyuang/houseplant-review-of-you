// Entry for make.fun pool u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// "Your Houseplant's One-Line Review of You"
// Writes the entry bytes to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the exact same bytes to stdout. Node standard library only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You've watered me 12 times this year and photographed me 47 — I'm not your plant, I'm your personality.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
process.stdout.write(ENTRY);
