"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { formatPokemonName } from "@/lib/pokemon";
import type { QuizOption } from "@/lib/quiz";
import { cn } from "@/lib/utils";

interface OptionGridProps {
  options: QuizOption[];
  disabled: boolean;
  selectedId: number | null;
  answerId: number | null;
  onSelect: (id: number) => void;
}

export function OptionGrid({
  options,
  disabled,
  selectedId,
  answerId,
  onSelect,
}: OptionGridProps) {
  const revealed = answerId !== null;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option, index) => {
        const isAnswer = revealed && option.id === answerId;
        const isWrong =
          revealed && option.id === selectedId && option.id !== answerId;

        return (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.2 }}
          >
            <Button
              variant="outline"
              disabled={disabled}
              onClick={() => onSelect(option.id)}
              className={cn(
                "h-14 w-full justify-center text-base font-semibold",
                isAnswer &&
                  "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                isWrong &&
                  "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
                revealed && !isAnswer && !isWrong && "opacity-40",
              )}
            >
              {formatPokemonName(option.name)}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}
