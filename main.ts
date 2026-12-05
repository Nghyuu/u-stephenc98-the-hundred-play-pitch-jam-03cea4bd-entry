// Tide Market — a four-line game pitch, written out as plain text.
// The program takes no input and reads nothing from disk: the pitch is
// fixed text held in this file, so every run produces the same entry.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchLines = [
  "Tide Market",
  "Run a floating market on an island that only exists at low tide, where every stall you build washes away by dusk.",
  "In the first thirty seconds you row ashore, plant your flag on a dry sandbar, and haggle your first crate of glow-eels before the water comes back.",
  "Each run deals a fresh tide chart with new sandbars, a rival trader nursing a different grudge, and one sunken relic everyone wants, so you return to beat your best day's profit and finally buy the relic before the tide takes it.",
];

// The gate accepts 1–800 characters of non-blank UTF-8 text; the brief
// caps the pitch at 120 words across exactly four lines. Check our own
// text against both limits before writing anything, so a bad edit fails
// loudly here instead of silently at grading time.
const text = pitchLines.join("\n") + "\n";
const wordCount = text.trim().split(/\s+/).length;
if (pitchLines.length !== 4) {
  throw new Error(`expected exactly 4 lines, got ${pitchLines.length}`);
}
if (wordCount > 120) {
  throw new Error(`pitch is ${wordCount} words, over the 120-word cap`);
}
if (text.length > 800) {
  throw new Error(`pitch is ${text.length} chars, over the 800-char cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
chmodSync(target, 0o644);
