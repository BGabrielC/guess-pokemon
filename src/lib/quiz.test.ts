import { describe, expect, it } from "vitest";
import type { PokemonIndexEntry } from "./pokeapi";
import {
  applyAnswer,
  buildQuiz,
  buildRound,
  CLASSIC_ROUNDS,
  INITIAL_SCORE,
  ROUND_OPTIONS,
} from "./quiz";
import { createRng } from "./rng";

const allowedIds = Array.from({ length: 30 }, (_, index) => index + 1);
const byId = new Map<number, PokemonIndexEntry>(
  allowedIds.map((id) => [id, { id, name: `pokemon-${id}` }]),
);

describe("buildRound", () => {
  it("returns the requested number of unique options including the answer", () => {
    const round = buildRound(createRng("round"), byId, allowedIds);
    expect(round).not.toBeNull();
    const options = round?.options ?? [];
    expect(options).toHaveLength(ROUND_OPTIONS);
    const uniqueIds = new Set(options.map((option) => option.id));
    expect(uniqueIds.size).toBe(ROUND_OPTIONS);
    expect(uniqueIds.has(round?.answerId ?? -1)).toBe(true);
  });

  it("is deterministic for the same seed", () => {
    const a = buildRound(createRng("same"), byId, allowedIds);
    const b = buildRound(createRng("same"), byId, allowedIds);
    expect(a).toEqual(b);
  });

  it("returns null when there are not enough options", () => {
    expect(buildRound(createRng("x"), byId, [1, 2])).toBeNull();
  });

  it("avoids the excluded answers", () => {
    const round = buildRound(
      createRng("exclude"),
      byId,
      allowedIds,
      [1, 2, 3, 4, 5],
    );
    expect([1, 2, 3, 4, 5]).not.toContain(round?.answerId);
  });
});

describe("buildQuiz", () => {
  it("builds the requested number of rounds with unique answers", () => {
    const quiz = buildQuiz(createRng("quiz"), byId, allowedIds, CLASSIC_ROUNDS);
    expect(quiz).toHaveLength(CLASSIC_ROUNDS);
    const answers = quiz.map((round) => round.answerId);
    expect(new Set(answers).size).toBe(CLASSIC_ROUNDS);
  });

  it("is deterministic for the same seed", () => {
    const a = buildQuiz(createRng("daily"), byId, allowedIds, 5);
    const b = buildQuiz(createRng("daily"), byId, allowedIds, 5);
    expect(a).toEqual(b);
  });
});

describe("applyAnswer", () => {
  it("adds base, time and streak points on a correct answer", () => {
    const first = applyAnswer(INITIAL_SCORE, true, 5000, 10000);
    expect(first.score).toBe(125);
    expect(first.streak).toBe(1);

    const second = applyAnswer(first, true, 5000, 10000);
    expect(second.score).toBe(260);
    expect(second.streak).toBe(2);
    expect(second.bestStreak).toBe(2);
  });

  it("resets the streak on a wrong answer without losing points", () => {
    const state = { score: 300, streak: 3, bestStreak: 3 };
    const next = applyAnswer(state, false, 4000, 10000);
    expect(next.score).toBe(300);
    expect(next.streak).toBe(0);
    expect(next.bestStreak).toBe(3);
  });

  it("gives no time bonus when the clock runs out", () => {
    const next = applyAnswer(INITIAL_SCORE, true, 0, 10000);
    expect(next.score).toBe(100);
  });
});
