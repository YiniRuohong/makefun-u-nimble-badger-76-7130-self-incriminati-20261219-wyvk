#!/usr/bin/env node
// Builds the entry artifact from the sentence and the module pieces.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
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

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
