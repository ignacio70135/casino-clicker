import { expect, test } from "vitest";
import { changeMoney, newGame } from "./index";
import { exportSave, importSave } from "./save";
import { nextSeed, simulation } from "./simulation";

test("la partida completa sobrevive a exportar e importar", () => {
  const state = { ...newGame(0xffffffff, "en"), money: 1e300, ticks: 123 };
  expect(importSave(exportSave(state))).toStrictEqual(state);
});

test("migra v1 sin perder el saldo y vuelve a guardar en v2", () => {
  const state = importSave('{"version":1,"money":123.5}');
  expect(state).toEqual({
    version: 2,
    money: 123.5,
    language: "es",
    ticks: 0,
    seed: 1,
  });
  expect(importSave(exportSave(state))).toEqual(state);
});

test.each([
  "{",
  "null",
  '{"version":1,"money":1e999}',
  ...[
    { version: 3 },
    { version: 1, money: -1 },
    { money: "10" },
    { ticks: 0.5 },
    { seed: -1 },
    { language: "fr" },
  ].map((patch) => JSON.stringify({ ...newGame(1), ...patch })),
])("rechaza partidas inválidas %s", (text) => {
  expect(() => importSave(text)).toThrow();
});

test("las acciones de dinero nunca guardan infinito", () => {
  const state = newGame(1);
  changeMoney(state, "thousand");
  changeMoney(state, "million");
  changeMoney(state, "multiply");
  expect(state.money).toBe(10010000);
  state.money = 1e308;
  changeMoney(state, "multiply");
  expect(state.money).toBe(1e308);
});

test("el reloj y el generador inyectados avanzan a pasos fijos incluso al cambiar de velocidad", () => {
  let now = 0;
  const state = newGame(42);
  const loop = simulation(
    state,
    () => now,
    (seed) => seed + 1,
  );
  now = 99;
  loop.advance();
  expect(state.ticks).toBe(0);
  now = 1000;
  loop.advance();
  expect(state.ticks).toBe(10);
  now = 1050;
  loop.setSpeed(10);
  now = 1055;
  loop.advance();
  expect(state.ticks).toBe(11);
  loop.setSpeed(100);
  now += 100;
  loop.advance();
  expect(state.ticks).toBe(111);
  expect(state.seed).toBe(153);
});

test("la secuencia por semilla se reanuda tras cargar y no depende del dibujo", () => {
  let now = 0;
  const a = newGame(0);
  const continuous = simulation(a, () => now, nextSeed);
  now = 100;
  continuous.advance();
  expect(a.seed).toBe(1013904223);
  const b = importSave(exportSave(a));
  const resumed = simulation(b, () => now, nextSeed);
  now = 250;
  resumed.advance();
  now = 1100;
  resumed.advance();
  continuous.advance();
  expect(a).toEqual(b);
});
