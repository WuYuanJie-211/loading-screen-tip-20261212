import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const tip =
  'Starting your 11-day-late email with "Apologies for the delay" costs 0 energy and fools exactly 0 recipients.';

if (tip.length < 1 || tip.length > 160) {
  throw new Error(`tip length ${tip.length} outside gate 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
chmodSync("/output/entry.txt", 0o644);
