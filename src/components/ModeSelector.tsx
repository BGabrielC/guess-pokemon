"use client";

import { CalendarDaysIcon, TimerIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { GenerationId } from "@/lib/generations";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { GenerationSelector } from "./GenerationSelector";

interface ModeSelectorProps {
  generation: GenerationId;
  onGenerationChange: (value: GenerationId) => void;
  onSelect: (mode: "classic" | "daily") => void;
}

function ModeCard({
  icon,
  title,
  description,
  action,
  onSelect,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action: string;
  onSelect: () => void;
}) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="mb-1 flex size-9 items-center justify-center rounded-full bg-primary/15 text-primary">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <Button className="w-full" onClick={onSelect}>
          {action}
        </Button>
      </CardContent>
    </Card>
  );
}

export function ModeSelector({
  generation,
  onGenerationChange,
  onSelect,
}: ModeSelectorProps) {
  const { dict } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {dict.app.name}
        </h1>
        <p className="text-sm text-muted-foreground">{dict.modes.label}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ModeCard
          icon={<TimerIcon className="size-5" />}
          title={dict.modes.classic}
          description={dict.modes.classicDescription}
          action={dict.game.start}
          onSelect={() => onSelect("classic")}
        />
        <ModeCard
          icon={<CalendarDaysIcon className="size-5" />}
          title={dict.modes.daily}
          description={dict.modes.dailyDescription}
          action={dict.game.start}
          onSelect={() => onSelect("daily")}
        />
      </div>

      <Card>
        <CardContent className="pt-6">
          <GenerationSelector
            value={generation}
            onChange={onGenerationChange}
          />
        </CardContent>
      </Card>
    </div>
  );
}
