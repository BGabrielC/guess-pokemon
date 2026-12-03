import type { Dictionary, Locale } from "./types";

const en: Dictionary = {
  meta: {
    title: "Guess the Pokémon",
    description:
      "Guess the Pokémon from its silhouette. A classic run against the clock or a shared daily challenge.",
  },
  app: {
    name: "Guess the Pokémon",
    tagline: "Guess the silhouette",
    footer:
      "Open-source fan project, code under the MIT licence. Data from PokéAPI.",
    sourceNotice:
      "Unofficial fan project, not affiliated with or endorsed by Nintendo, Creatures Inc., GAME FREAK inc. or The Pokémon Company. Pokémon and Pokémon character names are trademarks of Nintendo. © Nintendo, Creatures Inc., GAME FREAK inc.",
  },
  modes: {
    label: "Choose a mode",
    classic: "Classic",
    classicDescription:
      "10 rounds against the clock. Build a streak and beat your best score.",
    daily: "Daily challenge",
    dailyDescription:
      "5 rounds, the same for everyone, seeded by today's date. Share your result.",
  },
  generation: {
    label: "Generation",
    all: "All generations",
  },
  game: {
    start: "Start",
    next: "Next",
    playAgain: "Play again",
    backToMenu: "Change mode",
    seeResults: "See results",
    round: "Round",
    of: "of",
    score: "Score",
    streak: "Streak",
    best: "Best",
    loading: "Loading…",
    loadError: "Could not load this Pokémon. Try again.",
    prompt: "Which Pokémon is this?",
    correct: "Correct!",
    wrong: "Not this time",
    outOfTime: "Time's up!",
    itWas: "It was",
  },
  result: {
    finished: "Run complete",
    score: "Final score",
    correctCount: "Correct",
    bestStreak: "Best streak",
    newBest: "New personal best!",
  },
  daily: {
    title: "Daily challenge",
    description: "5 rounds, the same for everyone today.",
    completed: "You already played today's challenge.",
    comeBack: "Come back tomorrow for a new one.",
    result: "Your result",
    share: "Share result",
    copied: "Result copied to clipboard",
    shareError: "Could not copy the result",
  },
  types: {
    normal: "Normal",
    fire: "Fire",
    water: "Water",
    electric: "Electric",
    grass: "Grass",
    ice: "Ice",
    fighting: "Fighting",
    poison: "Poison",
    ground: "Ground",
    flying: "Flying",
    psychic: "Psychic",
    bug: "Bug",
    rock: "Rock",
    ghost: "Ghost",
    dragon: "Dragon",
    dark: "Dark",
    steel: "Steel",
    fairy: "Fairy",
  },
  theme: {
    toggle: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  language: {
    label: "Language",
  },
};

const es: Dictionary = {
  meta: {
    title: "Adivina el Pokémon",
    description:
      "Adivina el Pokémon por su silueta. Una partida clásica contrarreloj o un reto diario compartido.",
  },
  app: {
    name: "Adivina el Pokémon",
    tagline: "Adivina la silueta",
    footer:
      "Proyecto de fans de código abierto, con licencia MIT. Datos de PokéAPI.",
    sourceNotice:
      "Proyecto no oficial de fans, sin relación con Nintendo, Creatures Inc., GAME FREAK inc. ni The Pokémon Company, ni respaldado por ellas. Pokémon y los nombres de sus personajes son marcas de Nintendo. © Nintendo, Creatures Inc., GAME FREAK inc.",
  },
  modes: {
    label: "Elige un modo",
    classic: "Clásico",
    classicDescription:
      "10 rondas contrarreloj. Haz una racha y supera tu mejor puntuación.",
    daily: "Reto diario",
    dailyDescription:
      "5 rondas, las mismas para todos, sembradas con la fecha de hoy. Comparte tu resultado.",
  },
  generation: {
    label: "Generación",
    all: "Todas las generaciones",
  },
  game: {
    start: "Empezar",
    next: "Siguiente",
    playAgain: "Jugar otra vez",
    backToMenu: "Cambiar de modo",
    seeResults: "Ver resultados",
    round: "Ronda",
    of: "de",
    score: "Puntos",
    streak: "Racha",
    best: "Récord",
    loading: "Cargando…",
    loadError: "No se pudo cargar este Pokémon. Inténtalo de nuevo.",
    prompt: "¿Qué Pokémon es este?",
    correct: "¡Correcto!",
    wrong: "No era ese",
    outOfTime: "¡Se acabó el tiempo!",
    itWas: "Era",
  },
  result: {
    finished: "Partida terminada",
    score: "Puntuación final",
    correctCount: "Aciertos",
    bestStreak: "Mejor racha",
    newBest: "¡Nuevo récord personal!",
  },
  daily: {
    title: "Reto diario",
    description: "5 rondas, las mismas para todos hoy.",
    completed: "Ya has jugado el reto de hoy.",
    comeBack: "Vuelve mañana para uno nuevo.",
    result: "Tu resultado",
    share: "Compartir resultado",
    copied: "Resultado copiado al portapapeles",
    shareError: "No se pudo copiar el resultado",
  },
  types: {
    normal: "Normal",
    fire: "Fuego",
    water: "Agua",
    electric: "Eléctrico",
    grass: "Planta",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psíquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragón",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada",
  },
  theme: {
    toggle: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  language: {
    label: "Idioma",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, es };
