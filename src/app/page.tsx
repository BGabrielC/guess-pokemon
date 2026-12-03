import { GameShell } from "@/components/GameShell";
import { getPokemonIndex } from "@/lib/pokeapi";

export const revalidate = 86400;

export default async function Page() {
  const index = await getPokemonIndex();

  return <GameShell index={index} />;
}
