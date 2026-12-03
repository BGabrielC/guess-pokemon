export interface Generation {
  id: number;
  region: string;
  start: number;
  end: number;
}

export const GENERATIONS: Generation[] = [
  { id: 1, region: "Kanto", start: 1, end: 151 },
  { id: 2, region: "Johto", start: 152, end: 251 },
  { id: 3, region: "Hoenn", start: 252, end: 386 },
  { id: 4, region: "Sinnoh", start: 387, end: 493 },
  { id: 5, region: "Unova", start: 494, end: 649 },
  { id: 6, region: "Kalos", start: 650, end: 721 },
  { id: 7, region: "Alola", start: 722, end: 809 },
  { id: 8, region: "Galar", start: 810, end: 905 },
  { id: 9, region: "Paldea", start: 906, end: 1025 },
];

export const NATIONAL_DEX_LIMIT = 1025;
export type GenerationId = Generation["id"] | "all";

export function generationFor(id: number): Generation | undefined {
  return GENERATIONS.find(
    (generation) => id >= generation.start && id <= generation.end,
  );
}

export function generationById(id: GenerationId): Generation | undefined {
  return typeof id === "number"
    ? GENERATIONS.find((generation) => generation.id === id)
    : undefined;
}

export function rangeFor(id: GenerationId): { start: number; end: number } {
  if (id === "all") {
    return { start: 1, end: NATIONAL_DEX_LIMIT };
  }

  const generation = generationById(id);
  return generation
    ? { start: generation.start, end: generation.end }
    : { start: 1, end: 1 };
}

export function idsForRange(id: GenerationId): number[] {
  const { start, end } = rangeFor(id);
  const ids: number[] = [];

  for (let current = start; current <= end; current += 1) {
    ids.push(current);
  }

  return ids;
}
