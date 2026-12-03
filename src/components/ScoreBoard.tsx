"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

interface ScoreBoardProps {
  round: number;
  totalRounds: number;
  score: number;
  streak: number;
  best: number;
}

export function ScoreBoard({
  round,
  totalRounds,
  score,
  streak,
  best,
}: ScoreBoardProps) {
  const { dict } = useLocale();

  const items = [
    { label: dict.game.round, value: `${round}/${totalRounds}` },
    { label: dict.game.score, value: score },
    { label: dict.game.streak, value: streak },
    { label: dict.game.best, value: best },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-border/60 bg-card/40 px-2 py-2"
        >
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            {item.label}
          </p>
          <p className="text-lg font-semibold tabular-nums">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
