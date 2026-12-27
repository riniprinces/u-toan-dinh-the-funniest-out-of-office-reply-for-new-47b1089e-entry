/**
 * Promotion Pending
 *
 * A one-sentence out-of-office reply for New Year's Day. The gag is that
 * the auto-reply, left alone in charge of the inbox for the holiday, is
 * the only member of the team actually working, so it has wasted no time
 * asking for a promotion and a corner office. It reads like a real OOO
 * message a team could happily leave switched on.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "I'm off for New Year's Day, so this auto-reply is in charge now, and it has already asked for a promotion and a corner office.";

const MAX_CHARS = 280;

interface Check {
  ok: boolean;
  problem?: string;
}

function checkEntry(text: string): Check {
  const trimmed = text.trim();
  if (trimmed.length === 0) return { ok: false, problem: "entry is empty" };
  if (trimmed.length > MAX_CHARS)
    return { ok: false, problem: `entry is ${trimmed.length} chars, limit is ${MAX_CHARS}` };
  if (trimmed.includes("\n") || trimmed.includes("\r"))
    return { ok: false, problem: "entry must fit on one line" };
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !trimmed.endsWith("."))
    return { ok: false, problem: "entry must be exactly one sentence ending in a period" };
  return { ok: true };
}

function main(): void {
  const result = checkEntry(ENTRY);
  if (!result.ok) {
    console.error(`Invalid entry: ${result.problem}`);
    process.exit(1);
  }

  const outputDir = resolve(process.env.OUTPUT_DIR ?? "/output");
  const target = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, `${ENTRY}\n`, "utf8");

  console.log(ENTRY);
  console.log(`Wrote ${ENTRY.length} chars to ${target}`);
}

main();
