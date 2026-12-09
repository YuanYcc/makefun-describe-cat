// Describe Your Cat in One Line — make.fun entry.
// One specific cat, carried by three exact habits instead of cuteness:
// where he sleeps, what he screams at, and the plant crime on a monthly cadence.
import { mkdirSync, writeFileSync } from "node:fs";

const cat =
  "A grey tabby who sleeps in the sink, screams at doors he begged to have closed, and knocks exactly one plant off the shelf every month, never the same one twice.";

if (cat.length < 1 || cat.length > 200) {
  throw new Error(`expected 1-200 characters, got ${cat.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", cat + "\n", "utf8");
console.log(cat);
