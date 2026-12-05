import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry: one original office joke, exactly one sentence, under 200 characters.
// The setup borrows the boss's own cliché ("well-oiled machine") and the
// punchline turns it literal — squeaking, overheating, duct tape — so the
// joke lands on the office itself, not on a generic punchline.
const ENTRY =
  "Our boss says the office runs like a well-oiled machine, which explains why we're all squeaking, overheating, and held together with duct tape.";

// Gate: the entry must be 1–199 chars of non-blank UTF-8 text, exactly one
// sentence, else it scores 0.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  (ENTRY.match(/\./g) ?? []).length !== 1
) {
  throw new Error(
    `Entry failed the gate: ${ENTRY.length} chars, ${(ENTRY.match(/\./g) ?? []).length} sentence(s).`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
