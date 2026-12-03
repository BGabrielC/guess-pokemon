"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import type { DetailStatus } from "@/hooks/usePokemonDetail";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import {
  formatDexNumber,
  formatPokemonName,
  type PokemonSummary,
} from "@/lib/pokemon";
import { typeColor } from "@/lib/typeColors";
import { TypeBadge } from "./TypeBadge";

interface PokemonStageProps {
  pokemon: PokemonSummary | null;
  status: DetailStatus;
  revealed: boolean;
}

export function PokemonStage({ pokemon, status, revealed }: PokemonStageProps) {
  const { dict } = useLocale();
  const primary = pokemon?.types[0] ? typeColor(pokemon.types[0]) : "#64748b";

  return (
    <div className="relative flex min-h-72 flex-col items-center justify-center overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-6">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: revealed ? 0.45 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: `radial-gradient(circle at 50% 42%, ${primary}, transparent 70%)`,
        }}
      />

      <div className="relative flex flex-col items-center gap-4">
        {status === "loading" || status === "idle" ? (
          <Skeleton className="size-40 rounded-full" />
        ) : status === "error" ? (
          <div className="flex size-40 items-center justify-center px-4 text-center text-sm text-muted-foreground">
            {dict.game.loadError}
          </div>
        ) : pokemon?.sprite ? (
          <motion.div
            animate={{ scale: revealed ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <Image
              src={pokemon.sprite}
              alt={
                revealed ? formatPokemonName(pokemon.name) : dict.game.prompt
              }
              width={160}
              height={160}
              unoptimized
              priority
              draggable={false}
              onDragStart={(event) => event.preventDefault()}
              className="h-40 w-40 drop-shadow-xl transition-[filter] duration-700 select-none [-webkit-user-drag:none]"
              style={{ filter: revealed ? "none" : "var(--silhouette-filter)" }}
            />
          </motion.div>
        ) : null}

        {revealed && pokemon ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <p className="text-xs text-muted-foreground tabular-nums">
              {formatDexNumber(pokemon.id)}
            </p>
            <p className="text-xl font-bold">
              {formatPokemonName(pokemon.name)}
            </p>
            <div className="flex justify-center gap-1.5">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">BST {pokemon.bst}</p>
          </motion.div>
        ) : (
          <p className="text-sm font-medium text-muted-foreground">
            {dict.game.prompt}
          </p>
        )}
      </div>
    </div>
  );
}
