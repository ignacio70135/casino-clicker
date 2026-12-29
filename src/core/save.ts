import { newGame, type GameState } from "./index";

export function exportSave(state: GameState) {
  return JSON.stringify(state);
}

// La primera versión solo contenía el dinero.
function migrateV1(money: number): GameState {
  return { ...newGame(1), money };
}

export function importSave(text: string): GameState {
  const data: unknown = JSON.parse(text);
  if (
    !data ||
    typeof data !== "object" ||
    !("version" in data) ||
    !("money" in data) ||
    typeof data.money !== "number" ||
    !Number.isFinite(data.money) ||
    data.money < 0
  ) {
    throw new Error("Invalid save");
  }
  const { version, money } = data;
  switch (version) {
    case 1:
      return migrateV1(money);
    case 2: {
      if (
        !("language" in data) ||
        (data.language !== "es" && data.language !== "en") ||
        !("ticks" in data) ||
        typeof data.ticks !== "number" ||
        !Number.isSafeInteger(data.ticks) ||
        data.ticks < 0 ||
        !("seed" in data) ||
        typeof data.seed !== "number" ||
        data.seed !== data.seed >>> 0
      ) {
        throw new Error("Invalid state");
      }
      return {
        version,
        money,
        language: data.language,
        ticks: data.ticks,
        seed: data.seed,
      };
    }
    default:
      throw new Error("Unsupported version");
  }
}
