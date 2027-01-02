export type Language = "es" | "en";

export function newGame(seed: number, language: Language = "es") {
  return {
    version: 2 as const,
    money: 0,
    language,
    ticks: 0,
    seed: seed >>> 0,
  };
}
export type GameState = ReturnType<typeof newGame>;

export function changeMoney(
  state: GameState,
  action: "thousand" | "million" | "multiply",
) {
  const next =
    action === "multiply"
      ? state.money * 10
      : state.money + (action === "thousand" ? 1000 : 1_000_000);
  if (Number.isFinite(next)) state.money = next;
}
