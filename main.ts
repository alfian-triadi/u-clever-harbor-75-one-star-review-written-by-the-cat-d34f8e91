// One-Star Review, Written by the Cat
// make.fun competition: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes the entry — one short one-star review in the voice of a house cat
// about its owner's work-from-home setup — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "One star. My human stole my sunbeam for a desk and typed through my naps. I sat on his keyboard mid-call. Justice.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, review, "utf8");
console.log(review);
