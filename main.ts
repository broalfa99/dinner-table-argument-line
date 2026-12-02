import { mkdirSync, writeFileSync } from "node:fs";

// The Dinner Table Argument Line — one sharp sentence arguing an
// unpopular food opinion, the kind a guest blurts out mid-meal: the
// "family recipe" defence is really a gag order on the salt shaker.
// Every guest at the table has a stake in it — the cook's pride
// versus everyone's taste buds.
const LINE =
  "Anyone who says 'it's a family recipe' really means 'you're not allowed to say it needs salt.'";

// Write the line exactly as-is: a single sentence, no trailing
// newline, so the gate sees 1-180 characters of plain text.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
