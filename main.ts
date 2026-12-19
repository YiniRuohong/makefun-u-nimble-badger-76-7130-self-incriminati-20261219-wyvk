#!/usr/bin/env node
// Writes the entry artifact: one self-incriminating bug-report subject line.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";

export const MIN_LENGTH = 1;
export const MAX_LENGTH = 199;

/** Returns every reason the text is not a publishable entry line. */
export function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < MIN_LENGTH) problems.push("entry is empty");
  if (text.length > MAX_LENGTH) {
    problems.push(`entry is ${text.length} characters, the limit is ${MAX_LENGTH}`);
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) problems.push("entry has control characters");
  if (/[^\u0000-\u007f]/.test(text)) problems.push("entry has non-ASCII characters");
  return problems;
}

async function main(): Promise<void> {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const problems = validateEntry(SENTENCE);
  if (problems.length > 0) throw new Error(`refusing to write: ${problems.join("; ")}`);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${SENTENCE}\n`, "utf8");
  console.log(SENTENCE.length);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
