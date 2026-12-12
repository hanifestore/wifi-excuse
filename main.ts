// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef
//
// Brief checklist: ONE line, at most 200 characters, English, the excuse
// in the Wi-Fi's own first-person voice, no paragraphs/lists/links.
// Suggested angles: blinking lights, weak signals, neighbour's microwave,
// too many devices — this line uses the last two literally.
//
// Machine (makefun-winning-patterns §1.12/§1.37/§1.45): excuse frame
// ("Sorry I dropped you") + three escalating beats — 23 devices asking at
// once, next door's microwave screaming at 2.4 GHz (the real interference
// band, so the number is the joke engine, not decoration), then the router
// committing to the bit by hiding behind the printer. The closing clause
// is a new fact, not an echo (§1.4): the printer ended up online and the
// user did not — the drop was a choice of who to save.
// Deliberately NOT the password-relationship machine from the Wi-Fi
// password final: nobody left, nothing is a relic; the router is a coward
// who picked the printer.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I dropped you — 23 devices asked at once, next door's microwave screamed at 2.4 GHz, so I hid behind the printer. It's online. You're not.";

// Self-check the sealed gate before writing: UTF-8 text, 1-200 characters,
// not only whitespace, exactly one line, no link or wallet-like string.
// Fail loudly rather than write a line the scorer would refuse.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`line is ${length} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify byte-for-byte, so a partial or mangled write
// fails here instead of silently scoring zero.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to /output/entry.txt`);
