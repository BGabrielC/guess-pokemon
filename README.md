# Guess the Pokémon

A bilingual (EN/ES) guessing game: read the silhouette and name the Pokémon. Includes a classic timed run and a shared daily challenge. Built with Next.js. No database and no API key required.

## Features

- **Classic mode** — 10 rounds against the clock with four options per round, a timer, streak bonuses and a local best score.
- **Daily challenge** — 5 rounds, the same for everyone, seeded by today's date, with a shareable emoji result grid.
- **Silhouette reveal** — the animated sprite starts as a black silhouette, then reveals in colour with its cry and a confetti burst.
- **Generation filter** — play with all 1025 Pokémon or a single generation (Gen 1–9).
- **Bilingual** EN/ES and light/dark/system themes, with progress saved in `localStorage`.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI)
- Motion + canvas-confetti
- Biome for linting and formatting, Vitest for tests

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script              | Description                    |
| ------------------- | ------------------------------ |
| `npm run dev`       | Development server             |
| `npm run build`     | Production build               |
| `npm run start`     | Production server              |
| `npm run typecheck` | Type checking (`tsc --noEmit`) |
| `npm run lint`      | Biome check                    |
| `npm run format`    | Biome format (write)           |
| `npm test`          | Run tests once (Vitest)        |

## Architecture

- `src/app/page.tsx` — server component that loads the Pokémon index and renders `GameShell`.
- `src/app/api/pokemon/[id]/route.ts` — cached proxy for a single Pokémon (sprites, types, cry).
- `src/app/api/og/route.tsx` — Open Graph image.
- `src/components` — UI. `GameShell` picks the mode; `ModeSelector`, `ClassicGame` and `DailyGame` are the playing flows, built on `PokemonStage`, `OptionGrid`, `TimerBar` and `ScoreBoard`.
- `src/lib` — `rng.ts` (seeded PRNG), `generations.ts`, `quiz.ts` (rounds and scoring), `daily.ts` (daily seed and share grid), `pokeapi.ts`, `pokemon.ts`, `typeColors.ts`, `i18n/`.
- `src/hooks/usePokemonDetail.ts` — fetches and caches a Pokémon's detail on the client.

## Data source and caching

Data comes from [PokéAPI](https://pokeapi.co), which needs no key. The Pokémon index and each Pokémon detail are cached for 24h; sprites are served from the PokeAPI sprites repository.

## License and notices

The code is licensed under the [MIT License](LICENSE). Data, images, sounds and trademarks shown by the app belong to their owners: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Unofficial fan project, not affiliated with or endorsed by Nintendo, Creatures Inc., GAME FREAK inc. or The Pokémon Company. Pokémon and Pokémon character names are trademarks of Nintendo. Pokémon sprites, artwork and cries are © Nintendo, Creatures Inc. and GAME FREAK inc.
