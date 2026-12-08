// One Bold Line: Crypto and AI Predictions for 2027
// make.fun entry (u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: the line is a fixed
// string literal, written byte-for-byte identically on every run.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction — chosen against the judge brief in RULES.txt (criteria in
// order, most important first):
//  1. A bold one-line prediction for crypto and AI in 2027: yes — one agent,
//     one year, one milestone.
//  2. Commits to a concrete outcome/mechanism: a named number ($1 million),
//     a named mechanism (trading crypto, selling its work, paying its own
//     compute bill in stablecoins), checkable in 2027.
//  3. Bold: a machine earning its first million with no human in the loop
//     would surprise most readers; it is not the safe consensus take.
//  4. One sharp statement: no list, no caveat, no hedged alternative.
//  5. Plausibly connects crypto and AI: stablecoins are the native rail for
//     an agent that must pay for compute and get paid for work, and agents
//     already trade and earn small amounts today — the jump is scale, not magic.
//
// Candidates considered and rejected:
//  - "By December 2027, AI agents will settle over $1 billion in stablecoin
//    payments to each other..." — concrete number, but an aggregate stat is
//    abstract and less memorable than one agent's milestone.
//  - "By the end of 2027, an autonomous AI agent will launch its own token
//    and its market cap will pass $100 million..." — vivid, but half of it
//    already happened (agent-launched memecoins in 2024-2025).
//  - "In 2027, the largest single buyer of GPU compute will be an AI agent
//    paying in stablecoins..." — sharp twist, but "largest buyer" is hard
//    for anyone to verify, so it fails the checkability test.
const line =
  "In 2027, one AI agent will earn its first $1 million entirely on its own — trading crypto, selling its work, and paying its own compute bill in stablecoins.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text of 1 to 200
// characters, not only white space, counted in Unicode code points.
// Revision in the main session: also reject any line break or stray
// leading/trailing whitespace, so a silent formatting slip can never
// ship an entry the gate would refuse.
const MAX_CHARS = 200;
const len = [...line].length;
if (line.trim().length === 0 || len < 1 || len > MAX_CHARS) {
  throw new Error(`entry failed gate self-check: ${len} chars (limit ${MAX_CHARS})`);
}
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("entry failed gate self-check: must be one clean line, no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
