// Bitcoin Price Call: Call the Bitcoin number
// Writes one 280-character-max forecast to /output/entry.txt:
// a specific BTC/USD price for 00:00 UTC on 8 December 2026
// plus the reasoning behind it. Text only; no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC $44,800 at 00:00 UTC, 8 Dec 2026. The 5 Dec flush to $40,833 cleared weak hands and buyers lifted price back to $45,000, so with $43,000 reclaimed the recovery grinds toward that bounce high; losing $41,000 voids it, then $40,833 retests.";

const chars = [...FORECAST].length;
if (chars < 1 || chars > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
