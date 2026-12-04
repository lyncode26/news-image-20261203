// Entry program for make.fun competition news-image-20261203
// (Node 22, standard library only).
//
// The entry itself is a single picture, entry.png, stored beside this
// file in the repository. The grader runs this program with no network
// and reads the picture it leaves in the output directory, so this
// program's only job is to deliver entry.png there byte-for-byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), destination);

// The gate accepts at most 1 MiB; fail loudly here rather than ship a
// picture the sealed scorer would refuse before the judge ever sees it.
const { size } = statSync(destination);
if (size > 1_048_576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB cap`);
}
console.log(`wrote ${destination} (${size} bytes)`);
