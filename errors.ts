// A single error type for every way an entry can be refused.
export class EntryError extends Error {
  readonly reason: string;

  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
    this.reason = reason;
  }
}
