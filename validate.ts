// Gate the entry line before anything is printed or written.
import { EntryError } from "./errors.ts";

export const MAX_LENGTH = 199;
const TRAILING_WHITESPACE = /\s$/;

/** Returns the text unchanged, or throws EntryError with the first problem. */
export function validateSentence(text: string): string {
  if (text.length === 0) {
    throw new EntryError("sentence is empty");
  }
  if (text.length > MAX_LENGTH) {
    throw new EntryError(
      `sentence is ${text.length} characters, the limit is ${MAX_LENGTH}`,
    );
  }
  if (TRAILING_WHITESPACE.test(text)) {
    throw new EntryError("sentence has trailing whitespace");
  }
  return text;
}
