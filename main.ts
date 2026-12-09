import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's blunt verdict on its human's life choices, in two parts.
const partA = "One star for your life choices — you adopted me for comfort, then gave me a human ";
const partB = "who works nights, eats standing up, and calls this a plan.";
const entry = partA + partB;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
