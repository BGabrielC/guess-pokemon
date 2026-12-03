"use client";

import { HomeIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { playCry, usePokemonDetail } from "@/hooks/usePokemonDetail";
import { fireConfetti } from "@/lib/confetti";
import { dailyResultKey, ROUND_MS } from "@/lib/constants";
import { buildShareGrid, dailySeed, todayISO } from "@/lib/daily";
import { idsForRange } from "@/lib/generations";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonIndexEntry } from "@/lib/pokeapi";
import {
  applyAnswer,
  buildQuiz,
  DAILY_ROUNDS,
  INITIAL_SCORE,
  type ScoreState,
} from "@/lib/quiz";
import { createRng } from "@/lib/rng";
import { OptionGrid } from "./OptionGrid";
import { PokemonStage } from "./PokemonStage";
import { ShareResult } from "./ShareResult";

interface DailyGameProps {
  index: PokemonIndexEntry[];
  onExit: () => void;
}

export function DailyGame({ index, onExit }: DailyGameProps) {
  const { dict } = useLocale();
  const dateISO = todayISO();
  const byId = useMemo(
    () => new Map(index.map((entry) => [entry.id, entry])),
    [index],
  );
  const allowedIds = useMemo(() => idsForRange("all"), []);

  const quiz = useMemo(
    () =>
      buildQuiz(createRng(dailySeed(dateISO)), byId, allowedIds, DAILY_ROUNDS),
    [byId, allowedIds, dateISO],
  );

  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [scoreState, setScoreState] = useState<ScoreState>(INITIAL_SCORE);
  const [finished, setFinished] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const current = quiz[roundIndex] ?? null;
  const { data: answer, status } = usePokemonDetail(current?.answerId ?? null);

  useEffect(() => {
    const stored = window.localStorage.getItem(dailyResultKey(dateISO));

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as {
          results?: boolean[];
          score?: number;
        };
        if (Array.isArray(parsed.results) && parsed.results.length > 0) {
          setResults(parsed.results);
          setScoreState({ ...INITIAL_SCORE, score: parsed.score ?? 0 });
          setFinished(true);
        }
      } catch {
        // ignore malformed storage
      }
    }

    setLoaded(true);
  }, [dateISO]);

  const resolve = useCallback(
    (correct: boolean, id: number | null) => {
      setSelectedId(id);
      setRevealed(true);
      setResults((prev) => [...prev, correct]);
      setScoreState((prev) => applyAnswer(prev, correct, ROUND_MS, ROUND_MS));

      if (correct) {
        fireConfetti();
      }

      playCry(answer?.cry);
    },
    [answer?.cry],
  );

  const handleSelect = (id: number) => {
    if (revealed || status !== "ready" || !current) {
      return;
    }

    resolve(id === current.answerId, id);
  };

  const handleNext = () => {
    if (roundIndex + 1 >= quiz.length) {
      window.localStorage.setItem(
        dailyResultKey(dateISO),
        JSON.stringify({ results, score: scoreState.score }),
      );
      setFinished(true);
      return;
    }

    setRoundIndex((index) => index + 1);
    setRevealed(false);
    setSelectedId(null);
  };

  if (!loaded) {
    return null;
  }

  if (finished) {
    const correct = results.filter(Boolean).length;

    return (
      <Card>
        <CardHeader>
          <CardTitle>{dict.daily.title}</CardTitle>
          <CardDescription>
            {dict.daily.completed} {dict.daily.comeBack}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              {dict.daily.result}
            </p>
            <p className="text-4xl tracking-[0.3em]">
              {buildShareGrid(results)}
            </p>
            <p className="text-sm text-muted-foreground tabular-nums">
              {correct}/{results.length} · {dict.game.score} {scoreState.score}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ShareResult
              dateISO={dateISO}
              results={results}
              score={scoreState.score}
            />
            <Button variant="outline" onClick={onExit}>
              <HomeIcon />
              {dict.game.backToMenu}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const feedback = !revealed
    ? null
    : selectedId === current?.answerId
      ? dict.game.correct
      : dict.game.wrong;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{dict.daily.title}</span>
        <span className="text-muted-foreground tabular-nums">
          {dict.game.round} {roundIndex + 1} {dict.game.of} {quiz.length} ·{" "}
          {dict.game.score} {scoreState.score}
        </span>
      </div>
      <PokemonStage pokemon={answer} status={status} revealed={revealed} />
      <OptionGrid
        options={current?.options ?? []}
        disabled={revealed || status !== "ready"}
        selectedId={selectedId}
        answerId={revealed ? (current?.answerId ?? null) : null}
        onSelect={handleSelect}
      />

      {revealed ? (
        <div className="flex items-center justify-between gap-3">
          <p
            className={
              selectedId === current?.answerId
                ? "text-sm font-semibold text-emerald-500"
                : "text-sm font-semibold text-red-500"
            }
          >
            {feedback}
          </p>
          <Button onClick={handleNext}>
            {roundIndex + 1 >= quiz.length
              ? dict.game.seeResults
              : dict.game.next}
          </Button>
        </div>
      ) : null}

      <Button variant="ghost" size="sm" className="self-start" onClick={onExit}>
        <HomeIcon />
        {dict.game.backToMenu}
      </Button>
    </div>
  );
}
