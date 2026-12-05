// Tutorial Duty — a four-line game pitch for The Hundred-Play Pitch Jam.
// Writes the pitch as plain text to /output/entry.txt (the sealed gate).
// Deterministic: no input, no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "Name: Tutorial Duty",
  "Hook: You are the goblin who writes the tutorial, and tonight's hero is a speedrunner who skips every single prompt.",
  "Core loop: In the first 30 seconds the hero sprints past your signs, falls into the first pit, and you frantically drag new signs, platforms, and warnings into their path before they die again.",
  "Why replay: Every run the hero is a different archetype — button-masher, pacifist, completionist, speedrunner, tourist — each with its own habits and failure modes, so the same level needs a completely different tutorial, and your score is how few signs it took.",
];

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const entry = LINES.join("\n") + "\n";

// Gate self-check (mirrors the sealed scorer): exactly 4 lines, UTF-8
// text of 1-800 characters, not only whitespace, within 120 words.
const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;
if (LINES.length !== 4) {
  throw new Error(`expected exactly 4 lines, got ${LINES.length}`);
}
if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry is ${entry.length} characters, must be 1-800`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (wordCount > 120) {
  throw new Error(`entry is ${wordCount} words, must be at most 120`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, entry, "utf8");
console.log(`wrote ${OUT_FILE}: ${entry.length} characters, ${wordCount} words, 4 lines`);
