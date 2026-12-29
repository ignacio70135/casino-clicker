import { Application, Graphics } from "pixi.js";

export async function drawScenes(canvas: HTMLCanvasElement) {
  const app = new Application();
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  await app.init({
    canvas,
    width,
    height,
    backgroundAlpha: 0,
    autoStart: false,
  });
  const frames = new Graphics();
  app.stage.addChild(frames);

  function zone(y: number, h: number, background: number, accent: number) {
    frames.rect(0, y, width, h).fill(background);
    for (let column = (width / 2) % 48; column < width; column += 48) {
      frames.moveTo(column, y).lineTo(column, y + h);
    }
    for (let row = y + 24; row < y + h; row += 48)
      frames.moveTo(0, row).lineTo(width, row);
    frames.stroke({ color: accent, alpha: 0.065, width: 2 });
    frames
      .rect(1.5, y + 1.5, width - 3, h - 3)
      .stroke({ color: accent, width: 3, alpha: 0.5 });
    for (const x of [4, width - 4]) {
      for (const z of [y + 4, y + h - 4]) {
        frames
          .moveTo(x === 4 ? 36 : width - 36, z)
          .lineTo(x, z)
          .lineTo(x, z === y + 4 ? y + 36 : y + h - 36);
      }
    }
    frames.stroke({ color: accent, width: 8 });
  }
  const [casino, slots] = canvas.parentElement!.querySelectorAll("h2");
  zone(casino.offsetTop, casino.offsetHeight, 0x102d30, 0x55f5c5);
  zone(slots.offsetTop, slots.offsetHeight, 0x351d38, 0xff80b3);
  app.render();
}
