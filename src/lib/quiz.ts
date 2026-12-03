import type { PokemonIndexEntry } from "./pokeapi";
import { randomInt, shuffle } from "./rng";

export const ROUND_OPTIONS = 4;
export const CLASSIC_ROUNDS = 10;
export const DAILY_ROUNDS = 5;

export const BASE_POINTS = 100;
export const TIME_BONUS = 50;
export const STREAK_BONUS = 10;

export interface QuizOption {
  id: number;
  name: string;
}

export interface QuizRound {
  answerId: number;
  options: QuizOption[];
}

export function buildRound(
  rng: () => number,
  byId: Map<number, PokemonIndexEntry>,
  allowedIds: number[],
  excludeIds: number[] = [],
  optionCount = ROUND_OPTIONS,
): QuizRound | null {
  if (allowedIds.length < optionCount) {
    return null;
  }

  const available = allowedIds.filter((id) => !excludeIds.includes(id));
  const answerPool = available.length >= optionCount ? available : allowedIds;
  const answerId = answerPool[randomInt(rng, 0, answerPool.length - 1)];
  const answer = byId.get(answerId);

  if (!answer) {
    return null;
  }

  const options: QuizOption[] = [{ id: answer.id, name: answer.name }];
  const used = new Set<number>([answerId]);
  let guard = 0;

  while (options.length < optionCount && guard < 2000) {
    guard += 1;
    const candidateId = allowedIds[randomInt(rng, 0, allowedIds.length - 1)];

    if (used.has(candidateId)) {
      continue;
    }

    const entry = byId.get(candidateId);

    if (!entry) {
      continue;
    }

    used.add(candidateId);
    options.push({ id: entry.id, name: entry.name });
  }

  if (options.length < optionCount) {
    return null;
  }

  return { answerId, options: shuffle(options, rng) };
}

export function buildQuiz(
  rng: () => number,
  byId: Map<number, PokemonIndexEntry>,
  allowedIds: number[],
  rounds: number,
  optionCount = ROUND_OPTIONS,
): QuizRound[] {
  const quiz: QuizRound[] = [];
  const usedAnswers: number[] = [];

  for (let index = 0; index < rounds; index += 1) {
    const round = buildRound(rng, byId, allowedIds, usedAnswers, optionCount);

    if (!round) {
      break;
    }

    quiz.push(round);
    usedAnswers.push(round.answerId);
  }

  return quiz;
}

export interface ScoreState {
  score: number;
  streak: number;
  bestStreak: number;
}

export const INITIAL_SCORE: ScoreState = { score: 0, streak: 0, bestStreak: 0 };

export function applyAnswer(
  state: ScoreState,
  correct: boolean,
  remainingMs: number,
  roundMs: number,
): ScoreState {
  if (!correct) {
    return { ...state, streak: 0 };
  }

  const streak = state.streak + 1;
  const timeRatio =
    roundMs > 0 ? Math.max(0, Math.min(1, remainingMs / roundMs)) : 0;
  const gained = Math.round(
    BASE_POINTS + TIME_BONUS * timeRatio + STREAK_BONUS * state.streak,
  );

  return {
    score: state.score + gained,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
  };
}
