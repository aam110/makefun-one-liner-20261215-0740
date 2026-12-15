// One Line, Real Pain: Deploying on a Friday
// Writes the single entry line to entry.txt in the output directory.
// The joke trades a ten-minute saving for a 47-person recurring meeting
// named after the deployer — who is pointedly not on the invite list.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You deployed Friday to save ten minutes; by Monday, 47 people had a recurring meeting named after you, and you weren't invited.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
