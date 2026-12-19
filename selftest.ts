// Exercise every validateSentence rule without touching the artifact.
import { EntryError } from "./errors.ts";
import { validateSentence } from "./validate.ts";

function rejected(text: string): boolean {
  try {
    validateSentence(text);
    return false;
  } catch (error) {
    return error instanceof EntryError;
  }
}

const exact199 = "a".repeat(199);

const cases: Array<[string, () => boolean]> = [
  ["empty", () => rejected("")],
  ["too long", () => rejected("a".repeat(200))],
  ["trailing space", () => rejected("Bug ")],
  ["valid", () => validateSentence("Bug: ok") === "Bug: ok"],
  ["exact 199", () => validateSentence(exact199) === exact199],
];

let all = true;
for (const [label, run] of cases) {
  const ok = run();
  console.log(ok ? `ok ${label}` : `not ok ${label}`);
  all &&= ok;
}

console.log(all ? "PASS" : "FAIL");
process.exitCode = all ? 0 : 1;
