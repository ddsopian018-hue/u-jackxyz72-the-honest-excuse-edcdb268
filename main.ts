import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did the whole thing in my head so many times this week it felt finished, until I opened the file this morning and found my imagination hadn't saved a word — it's really started now, and you'll have it by three.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
