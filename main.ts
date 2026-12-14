import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* A single honest confession, filed exactly where the grader looks. */
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const pieces = [
  "It's late because I spent three days perfecting slide one, ",
  "which was my way of not admitting slides two to twelve were empty.",
];
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), pieces.join("") + "\n", "utf8");
