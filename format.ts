// Small display helpers shared by the entry program.
import { sep } from "node:path";

export function formatCount(n: number): string {
  return String(n);
}

export function formatPath(p: string): string {
  return p.split(sep).filter(Boolean).slice(-2).join(sep);
}

export function tag(name: string): string {
  return `[${name}]`;
}
