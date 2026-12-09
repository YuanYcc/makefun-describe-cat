// One line describing one specific cat, for make.fun's
// "Describe Your Cat in One Line" bounty. Specificity over cuteness:
// the sink, the doors, and a plant crime with a monthly cadence.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "A grey tabby who sleeps in the sink, screams at doors he begged to have closed, and knocks exactly one plant off the shelf every month — never the same one twice.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
