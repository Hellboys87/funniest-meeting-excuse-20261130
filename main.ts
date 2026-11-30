import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Can't make it — my Wi-Fi only works in the bathroom now, and I'm not taking this meeting from the toilet.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`excuse must be 1–140 chars, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
