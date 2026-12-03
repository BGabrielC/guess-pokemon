"use client";

import { HomeIcon, RotateCcwIcon } from "lucide-react";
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
import { CLASSIC_BEST_KEY, ROUND_MS } from "@/lib/constants";
import { type GenerationId, idsForRange } from "@/lib/generations";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonIndexEntry } from "@/lib/pokeapi";
import {
  applyAnswer,
  buildQuiz,
  CLASSIC_ROUNDS,
  INITIAL_SCORE,
  type QuizRound,
  type ScoreState,
} from "@/lib/quiz";
import { createRng } from "@/lib/rng";
import { OptionGrid } from "./OptionGrid";
import { PokemonStage } from "./PokemonStage";
import { ScoreBoard } from "./ScoreBoard";
import { TimerBar } from "./TimerBar";

interface ClassicGameProps {
  index: PokemonIndexEntry[];
  generation: GenerationId;
  onExit: () => void;
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 px-3 py-3">
      <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p className="text-xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

export function ClassicGame({ index, generation, onExit }: ClassicGameProps) {
  const { dict } = useLocale();
  const byId = useMemo(
    () => new Map(index.map((entry) => [entry.id, entry])),
    [index],
  );
  const allowedIds = useMemo(() => idsForRange(generation), [generation]);

  const makeQuiz = useCallback(
    () =>
      buildQuiz(
        createRng(`classic-${generation}-${Date.now()}-${Math.random()}`),
        byId,
        allowedIds,
        CLASSIC_ROUNDS,
      ),
    [allowedIds, byId, generation],
  );

  const [quiz, setQuiz] = useState<QuizRound[]>(() => makeQuiz());
  const [roundIndex, setRoundIndex] = useState(0);
  const [scoreState, setScoreState] = useState<ScoreState>(INITIAL_SCORE);
  const [remainingMs, setRemainingMs] = useState(ROUND_MS);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [best, setBest] = useState(0);
  const [newBest, setNewBest] = useState(false);

  const current = quiz[roundIndex] ?? null;
  const { data: answer, status } = usePokemonDetail(current?.answerId ?? null);

  useEffect(() => {
    const stored = window.localStorage.getItem(CLASSIC_BEST_KEY);
    if (stored) {
      setBest(Number.parseInt(stored, 10) || 0);
    }
  }, []);

  useEffect(() => {
    if (finished || revealed || status !== "ready") {
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingMs((prev) => Math.max(0, prev - 100));
    }, 100);

    return () => window.clearInterval(timer);
  }, [finished, revealed, status]);

  const resolve = useCallback(
    (correct: boolean, id: number | null) => {
      setSelectedId(id);
      setRevealed(true);
      setResults((prev) => [...prev, correct]);
      setScoreState((prev) =>
        applyAnswer(prev, correct, remainingMs, ROUND_MS),
      );

      if (correct) {
        fireConfetti();
      }

      playCry(answer?.cry);
    },
    [answer?.cry, remainingMs],
  );

  useEffect(() => {
    if (
      !finished &&
      !revealed &&
      status === "ready" &&
      remainingMs === 0 &&
      current
    ) {
      resolve(false, null);
    }
  }, [remainingMs, revealed, finished, status, current, resolve]);

  const handleSelect = (id: number) => {
    if (revealed || status !== "ready" || !current) {
      return;
    }

    resolve(id === current.answerId, id);
  };

  const handleNext = () => {
    if (roundIndex + 1 >= quiz.length) {
      const stored =
        Number.parseInt(
          window.localStorage.getItem(CLASSIC_BEST_KEY) ?? "0",
          10,
        ) || 0;

      if (scoreState.score > stored) {
        window.localStorage.setItem(CLASSIC_BEST_KEY, String(scoreState.score));
        setBest(scoreState.score);
        setNewBest(true);
      }

      setFinished(true);
      return;
    }

    setRoundIndex((index) => index + 1);
    setRevealed(false);
    setSelectedId(null);
    setRemainingMs(ROUND_MS);
  };

  const handleRestart = () => {
    setQuiz(makeQuiz());
    setRoundIndex(0);
    setScoreState(INITIAL_SCORE);
    setRemainingMs(ROUND_MS);
    setSelectedId(null);
    setRevealed(false);
    setFinished(false);
    setResults([]);
    setNewBest(false);
  };

  if (quiz.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10">
          <p className="text-sm text-muted-foreground">{dict.game.loadError}</p>
          <Button variant="outline" onClick={onExit}>
            {dict.game.backToMenu}
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{dict.result.finished}</CardTitle>
          {newBest ? (
            <CardDescription className="font-medium text-emerald-500">
              {dict.result.newBest}
            </CardDescription>
          ) : null}
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid grid-cols-3 gap-3">
            <Stat label={dict.result.score} value={scoreState.score} />
            <Stat
              label={dict.result.correctCount}
              value={`${results.filter(Boolean).length}/${quiz.length}`}
            />
            <Stat
              label={dict.result.bestStreak}
              value={scoreState.bestStreak}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {dict.game.best}: {best}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleRestart}>
              <RotateCcwIcon />
              {dict.game.playAgain}
            </Button>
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
    : selectedId === null
      ? dict.game.outOfTime
      : selectedId === current?.answerId
        ? dict.game.correct
        : dict.game.wrong;

  return (
    <div className="flex flex-col gap-4">
      <ScoreBoard
        round={roundIndex + 1}
        totalRounds={quiz.length}
        score={scoreState.score}
        streak={scoreState.streak}
        best={best}
      />
      <TimerBar
        remainingMs={remainingMs}
        totalMs={ROUND_MS}
        paused={revealed}
      />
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
