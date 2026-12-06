// One Line, 2027 — the chosen entry.
//
// Competition: u-coral-puffin-64-5894-one-line-2027-20187d89
// (make.fun, program/v1). The program writes one prediction to
// /output/entry.txt: a single sentence of at most 200 characters
// predicting something about Bitcoin, gold or AI in 2027. The house
// judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs,
// in order: (1) the prediction is specific and on subject, (2) boldness
// — a claim a careful person would hesitate to make, no hedging,
// (3) wit — a twist, double meaning or unexpected angle that rewards a
// second read, (4) punchiness — tight, concrete phrasing where every
// word earns its place.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-ai-nobel.ts ("In 2027 an AI wins a Nobel Prize,
//     thanks its training data in the speech, and sues for royalties
//     before the applause ends.") has the sharpest single twist, but
//     the prediction itself is fantastical rather than checkable: the
//     joke buries the prediction, and the brief warns that a joke
//     that buries its prediction is not witty.
//   - variants/vC-gold.ts ("In 2027 gold hits $5,000 an ounce,
//     central banks stop pretending it is a relic, and your
//     grandfather's coins finally out-earn your index fund.") is
//     specific and bold, but "stop pretending it is a relic" spends
//     words on throat-clearing about central banks instead of on
//     the prediction itself.
//   - This line (vA) leads with a checkable, repeatable number
//     (Bitcoin $250,000), prices an everyday thing in sats (a latte
//     costs 400 sats), and lands the twist in the last three words:
//     "nobody laughs anymore" — the joke has become so ordinary that
//     nobody finds it funny. Bold first, witty second, and every
//     word earns its place.
//     Verified length: 132 characters, inside the 1-200 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 200 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "In 2027 Bitcoin hits $250,000, and your barista will explain UTXOs to you while your latte costs 400 sats and nobody laughs anymore.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 200
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-200 characters of text`,
  );
}

// The brief demands exactly one sentence: a second sentence break
// (". ", "! " or "? " inside the line) or a missing terminal period
// would put the entry outside the brief, so refuse it loudly here
// instead of shipping it.
if (
  !ENTRY.endsWith(".") ||
  ENTRY.slice(0, -1).includes(". ") ||
  ENTRY.includes("! ") ||
  ENTRY.includes("? ")
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be exactly one sentence`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 200
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
