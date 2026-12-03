"use client";

import { cn } from "@/lib/utils";

interface TimerBarProps {
  remainingMs: number;
  totalMs: number;
  paused?: boolean;
}

export function TimerBar({ remainingMs, totalMs, paused }: TimerBarProps) {
  const ratio =
    totalMs > 0 ? Math.max(0, Math.min(100, (remainingMs / totalMs) * 100)) : 0;
  const color =
    ratio > 50 ? "bg-emerald-500" : ratio > 20 ? "bg-amber-500" : "bg-red-500";

  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-100 ease-linear",
          color,
          paused && "opacity-40",
        )}
        style={{ width: `${ratio}%` }}
      />
    </div>
  );
}
