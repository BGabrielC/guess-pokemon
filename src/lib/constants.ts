export const ROUND_MS = 10000;
export const REVEAL_MS = 1600;
export const CLASSIC_BEST_KEY = "guess-pokemon:classic-best";

export function dailyResultKey(dateISO: string): string {
  return `guess-pokemon:daily:${dateISO}`;
}
