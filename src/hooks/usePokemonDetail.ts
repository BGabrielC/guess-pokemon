"use client";

import { useEffect, useState } from "react";
import type { PokemonSummary } from "@/lib/pokemon";

const cache = new Map<number, PokemonSummary>();

export type DetailStatus = "idle" | "loading" | "ready" | "error";

export function usePokemonDetail(id: number | null): {
  data: PokemonSummary | null;
  status: DetailStatus;
} {
  const [data, setData] = useState<PokemonSummary | null>(() =>
    id === null ? null : (cache.get(id) ?? null),
  );
  const [status, setStatus] = useState<DetailStatus>(() =>
    id === null ? "idle" : cache.has(id) ? "ready" : "loading",
  );

  useEffect(() => {
    if (id === null) {
      setData(null);
      setStatus("idle");
      return;
    }

    const cached = cache.get(id);

    if (cached) {
      setData(cached);
      setStatus("ready");
      return;
    }

    let active = true;
    setStatus("loading");

    fetch(`/api/pokemon/${id}`)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return (await response.json()) as PokemonSummary;
      })
      .then((pokemon) => {
        cache.set(id, pokemon);
        if (active) {
          setData(pokemon);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  return { data, status };
}

export function playCry(url: string | null | undefined): void {
  if (!url) {
    return;
  }

  const audio = new Audio(url);
  audio.volume = 0.35;
  void audio.play().catch(() => undefined);
}
