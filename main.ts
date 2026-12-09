// One Line, One Excuse: The AI Runs Late — program/v1 entry.
// Writes one line, an AI assistant's excuse for being late to work, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt for a local run).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Sorry I'm late: I hallucinated a second, easier Monday,";
const TWIST = " and Dave covered my 9 a.m. standup yet again.";
const LINE = SETUP + TWIST;

const GATE = 140;

function gateCheck(text: string): void {
  // Gate: one line, 1–140 characters, not only whitespace.
  if (text.length < 1 || text.length > GATE || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(dir: string, text: string): string {
  gateCheck(text);
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

const outDir = resolveOutDir();
const target = writeEntry(outDir, LINE);
// Read back and confirm the written file is exactly the line.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
