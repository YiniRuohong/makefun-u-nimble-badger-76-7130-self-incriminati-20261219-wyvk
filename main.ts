#!/usr/bin/env node
// Builds the entry artifact from the sentence and the module pieces.
// Writes the validated sentence plus one trailing newline to the path in
// MAKEFUN_OUTPUT (default /output/entry.txt), creating parent directories.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

export async function main(): Promise<void> {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const sentence = validateSentence(SENTENCE);

  for (const line of describeSentence(sentence)) {
    console.log(tag(line));
  }

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${sentence}\n`, "utf8");
  process.stderr.write(`${tag(formatPath(outPath))}\n`);

  console.log(formatCount(sentence.length));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
