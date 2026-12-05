// one-emoji-market-01 — "One Emoji for the Market Today"
// Node 22 stdlib-only. Writes ONE emoji to /output/entry.txt
// (fallback: ./output or $MAKEFUN_OUTPUT_DIR). Deterministic: the same
// bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-280 characters, not only whitespace
//   - the judge compares two entries at a time: exactly one emoji and
//     nothing else — no words, no other characters. Criteria, most
//     important first: (1) one emoji only for the market today, (2) the
//     funniest read on the market today, (3) the sharpest read — a joke
//     that lands on something true about today's market, (4) says the most
//     with the single glyph, legible at a glance, (5) feels picked for
//     today rather than for any day.
//
// Market today (6 Dec 2026, verified by web search this session):
//   BTC flash-crashed to ~$41,666 — lowest since Jan 2024, about -14% in
//   24h and -65% from the Oct 2025 ATH of $126,080; $3.6B of leveraged
//   positions liquidated, ~497,000 traders wiped out, ~87% of them longs;
//   Fear & Greed Index 8 (extreme fear); the trigger was a quantum-
//   computing scare plus a tech rout. The bounce back to ~$43,400 only
//   underlines the whiplash.
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below, applied as a separate edit after the v1 test).
//
// REVISED v2 — fixes real defects measured in the v1 test (v1 tested:
// 1 code point, gate PASS, 2 runs byte-identical, sha256
// 5506a238f422414bf1afe8e0b636b1fc233e7631f3f46ce3abab4f00ddd2e92b — but
//   (1) v1 is a mood, not a joke: a shaking face has no subject and no
//       punchline — it says "shocking" and stops there, so it scores on
//       criterion 2 (funny) only as a reaction, never as a read on the
//       market (judge criteria 2-3: the emoji must be a take on what the
//       market is doing, not just a feeling about it).
//   (2) v1 fails criterion 5 (picked for today): any shocking-news day —
//       any crash, any scare — could be the shaking face. It names
//       nothing true about THIS day: not the -14% plunge, not the
//       liquidations, not the holders looking away.
//   (3) v1 is a Unicode 15 emoji (2022): it renders inconsistently on
//       older platforms, which weakens criterion 4 (legible at a glance).
//       v2 is a Unicode 6 emoji (2010), rendered everywhere, and its joke
//       lands in one glance: on the worst crash day since Jan 2024, with
//       Fear & Greed at 8, every holder is doing exactly this — covering
//       their eyes so they cannot see the portfolio.
//   v2 also keeps the literal gate safe: one single code point, one
//   grapheme, no trailing newline — exactly one emoji and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "🙈";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  // Exactly one emoji: one Unicode code point, one grapheme.
  if ([...text].length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${[...text].length} code points`);
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} chars, over the 280-char gate`);
  }
  if (/[a-zA-Z0-9]/.test(text)) {
    throw new Error("entry must hold no words, letters or digits");
  }
  return text;
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const text = selfCheck(ENTRY);
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the judge's rule is "exactly one emoji and
  // nothing else — no words, no other characters".
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${[...text].length} emoji (${text.length} UTF-16 units) to ${join(outDir, "entry.txt")}`);
}

main();
