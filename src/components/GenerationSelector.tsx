"use client";

import { Button } from "@/components/ui/button";
import { GENERATIONS, type GenerationId } from "@/lib/generations";
import { useLocale } from "@/lib/i18n/LocaleProvider";

interface GenerationSelectorProps {
  value: GenerationId;
  onChange: (value: GenerationId) => void;
}

export function GenerationSelector({
  value,
  onChange,
}: GenerationSelectorProps) {
  const { dict } = useLocale();

  const options: Array<{ id: GenerationId; label: string }> = [
    { id: "all", label: dict.generation.all },
    ...GENERATIONS.map((generation) => ({
      id: generation.id as GenerationId,
      label: `Gen ${generation.id}`,
    })),
  ];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">{dict.generation.label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={String(option.id)}
            size="sm"
            variant={option.id === value ? "default" : "outline"}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
