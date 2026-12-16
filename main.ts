import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 6:40 a.m. my neighbor Rosa filmed 11 seconds of me chasing our trash bin in boxer shorts, then captioned it 'local man finally takes something out.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
