"use client";

import { useState } from "react";
import type { GenerationId } from "@/lib/generations";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonIndexEntry } from "@/lib/pokeapi";
import { ClassicGame } from "./ClassicGame";
import { DailyGame } from "./DailyGame";
import { ModeSelector } from "./ModeSelector";
import { SiteHeader } from "./SiteHeader";

type Mode = "menu" | "classic" | "daily";

interface GameShellProps {
  index: PokemonIndexEntry[];
}

export function GameShell({ index }: GameShellProps) {
  const { dict } = useLocale();
  const [mode, setMode] = useState<Mode>("menu");
  const [generation, setGeneration] = useState<GenerationId>("all");

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
        {mode === "menu" ? (
          <ModeSelector
            generation={generation}
            onGenerationChange={setGeneration}
            onSelect={setMode}
          />
        ) : mode === "classic" ? (
          <ClassicGame
            key={`classic-${generation}`}
            index={index}
            generation={generation}
            onExit={() => setMode("menu")}
          />
        ) : (
          <DailyGame index={index} onExit={() => setMode("menu")} />
        )}

        <footer className="flex flex-col gap-1 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          <p>{dict.app.footer}</p>
          <p>{dict.app.sourceNotice}</p>
        </footer>
      </main>
    </div>
  );
}
