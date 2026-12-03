"use client";

import confetti from "canvas-confetti";

const COLORS = [
  "#ef4444",
  "#3b82f6",
  "#facc15",
  "#22c55e",
  "#a855f7",
  "#f97316",
];

export function fireConfetti(): void {
  void confetti({
    particleCount: 120,
    spread: 85,
    startVelocity: 42,
    origin: { y: 0.6 },
    colors: COLORS,
  });
}
