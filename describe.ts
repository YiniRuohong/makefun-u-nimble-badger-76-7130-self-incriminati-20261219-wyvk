// Read-only facts about the entry line, one report line each.
const ENDS_WITH_PUNCTUATION = /[.!?]$/;
const WORD_BREAK = /\s+/;

export function describeSentence(text: string): string[] {
  const characters = text.length;
  const words = text.trim().split(WORD_BREAK).filter(Boolean).length;
  const punctuation = ENDS_WITH_PUNCTUATION.test(text) ? "yes" : "no";

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${punctuation}`,
  ];
}
