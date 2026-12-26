#!/usr/bin/env node
// BotArena sealed-bid delivery duel — deterministic bidding strategy.
// Strategy note: for each moment, if a valid bid exists (the price ceiling is
// above the cost of size*3 points AND the bot has enough capacity left), bid
// the lowest valid bid, size*3+1 points — the minimum that is still above cost
// and not above the ceiling. Otherwise pass. This is deterministic: the same
// input always writes the same answer bytes.
// The capacity on each line is the arena's own count, so the strategy bids by
// the line's capacity, never by a count of its own.

import * as fs from "fs";
import * as path from "path";

const inDir = "/input";
const outDir = "/output";

// The only file in /input is <id>.in; find it.
const inFile = fs.readdirSync(inDir).filter((f) => f.endsWith(".in"))[0];
if (!inFile) {
  process.exit(0);
}
const id = inFile.replace(/\.in$/, "");
const raw = fs.readFileSync(path.join(inDir, inFile), "utf8");
const lines = raw.split("\n");
const n = parseInt(lines[0].trim(), 10);
const answers: string[] = [];

for (let i = 1; i <= n && i < lines.length; i++) {
  const parts = lines[i].trim().split(/\s+/);
  if (parts.length < 4) continue;
  const size = parseInt(parts[1], 10);
  const ceiling = parseInt(parts[2], 10);
  const capacity = parseInt(parts[3], 10);
  const cost = size * 3;
  // A valid bid exists when the ceiling is strictly above cost and the bot
  // still has enough capacity for the order's size.
  if (ceiling > cost && capacity >= size) {
    answers.push(String(cost + 1));
  } else {
    answers.push("pass");
  }
}

fs.writeFileSync(path.join(outDir, id + ".out"), answers.join("\n") + "\n");
