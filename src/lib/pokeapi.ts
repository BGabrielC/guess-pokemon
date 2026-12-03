import {
  baseStatTotal,
  officialArtworkUrl,
  type PokemonStats,
  type PokemonSummary,
} from "./pokemon";
import { isPokemonType } from "./pokemonTypes";

const API_URL = "https://pokeapi.co/api/v2";
const REVALIDATE = 86400;

interface ApiStat {
  base_stat: number;
  stat: { name: string };
}

interface ApiPokemon {
  id: number;
  name: string;
  types: Array<{ type: { name: string } }>;
  stats: ApiStat[];
  sprites: {
    front_default: string | null;
    other?: {
      showdown?: { front_default?: string | null };
      "official-artwork"?: { front_default?: string | null };
    };
  };
  cries?: { latest?: string | null };
}

interface ApiPokemonList {
  results: Array<{ name: string; url: string }>;
}

const STAT_MAP: Record<string, keyof PokemonStats> = {
  hp: "hp",
  attack: "attack",
  defense: "defense",
  "special-attack": "specialAttack",
  "special-defense": "specialDefense",
  speed: "speed",
};

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: REVALIDATE },
  });

  if (!response.ok) {
    throw new Error(`PokeAPI request failed (${response.status}) for ${path}`);
  }

  return (await response.json()) as T;
}

export interface PokemonIndexEntry {
  id: number;
  name: string;
}

export function pokemonIdFromUrl(url: string): number {
  const match = url.match(/\/pokemon\/(\d+)\/?$/);
  return match ? Number.parseInt(match[1], 10) : 0;
}

export async function getPokemonIndex(
  limit = 1025,
): Promise<PokemonIndexEntry[]> {
  const data = await fetchJson<ApiPokemonList>(`/pokemon?limit=${limit}`);

  return data.results
    .map((entry) => ({ id: pokemonIdFromUrl(entry.url), name: entry.name }))
    .filter((entry) => entry.id > 0);
}

export function normalizePokemon(data: ApiPokemon): PokemonSummary {
  const stats: PokemonStats = {
    hp: 0,
    attack: 0,
    defense: 0,
    specialAttack: 0,
    specialDefense: 0,
    speed: 0,
  };

  for (const entry of data.stats) {
    const key = STAT_MAP[entry.stat.name];
    if (key) {
      stats[key] = entry.base_stat;
    }
  }

  const showdown = data.sprites.other?.showdown?.front_default ?? null;
  const artwork =
    data.sprites.other?.["official-artwork"]?.front_default ??
    officialArtworkUrl(data.id);

  return {
    id: data.id,
    name: data.name,
    types: data.types.map((entry) => entry.type.name).filter(isPokemonType),
    stats,
    bst: baseStatTotal(stats),
    sprite: showdown ?? data.sprites.front_default,
    artwork,
    cry: data.cries?.latest ?? null,
  };
}

export async function getPokemon(id: number): Promise<PokemonSummary> {
  const data = await fetchJson<ApiPokemon>(`/pokemon/${id}`);
  return normalizePokemon(data);
}
