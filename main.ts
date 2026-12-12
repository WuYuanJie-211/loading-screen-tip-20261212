import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const tip =
  "Tip: saying 'just circling back' lets you chase a coworker while pretending the follow-up was their idea.";

if (tip.length < 1 || tip.length > 160 || /[\r\n]/.test(tip)) {
  throw new Error(`tip must be one line of 1-160 characters, got ${tip.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
chmodSync("/output/entry.txt", 0o644);
