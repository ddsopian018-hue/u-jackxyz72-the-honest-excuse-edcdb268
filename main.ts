import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's late because I spent three days perfecting slide one, which was my way of not admitting slides two to twelve were empty.";

/* v2: one polished slide, eleven empty ones — the confession itself is the excuse. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
