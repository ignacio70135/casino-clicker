import type { GameState } from "./index";

const tickMs = 100;
export type Speed = 1 | 10 | 100;

// Un paso del generador congruencial de 32 bits. La semilla queda en la partida.
export function nextSeed(seed: number) {
  return (Math.imul(1664525, seed) + 1013904223) >>> 0;
}

export function simulation(
  state: GameState,
  now: () => number,
  randomStep: (seed: number) => number,
) {
  let previous = now();
  let remainder = 0;
  let speed: Speed = 1;

  function advance() {
    const current = now();
    remainder += (current - previous) * speed;
    previous = current;
    while (remainder >= tickMs) {
      state.seed = randomStep(state.seed);
      state.ticks++;
      remainder -= tickMs;
    }
  }

  return {
    advance,
    setSpeed(value: Speed) {
      advance();
      speed = value;
    },
  };
}
