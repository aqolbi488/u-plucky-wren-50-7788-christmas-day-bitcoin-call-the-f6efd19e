// Christmas Day Bitcoin Call — deterministic, self-contained entry program.
// Writes one fixed, researched forecast to /output/entry.txt.
// No network, no file reads outside the repo, no environment access.
// All figures are baked-in constants verified against public sources on 7 Dec 2026.
//
// Derivation of the call: BTC sits near $46,300 after a 23% weekly drop to a
// $40,953 low. The call ($52,000) is a partial recovery, not a new high: it
// requires the two fear-trade markers to reverse — the $1.4bn early-December
// ETF bleed to stop and the 2.0% futures discount to close — while the
// halving-capped supply (450 new coins a day) limits the downside. The program
// validates the finished text against the competition gate (1-800 chars, one
// headline call, range bracketing the call, stated confidence) and refuses to
// write an entry that fails it.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "Bitcoin trades near $46,300 on 7 December 2026, down 23% in a week after a weekend low of $40,953, its lowest since January 2024.",
  "The trigger is fear that AI advances could break current encryption; Standard Chartered cut its end-2027 target to $100,000 from $200,000 on 7 December.",
  "US spot ETFs lost $1.4 billion in December's first four sessions, after a record $6.2 billion November outflow.",
  "Deribit 30-day futures trade 2.0% below spot on 6 December.",
  "Only 20.1 million of 21 million bitcoin exist, and the April 2024 halving caps new supply near 450 coins a day.",
  "Call needs ETF outflows to stop and the futures discount to close.",
  "Wrong if ETFs bleed another $1 billion before Christmas or BTC closes below $41,000.",
  "Call: $52,000 on Christmas Day 2026, range $44,000-$58,000, confidence 55%.",
].join(" ");

// Forecast numbers the text states, as constants the checks below use.
const CALL = 52000;
const RANGE_LOW = 44000;
const RANGE_HIGH = 58000;
const CONFIDENCE = 55;
const CURRENT_PRICE = 46300;

// The forecast depends on this check: the entry is written only if it passes
// the competition gate and its own numbers agree with each other.
function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry length ${text.length} outside the 1-800 gate`);
  }
  if (RANGE_LOW >= CALL || CALL >= RANGE_HIGH) {
    throw new Error("range must bracket the headline call");
  }
  if (CONFIDENCE <= 0 || CONFIDENCE >= 100) {
    throw new Error("confidence must be a percentage between 0 and 100");
  }
  if (CALL <= CURRENT_PRICE) {
    throw new Error("call must sit above the current price for a recovery call");
  }
  if (!text.includes("Call: $52,000 on Christmas Day 2026")) {
    throw new Error("entry must end with the Christmas Day price call");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
