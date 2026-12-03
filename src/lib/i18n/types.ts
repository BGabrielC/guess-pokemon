import type { PokemonType } from "../pokemonTypes";

export type Locale = "en" | "es";

export const LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "data-locale";

export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
};

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  app: {
    name: string;
    tagline: string;
    footer: string;
    sourceNotice: string;
  };
  modes: {
    label: string;
    classic: string;
    classicDescription: string;
    daily: string;
    dailyDescription: string;
  };
  generation: {
    label: string;
    all: string;
  };
  game: {
    start: string;
    next: string;
    playAgain: string;
    backToMenu: string;
    seeResults: string;
    round: string;
    of: string;
    score: string;
    streak: string;
    best: string;
    loading: string;
    loadError: string;
    prompt: string;
    correct: string;
    wrong: string;
    outOfTime: string;
    itWas: string;
  };
  result: {
    finished: string;
    score: string;
    correctCount: string;
    bestStreak: string;
    newBest: string;
  };
  daily: {
    title: string;
    description: string;
    completed: string;
    comeBack: string;
    result: string;
    share: string;
    copied: string;
    shareError: string;
  };
  types: Record<PokemonType, string>;
  theme: {
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };
  language: {
    label: string;
  };
}
