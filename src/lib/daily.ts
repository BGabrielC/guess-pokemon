import { hashString } from "./rng";

export function todayISO(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function dailySeed(dateISO: string): number {
  return hashString(`guess-pokemon:${dateISO}`);
}

export function buildShareGrid(results: boolean[]): string {
  return results.map((correct) => (correct ? "🟩" : "🟥")).join("");
}

export function buildShareText(
  dateISO: string,
  results: boolean[],
  score: number,
  url: string,
): string {
  const correct = results.filter(Boolean).length;
  return [
    `Guess the Pokémon · ${dateISO}`,
    `${correct}/${results.length} ${buildShareGrid(results)}`,
    `Score: ${score}`,
    url,
  ].join("\n");
}
