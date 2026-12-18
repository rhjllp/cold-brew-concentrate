// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// Numbers first, adjectives last: 1:8 concentrate, coarse grind, a full
// 16-hour steep, double filtration, 1:1 dilution, and the one secret that
// keeps bitterness out — never squeeze the grounds. Inside 180 characters.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const parts = [
  "100g coarse coffee + 800g cold water in a jar;",
  "stir, cover, steep 16h at room temp.",
  "Filter twice, dilute 1:1 over ice.",
  "Secret: never squeeze the grounds; bitterness hides there.",
];
const entry = parts.join(" ");

// Gate: UTF-8 text of 1 to 180 characters.
if (entry.length < 1 || entry.length > 180) {
  throw new Error("Entry must be within 1-180 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
