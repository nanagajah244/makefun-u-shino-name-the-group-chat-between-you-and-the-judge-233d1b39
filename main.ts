// Name the Group Chat Between You and the Judge AI
// Writes ONE group-chat name to /output/entry.txt.
// The name was picked from 7 drafted candidates (see CANDIDATES.md): the
// sharpest single twist is bidding desperately for seventh place — the last
// paid spot (top 7) — in a chat with the very AI that decides the ranking.
// The gate is enforced here too: the entry must be 1-140 chars of UTF-8,
// not whitespace-only, and a single line — fail loudly instead of writing
// an entry that would score 0.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Me, the Judge, and My Desperate Bid for Seventh Place";

if (!ENTRY.trim() || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error("Invalid entry: must be 1-140 chars, one line, not blank.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
